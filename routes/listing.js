const express = require("express");
const router= express.Router();
const{listingSchema, reviewSchema} =require("../Schema.js");
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/expressErr.js");
const Listing = require("../models/listing.js");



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
router.get("/new", (req, res) => {
    res.render("listings/new.ejs");
});

// SHOW ROUTE
router.get("/:id", async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/show.ejs", { listing });
});

// CREATE ROUTE
router.post("/",
    validateListing,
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
        await newListing.save();
        res.redirect("/listings");
   
    
}));

// EDIT ROUTE
router.get("/:id/edit", async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/edit.ejs", { listing });
});

// UPDATE ROUTE 
router.put("/:id", async (req, res) => {
    try {
        let { id } = req.params;
        const formData = req.body.listing;
        const updateData = {
            ...formData,
            image: {
                filename: "user_uploaded",
                url: formData.image || ''
            }
        };
        
        if (!updateData.image.url || updateData.image.url.trim() === '') {
            delete updateData.image;
        }
        
        await Listing.findByIdAndUpdate(id, updateData);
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
        res.redirect("/listings");
    } catch (err) {
        console.error("Error deleting listing:", err);
        res.status(500).send("Error: " + err.message);
    }
});



module.exports= router;