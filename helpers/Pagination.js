module.exports = (objectPagination, query, countProducts) => {
    //lấy số trang trên params
    if(query.page){
        objectPagination.currentPage = parseInt(query.page);
    }

    //chia số sản phẩm trên 1 trang
    objectPagination.skip = ( objectPagination.currentPage - 1 ) * objectPagination.limitItems;

    
    // Tính tổng số trang (tổng sản phẩm chia số sản phẩm trên mỗi trang)
    const totalPage = Math.ceil(countProducts/objectPagination.limitItems);
    objectPagination.totalPage = totalPage;
    
    return objectPagination;
}