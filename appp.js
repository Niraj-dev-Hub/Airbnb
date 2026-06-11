// basic setup 
const express = require("express");

const mongoose = require("mongoose");
const engine= require("ejs-mate");
const path = require("path");
const Listing = require("./models/listing.js");

const app = express();
const methodOverride = require("method-override");
const  wrapAsync= require("./utils/wrapAsync.js");
const expressErr= require("./utils/expressErr.js");





//setting up to database 
let mongo = ('mongodb://127.0.0.1:27017/wanderlust');

//calling database
main().then(() =>{
    console.log("connected to DB");

}).catch((err)   =>{
   console.log(err);
});

async function main () {
    await mongoose.connect(mongo);
}

app.get("/", (req, res) =>{
    console.log("Hi, I am root (:");
    res.send("Hello world!");
})

app.engine("ejs", engine);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));



//index route

app.get("/listings", async(req, res) =>{
   const allList= await Listing.find({});
   res.render("listings/index.ejs",{allList});
});


//New route
app.get("/listings/new", (req, res) => {
    res.render("listings/new.ejs");
});

//show route

app.get("/listings/:id", async(req, res)=>{
    let {id} = req.params;
    const listing= await Listing.findById(id);
    res.render("listings/show.ejs", {listing});
})

//create route 
app.post("/listings", async(req,res) =>{
    // let {title, description,image,price,location,country} = req.body;
    // let listing= req.body.listing;
   const newListing=  new Listing(req.body.listing);
   newListing.save();
  res.redirect("/listings");
})


//edit route

app.get("/listings/:id/edit", async(req,res)=>{
     let {id} = req.params;
      const listing= await Listing.findById(id);
       res.render("listings/edit.ejs", {listing});

});

//update route
app.post("/listings/:id",async (req, res)=>{
    let {id} = req.params;
   await Listing.findByIdAndUpdate(id, {...req.body.listing});
   res.redirect(`/listings/${id}`);
});

// delete route

// app.delete("/listings/:id", async(req, res) => {
//   let { id } = req.params;
//   let deletedListing=await Listing.findByIdAndDelete(id);
//   console.log(deletedListing);
//   res.redirect("/listings"); // 👈 VERY IMPORTANT
// // console.log("method");
// // res.send("working");
// });

app.delete("/listings/:id", async (req, res) => {
  let { id } = req.params;
  let deletedListing = await Listing.findByIdAndDelete(id);
  console.log(deletedListing);
  res.redirect("/listings");
//  res.send("working");
//  console.log("delete working");
});


// app.get("/testListing", async(req, res)=>{
//     // let sampleListing =new Listing({
//     //     tittle:"My new villa",
//     //     description: "by the beach",
//     //     price: 1200,
//     //     location:"calangute, goa",
//     //     country: "India",

//     // })
//     // await sampleListing.save();

//     console.log("sample is listing");
//     res.send("successfull");

// });




app. listen(8080, () =>{
    console.log("App is listening on port 8080");
});