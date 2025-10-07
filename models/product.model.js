const mongoose = require('mongoose');
const slug = require('mongoose-slug-updater');
mongoose.plugin(slug);
// Schema cho sản phẩm ( Trường thông tin của sản phẩm )
const productSchema = new mongoose.Schema({
    name : String,
    price : Number,
    thumbnail : String,
    discountPercentage : Number,
    status : String,
    stock : Number,
    position : Number,
    slug :{
        type : String,
        slug : "name",
        unique : true
    },
    deleted : {
        type : Boolean,
        default : false 
    },
    deletedAt : Date,    
},{
    timestamps : true
});

const Product = mongoose.model('Product', productSchema, "products")

module.exports = Product;