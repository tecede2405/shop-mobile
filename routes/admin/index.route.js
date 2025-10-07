const systemConfig = require('../../config/system');

//Import các route
const dashboardRoutes = require('./dashboard.route');
const productRoutes = require('./product.route');
module.exports = (app) => {

    const PATH_ADMIN = systemConfig.prefixAdmin; // lấy đường dẫn admin từ config

    //sử dụng các route
    app.use(PATH_ADMIN + '/dashboard', dashboardRoutes);
    app.use(PATH_ADMIN + '/products', productRoutes);
    
}   