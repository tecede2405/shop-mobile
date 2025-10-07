const Product = require('../../models/product.model');

//[GET] /products
module.exports.index = async (req, res) => {
    
    // Lấy tất cả sản phẩm
    const products = await Product.find({
        status : "active",
        deleted :false
    }).sort({position : "desc" });


    products.forEach(item => {
        item.priceNew = item.price - item.price*item.discountPercentage / 100;
    })

    console.log(products);
    

    // Render trang danh sách sản phẩm và truyền dữ liệu sản phẩm vào view
    res.render('client/pages/products/index', {
        pageTitle: "Trang danh sách sản phẩm", 
        products: products  // Truyền dữ liệu sản phẩm vào view
    });
}

//[GET] /products/:slug
module.exports.detail = async (req, res) => {
    try {
        const find = {
            deleted : false,
            slug : req.params.slug
        }
    const product = await Product.findOne(find);

    res.render("client/pages/products/detail", {
        pageTitle : "Trang chi tiết sản phẩm",
        product: product
    });
} catch (error) {
    res.redirect(`products`);
}
};