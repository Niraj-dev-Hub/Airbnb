<<<<<<< HEAD
=======
if(process.env.NODE_ENV !="prouction"){
require('dotenv').config();

};


>>>>>>> f66e2df (adding new cloudConfig files)
const express = require("express");
const mongoose = require("mongoose");
const ejs = require("ejs");
const engine = require("ejs-mate");
const path = require("path");
const Listing = require("./models/listing.js");
const app = express();
const methodOverride = require("method-override");
const wrapAsync = require("./utils/wrapAsync.js");
const ExpressError = require("./utils/expressErr.js");
const Review = require("./models/review.js");
const{listingSchema, reviewSchema} =require("./Schema.js");
<<<<<<< HEAD

const listings= require("./routes/listing.js")


=======
const session = require("express-session");
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");
const user= require("./routes/user.js");


const listingRouter= require("./routes/listing.js");
const userRouter= require("./routes/user.js");
>>>>>>> f66e2df (adding new cloudConfig files)

// Database connection
const mongo = 'mongodb://127.0.0.1:27017/wanderlust';

main().then(() => {
    console.log("Connected to DB");
}).catch((err) => {
    console.log(err);
});

async function main() {
    await mongoose.connect(mongo);
}

// Middleware setup
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method")); // 
app.use(express.static(path.join(__dirname, "public")));
<<<<<<< HEAD
=======
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
>>>>>>> f66e2df (adding new cloudConfig files)

// View engine setup
app.engine("ejs", engine);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

<<<<<<< HEAD
=======

const sessionOption ={
    secret : "mysupersecretcode",
    resave : false,
    saveUninitialized  : true,
    cookie: {
        expires: Date.now() + 7*24*60*60*1000,
        maxAge: 7*24*60*60*1000,
        httpOnly: true,
    },

};

>>>>>>> f66e2df (adding new cloudConfig files)
// Routes
app.get("/", (req, res) => {
    res.send("Hello world!");
});


<<<<<<< HEAD


    const validateReview = (req,res,next) =>{
    let{error} = reviewSchema.validate(req.body);
    if(error) {
        let errMsg=error.details.map((el) =>el.message).join(",");
        throw new ExpressError(400,errMsg);
    }else {
        next();
    }
    };

    //reviews post route

app.post("/listings/:id/reviews",validateReview ,async(req, res) =>{
     
    let listing = await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review);

      

     listing.reviews.push(newReview);
     
    await newReview.save();
    await listing.save();

    console.log("new review saved");
    res.redirect(`/listings`);

    

});



app.use("/listings", listings);

=======
app.use(session(sessionOption));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());



app.use((req, res, next) =>{
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");

    res.locals.currUser =req.user; 

    next();
})






//     const validateReview = (req,res,next) =>{
//     let{error} = reviewSchema.validate(req.body);
//     if(error) {
//         let errMsg=error.details.map((el) =>el.message).join(",");
//         throw new ExpressError(400,errMsg);
//     }else {
//         next();
//     }
//     };

//     //reviews post route

// app.post("/listings/:id/reviews",validateReview ,async(req, res) =>{
     
//     let listing = await Listing.findById(req.params.id);
//     let newReview = new Review(req.body.review);

      

//      listing.reviews.push(newReview);
     
//     await newReview.save();
//     await listing.save();

//     console.log("new review saved");
//     res.redirect(`/listings`);

    

// });


// app.get("/demouser",async(req,res)=>{
//     let fakeUser= new User({
//         email:"nir@gmail.com",
//         username:"niraj",
//     });
//   let registeredUser = await  User.register(fakeUser,"12345");
//   res.send(registeredUser);
// });


app.use("/listings", listingRouter);
app.use("/", userRouter);
>>>>>>> f66e2df (adding new cloudConfig files)



app.all('/*path', (req, res) => {
  res.status(404).send('404 - Page Not Found');
});


app.use((err,req,res,next) =>{
    console.error("Error deleting listing:", err);
    let {statusCode,message} =err;
        res.status(statusCode).send("Error: " + message);

    });

// Server start
app.listen(8080, () => {
    console.log("App is listening on port 8080");
});