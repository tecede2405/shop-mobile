//Import các route
const productRoutes = require('./product.route');
const homeRoutes = require('./home.route');

module.exports = (app) =>{
    //sử dụng các route
    app.use('/', homeRoutes);
    
    app.use('/products', productRoutes);
}