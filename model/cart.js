var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var cartdata = new Schema({

        product : String,
        price : String,
        quantity : String,
        image : String,
        subtotal : Number,
    total : Number,
    finalAmount:Number
})
module.exports = mongoose.model('cart', cartdata)