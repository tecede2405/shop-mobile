const Product = require("../../models/product.model");
const systemConfig = require("../../config/system");
const filterStatusHelper = require("../../helpers/FilterStatus");
const searchHelper = require("../../helpers/Search");
const paginationHelper = require("../../helpers/Pagination");

// [GET] /admin/products
module.exports.index = async (req, res) => {
    //tạo 1 mảng filterStatus để chứa các trạng thái của button để vẽ ra giao diện
    
    const filterStatus = filterStatusHelper(req.query);
    // console.log(filterStatus);
    //kiểm tra trạng thái
    // ---------------------------------------------------------------------

    //tách biến find thành 1 object
    let find = {
        deleted: false,
    };
    //lọc sản phẩm theo trạng thái nếu có
    if(req.query.status){
        find.status = req.query.status;
    }
    
    const objectSearch = searchHelper(req.query);
    
    //kiểm tra xem có từ khóa tìm kiếm không
    if(objectSearch.keyword) {
        find.name = objectSearch.regex;
    }

    //----Phân trang 
    
    //đếm số item có trong database
    const countProducts = await Product.countDocuments(find);

    //Đối số truyền vào
    const objectPagination = paginationHelper({
        currentPage : 1,
        limitItems: 5
    },
    req.query,
    countProducts
    );
    //hết phân trang


    const products = await Product.find(find)
    .sort({position : "desc"})
    .limit(objectPagination.limitItems)
    .skip(objectPagination.skip);

    res.render('admin/pages/products/index', {
        titlePage: "Trang quản lý sản phẩm",
        products : products,
        filterStatus : filterStatus,
        keyword : objectSearch.keyword,
        pagination : objectPagination
    })
};



//[GET] /change-status/:status/:id
module.exports.changeStatus = async (req, res) => {

    //xem các paramsparams
    // console.log(req.params );
    //Lấy status trên paramsparams
    const status = req.params.status;
    //Lấy id trên params
    const id = req.params.id;

    const currentPage = req.query.page;
    //Truy vấn vào database để thay đổi status của products "sử dụng await"
    await Product.updateOne({_id : id }, {status : status});

    req.flash('success', 'Cập nhật trạng thái sản phẩm thành công!');

    //Quay lại trang trước đó nếu có. Nếu không có thì quay về trang /.
    //res.redirect("back") đã bị loại bỏ trong phiên bản 4.21.0
    res.redirect(req.get('Referer') || '/');

};


//[GET] /change-multi 
module.exports.changeMulti = async (req, res) => {
    
    const type = req.body.type;
    //convert về dạng mảng
    const ids = req.body.ids.split(", ");

    switch (type){
        case "active":
            await Product.updateMany({_id: { $in: ids } }, {status: "active"});
            req.flash('success', `Cập nhật trạng thái ${ids.length} sản phẩm thành công!`);
            break;

        case "inactive":
            await Product.updateMany({_id: { $in: ids } }, {status: "inactive"});
            req.flash('success', `Cập nhật trạng thái ${ids.length} sản phẩm thành công!`);
            break;
        case "delete-all":
            //Thay vì xóa vĩnh viễn thì đánh dấu là đã xóa ( dữ liệu vẫn còn trong database)
            await Product.updateMany({_id: { $in: ids } }, {
                deleted: true,
                deletedAt: new Date()
            });
            req.flash('success', `Đã xóa thành công ${ids.length} sản phẩm!`);
            break;
        case "change-position":
            for (const item of ids) {
                let [id, position] = item.split("-");
                position = parseInt(position);
                await Product.updateOne({_id : id },
                    {position : position}
                );
            }
            req.flash('success', `Đã đổi vị trí thành công!`); 
            break;
        default:
            break;
    }
    res.redirect(req.get('Referer') || '/');
};

//[Delete] admin/products/delete/:id
module.exports.deleteItem = async (req, res) => {

    const id = req.params.id;
    //dữ liệu sẽ bị xóa vĩnh viễn nếu sử dụng câu lệnh này
    // await Product.deleteOne({ _id :id });


    //Thay vì xóa vĩnh viễn thì đánh dấu là đã xóa ( dữ liệu vẫn còn trong database)
    await Product.updateOne(
        { _id :id },
        { deleted: true,
          deletedAt: new Date()
        }
    );
    req.flash('success', `Đã xóa thành công sản phẩm!`);
    res.redirect(req.get('Referer') || '/');
}

//[GET] admin/products/create
module.exports.create = async (req, res) => {
    
    res.render('admin/pages/products/create', {
        titlePage: "Thêm mới sản phẩm",
    })
    
};

//[POST] admin/products/createPost
module.exports.createPost = async (req, res) => {
    
    req.body.price = parseInt(req.body.price);
    req.body.discountPercentage = parseInt(req.body.discountPercentage);
    req.body.stock = parseInt(req.body.stock);
    if(req.body.position == ""){
        const countProducts = await Product.countDocuments();
        console.log(countProducts);
        req.body.position = countProducts + 1;
    }
    else{
        req.body.position = parseInt(req.body.position);
    }
    if(req.file) {
        req.body.thumbnail = `/uploads/${req.file.filename}`;
    }
    
    const product = new Product(req.body);
    await product.save();
    req.flash('success', 'Thêm mới sản phẩm thành công!');
    res.redirect(`${systemConfig.prefixAdmin}/products`);
};

//[GET] admin/products/edit/:id
module.exports.edit = async (req, res) => {
    try{    
        const find = {
        deleted : false,
        _id : req.params.id
    }
    const product = await Product.findOne(find);
    res.render("admin/pages/products/edit", {
        titlePage: "Chỉnh sửa sản phẩm",
        product: product
    });

    } catch(error){
        req.flash('error', 'Sản phẩm không tồn tại!');
        return res.redirect(`${systemConfig.prefixAdmin}/products`);
    }
}

//[PATCH] admin/products/edit/:id
module.exports.editPatch = async (req, res) => {
    
    req.body.price = parseInt(req.body.price);
    req.body.discountPercentage = parseInt(req.body.discountPercentage);
    req.body.stock = parseInt(req.body.stock);

    const id = req.params.id;
   
    if(req.file) {
        req.body.thumbnail = `/uploads/${req.file.filename}`;
    }
    
    try {
        await Product.updateOne({_id : id}, req.body);
        req.flash('success', 'Cập nhật sản phẩm thành công!');
    } catch (error) {
        req.flash('error', 'Cập nhật sản phẩm thất bại!');
    }
    res.redirect(`${systemConfig.prefixAdmin}/products`);
};

//[GET] admin/products/detail/:id
module.exports.detail = async (req, res) => {
    try {
        const find = {
            deleted : false,
            _id : req.params.id
        }
        const product = await Product.findOne(find);
        res.render("admin/pages/products/detail", {
            titlePage: "Chi tiết sản phẩm",
            product: product
        });
    } catch (error) {
        req.flash('error', 'Sản phẩm không tồn tại!');
        return res.redirect(`${systemConfig.prefixAdmin}/products`);
    }
}