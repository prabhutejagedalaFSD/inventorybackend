const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    productname: {type:String,required:true},
    brand :{type:String,required:true},
    price: {type:Number,required:true},
    category: {type:String,required:true},
    countInStock: {type:Number, default: 0},
    rating: {type:Number, default: 0},
});

const Product= mongoose.model('Product', productSchema);
module.exports = Product;