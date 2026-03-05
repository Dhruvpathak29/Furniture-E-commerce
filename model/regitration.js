var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var regidata = new Schema({

    FirstName : String,
    LastName : String,
    Email : String,
    password : {
        type:String,
        require:true
    },
    Gender : String

})
module.exports = mongoose.model('regitration', regidata)