const mongoose = require('mongoose');
const Schema = mongoose.Schema;

var product1 = new Schema({
    product : String,
    price : String,
    deatail : String,
    image : {
                filename:String,
                size:String,
                path:String
    }
})
module.exports = mongoose.model('addproduct',product1);