var express = require('express');
var router = express.Router();
var regitrationModel = require('../model/regitration');
var cartModel = require('../model/cart')
var addressModel = require('../model/address')
const isLoggedIn = require('../middleware/isloggedin')
const bcrypt = require("bcryptjs");
const addproductModel = require('../model/admin/addproduct');
const nodemailer = require("nodemailer");



// multer use
const multer = require("multer");
const path = require("path");


// get user for regitration

router.get('/apiuser',async(req , res)=>{
    try
    {
  
        const user = await regitrationModel.find()
        res.status(200).json(user)
    }catch(err)
    {
        res.status(404).json({err : 'deatail not found'});
    }
})




// post data for a regitrastion

router.post('/userpost',async(req,res)=>{
    try
    {
        const data = new regitrationModel(req.body);
        await data.save();
        res.status(200).json(data);

    }catch(err)
    {
        res.status(404).json({err:'user not a found'})
    }
})

// delete user 

router.delete('/deluser/:id',async(req,res)=>{
    try{

            const delid = req.params.id;
            const deldata = await regitrationModel.findByIdAndDelete(delid);

            if(deldata)
            {
                    res.status(200).json({message:'user delete sucessfully',delid:deldata});
            }else
            {
                    res.status(200).json({message:'user delete unsucessfully'})
            }
    }catch(err)
    {
            res.status(404).json({message:"user delete fail" , err:err.message });
    }
})

// update data

router.put('/updata/:id',async (req,res)=>{
    try
    {
        const{id}=req.params;
        const updatedata = req.body;
        const item = await regitrationModel.findByIdAndUpdate(id ,updatedata)

        if(item)
        {
                res.status(200).json(item)
        } else
        {
                res.status(200).json({message :"item not updata"})
        }

    }catch(err)
    {
        res.status(404).json({message : "err.message"})
    }
})





// mailar
router.get('/mail',function(req,res){
    res.render("mail");
})

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "pathakdhruv074@gmail.com",     // apna gmail
    pass: "yeoyqhobjqhugdwj"
  }
});

router.post("/send-mail", async (req, res) => {
  const { to, subject, message } = req.body;

  try {
    await transporter.sendMail({
      from:"pathakdhruv074@gmail.com" ,
      to: ["dharuvpathak@gmail.com","rajanghan187@gmail.com"],
      subject: "meeting",
      text: "dear frd "
 
    });

    res.status(200).json({ success: true, msg: "Email sent successfully" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});







router.get('/video',function(req,res){

        res.render('video');
})

// video upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "upload/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

// =====================
// FILE FILTER (ONLY VIDEO)
// =====================
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("video/")) {
    cb(null, true);
  } else {
    cb("Only video files allowed!", false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 50 * 1024 * 1024 } // 50MB
});

// =====================
// VIDEO UPLOAD API
// =====================
router.post("/upload-video", upload.single("video"), (req, res) => {
  res.send({
    success: true,
    message: "Video uploaded successfully",
    file: req.file.filename
  });
});


module.exports = router;
