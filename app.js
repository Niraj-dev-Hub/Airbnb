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

const listings= require("./routes/listing.js")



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

// View engine setup
app.engine("ejs", engine);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Routes
app.get("/", (req, res) => {
    res.send("Hello world!");
});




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