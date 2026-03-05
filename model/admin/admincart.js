const mongoose = require('mongoose');
const Schema = mongoose.Schema;

var search = new Schema ({
            product : String,
            price : String,
            deatail : String,
             image:{
                filename :req.file.filename,
                size :req.file.size,
                path:req.file.path
            }
})

module.exports = mongoose.model('admincart' ,search);