var express = require('express');
var router = express.Router();
var addproductModel = require('../model/admin/addproduct');


// multer use
const multer = require("multer");
const path = require("path");
const { render } = require('ejs');



/* GET home page. */
router.get('/', function(req, res, next) {
  res.send('i am admin');
});


// multer use
// // Storage setup
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, "../upload"));  // FIXED uploads
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });


router.get('/product-add',function(req,res){
    res.render('product-add')
})

// store data in database
router.post('/addproduct',upload.single('image'),async function(req,res){
    try
    {
        const {product,price,deatail}=req.body;

        const data = new addproductModel({
            product,
            price,
            deatail,
            image:{
                filename :req.file.filename,
                size :req.file.size,
                path:req.file.path
            }

        });
        await data.save()
        res.redirect('/admin/pro-table');

     } catch(err)
    {
        res.status(404).send('upload data not successfully')
    }
})






// // admin data update

router.post('/update/:id',upload.single('image'),async(req,res)=>{
    try
    {
        const{product,price,deatail}=req.body;

        const prodata =  {

                product,
                price,
                deatail
        }

        if(req.file)
        {
            prodata.image={
                filename :req.file.filename,
                size : req.file.size,
                path : req.file.path
            }
        }
     await addproductModel.findByIdAndUpdate(req.params.id, prodata);
     res.redirect('/admin/pro-table');

    }
    catch(err)
    {
        res.status(404).send('not data upload');
    }
})


// admin update
router.get('/update/:id', async (req, res) => {
    try {
        const admin = await addproductModel.findById(req.params.id);
        res.render('aupdate', { admin });
    } catch (err) {
        res.status(404).send('data not found');
    }
});


// delete data admin 

router.get('/delete/:id',async (req,res)=>{
    try{
         
        await addproductModel.findByIdAndDelete(req.params.id);
        res.redirect('/admin/pro-table');
    }
    catch(err)
    {
        res.status(404).send('delete data unsucessfully');
    }
})


// get data 


router.get('/pro-table',async(req,res)=>{
    try{
        const userdata1 = await addproductModel.find({});
        res.render('admin/pro-table',{userdata1});
    }catch(err)
    {
        res.status(404).send('no data match');
    }
});


module.exports = router;
