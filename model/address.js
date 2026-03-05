var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var adddata = new Schema ({
    fullName:String,
    mobile : Number,
    pincode : Number,
    state : String,
    city : String,
    house: String,
    area : String,

})
module.exports = mongoose.model('address',adddata)