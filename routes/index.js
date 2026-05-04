var express = require('express');
var router = express.Router();
var regitrationModel = require('../model/regitration');
var cartModel = require('../model/cart')
var addressModel = require('../model/address')
const isLoggedIn = require('../middleware/isloggedin')
const bcrypt = require("bcryptjs");
const addproductModel = require('../model/admin/addproduct');


// multer use
const multer = require("multer");
const path = require("path");


/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

router.get('/home',function(req,res,next){
  res.render('home');
})

router.get('/services',function(req,res){
  res.render('services');
})

router.get('/blog',function(req,res){
  res.render('blog')
})

router.get('/shop',async(req,res)=>{
    try{
        const userdata1 = await addproductModel.find({})
        console.log(userdata1);
        res.render('shop',{userdata1} );
    }catch(err)
    {
        res.status(404).send('no data match');
    }
});

router.get('/aboutus',function(req,res,next){
  res.render('aboutus');
})
router.get('/contactus',function(req,res,next)
{
  res.render('contactus')
})

// login with session
router.get('/login', (req, res) => {
  const error = req.session.error;
  req.session.error = null;
  res.render('login', { error });
});


//regitration data 
router.post('/regitration', async (req, res) => {
  const { FirstName, LastName, Email, password, Gender } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);  // hash password

  const newUser = new regitrationModel({
    FirstName,
    LastName,
    Email,
    password: hashedPassword,
    Gender
  });

  await newUser.save();
  res.redirect('/login');
});






// regitration and login data fetch 
router.post("/logg", async (req, res) => {
  try
  {
  const { Email , password}= req.body;

  const user = await regitrationModel.findOne({ Email });
  
  if (!user)
    {
        return res.render("login", { error: "User not found" });
    } else

  if (!user.password || typeof user.password !== "string") 
    {
      return res.render("login", { error: "Invalid password stored" });
    }


 //regitration form

     router.post('/regitrater',(req,res)=>
 {

    var regidata = {
       fullName : req.body.fullName,
      mobile : req.body.mobile,
       Email : req.body.Email,
      state : req.body.state,
      city : req.body.city,
       Password : req.body.Password,
      
     }
    
    var result = new  addressModel(regidata);
     result.save();
     res.redirect('/payment');
    })


  // bcrypt.compare expects both args as string login
  const isMatch = await bcrypt.compare(password, user.password); 
  if (!isMatch)
    {
       return res.render("login", { error: "Wrong Password" });
    }
  
          req.session.user = user;
          res.redirect("/home");
  }

  catch(err)
  {
      res.render("login", { error: "Server Error" });

  }
});






// multer use
// Storage setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage: storage });



// add to cart data 

router.post('/cart',isLoggedIn, async (req, res) => {
  try {
    const { product, price, image } = req.body;

    // price "$50.00" → 50
    const numericPrice = parseFloat(price.replace('$', ''));

    let existingItem = await cartModel.findOne({ product });

    if (existingItem) {
      existingItem.quantity ++;
      existingItem.subtotal = numericPrice * existingItem.quantity;
      existingItem.total = existingItem.subtotal;
      existingItem.price = numericPrice;
      await existingItem.save();

      // console.log("Updated item: ", existingItem);
    } else {
      const newcartdata = new cartModel({
        product,
        price: numericPrice,
        quantity: 1,
        image,
        subtotal: numericPrice,
        total: numericPrice
      });

      await newcartdata.save();
      // console.log("New Item Added:", newcartdata);
    }

    res.redirect('/add-cart');
  } catch (err) {
    res.status(500).send("Cart data was not successfully stored");
  }
});

//remove item for add to cart page
router.post('/remove-item', async (req, res) => {
  try {
    const { id } = req.body;
    await cartModel.findByIdAndDelete(id);
    res.redirect('/add-cart');
  } catch (err) {
    console.log(err);
    res.status(500).send("Error removing item");
  }
});



// GET Route to display all cart items
router.get('/add-cart', async (req, res) => {
  try {
    const userdata1 = await cartModel.find({});
    res.render('add-cart', { userdata1 });
  } 
  catch (err) {
    res.status(404).send("Failed to retrieve cart data");
  }
});



// get data to addtocart 
router.get('/useraddress', async function (req, res) {
  try {
    // Cart item ko user ke hisaab se find karo
    const getcartitem = await cartModel.find({ }); 
    // Example: user ke hisaab se fetch karo


    if (!getcartitem) {
      return res.status(404).json({ error: 'Cart not found' });
    }


    // Total price nikal lo cart se
    const total1 = getcartitem.reduce((sum, item)=>sum + item.subtotal , 0);
   

    // Delivery charges calculate karo
    const deliveryCharge = 80;
    const finalAmount = total1 + deliveryCharge;

  

    // Render karo template with data
    res.render('useraddress', {userdata1:getcartitem, userdata3:finalAmount, userdata4:deliveryCharge});


  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error, try again' });
  }
});


// router.post('/place-order',(req,res)=>
// {

//     var placedata = {
//       fullName : req.body.fullName,
//       mobile : req.body.mobile,
//       pincode : req.body.pincode,
//       state : req.body.state,
//       city : req.body.city,
//       house : req.body.house,
//       area : req.body.area
//     }
    
//     var result = new  addressModel(placedata);
//     result.save();
//     res.redirect('/payment');
// })

router.post('/place-order',(req,res)=>
{
    var placedata = {
      fullName : req.body.fullName,
      mobile : req.body.mobile,
      pincode : req.body.pincode,
      state : req.body.state,
      city : req.body.city,
      house : req.body.house,
      area : req.body.area,
      finalAmount : req.body.finalAmount   // ⭐ ADD THIS
    }
    
    var result = new addressModel(placedata);
    result.save();

    // Redirect with amount
    res.redirect('/payment?amount=' + req.body.finalAmount);
});

router.get('/payment', function(req, res) {

  const amount = req.query.amount || 0;

  // UPI URL Banega iss amount ka
  const upiUrl = `upi://pay?pa=yourupi@bank&pn=Furni%20Store&am=${amount}&cu=INR`;

  res.render('payment', { amount, upiUrl });
});





router.get('/search', async (req, res) => {
  try {
    const query = req.query.q ? req.query.q.trim() : "";

    if (!query) {
     const allProducts = await addproductModel.find({});
      return res.render('shop', {userdata1: allProducts, query,  message: "Please enter a search term." });
    }

    const filtered = await addproductModel.find({
      product: { $regex: query, $options: "i" }
    });

    res.render('shop', {
      userdata1: filtered,
      query,
      message: filtered.length ? null : "No product found 12345"
    });

  } catch (error) {
    console.log(error);
    res.status(500).send("Search error");
  }
});



module.exports = router;
