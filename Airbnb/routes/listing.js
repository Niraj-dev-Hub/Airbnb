const express = require("express");
const router= express.Router();
const{listingSchema, reviewSchema} =require("../Schema.js");
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/expressErr.js");
const Listing = require("../models/listing.js");
const {isLoggedIn} = require("../middleware.js");


const validateListing = (req,res,next) =>{
    let{error} = listingSchema.validate(req.body);
    if(error) {
        let errMsg=error.details.map((el) =>el.message).join(",");
        throw new ExpressError(400,errMsg);
    }else {
        next();
    }
    };

// INDEX ROUTE
router.get("/", async (req, res) => {
    const allList = await Listing.find({});
    res.render("listings/index.ejs", { allList });
});

// NEW ROUTE
router.get("/new", isLoggedIn, (req, res) => {
    console.log(req.user);
   

    res.render("listings/new.ejs");
});

// SHOW ROUTE
router.get("/:id",isLoggedIn, async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id).populate("owner");
    if(!listing){
        req.flash("error", "Listing doesnot exist!");
        res.redirect("/listings");

    }
    res.render("listings/show.ejs", { listing });
});

// CREATE ROUTE
router.post("/",

    validateListing,
    isLoggedIn,
     wrapAsync( async (req, res) => {
        
          if(!req.body.listing){
            throw new ExpressError(400, "Send valid Data for listing");
          }
        
        const formData = req.body.listing;
        const listingData = {
            ...formData,
            image: {
                filename: "user_uploaded",
                url: formData.image || ''
            }
        };
        
        if (!listingData.image.url || listingData.image.url.trim() === '') {
            delete listingData.image;
        }
        
        const newListing = new Listing(listingData);
        newListing.owner = req.user._id;
        await newListing.save();
        req.flash("success", "New listing created!");
        res.redirect("/listings");
   
    
}));

// EDIT ROUTE
router.get("/:id/edit",isLoggedIn, async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
      if(!listing){
        req.flash("error", "Listing doesnot exist!");
        res.redirect("/listings");

    }
    res.render("listings/edit.ejs", { listing });
});

// UPDATE ROUTE 
router.put("/:id",isLoggedIn, async (req, res) => {
    try {
        let { id } = req.params;
        const formData = req.body.listing;
        const listing = await Listing.findById(id);
        if (!listing) {
            throw new ExpressError(404, "Listing not found");
        }

        listing.title = formData.title;
        listing.description = formData.description;
        listing.price = formData.price;
        listing.location = formData.location;
        listing.country = formData.country;

        const imageUrl = formData.image && formData.image.trim();
        if (imageUrl) {
            listing.image = {
                filename: "user_uploaded",
                url: imageUrl
            };
        }

        await listing.save();
        req.flash("success", "Listing updated!");

        res.redirect(`/listings/${id}`);
    } catch (err) {
        console.error("Error updating listing:", err);
        res.status(500).send("Error: " + err.message);
    }
});

// DELETE ROUTE
router.delete("/:id",async (req, res) => {
    try {
        let { id } = req.params;
        await Listing.findByIdAndDelete(id);
        console.log("Listing deleted:", id);
        req.flash("success", "listing deleted!");

        res.redirect("/listings");
    } catch (err) {
        console.error("Error deleting listing:", err);
        res.status(500).send("Error: " + err.message);
    }
});



module.exports= router;