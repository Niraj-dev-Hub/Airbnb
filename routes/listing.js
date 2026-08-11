


const express = require("express");
const router= express.Router();
const{listingSchema, reviewSchema} =require("../Schema.js");
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/expressErr.js");
const Listing = require("../models/listing.js");
const {isLoggedIn, isOwner, validateListing} = require("../middleware.js");
const listingController = require("../controllers/listings.js");
const multer  = require('multer');
const {storage} = require("../cloudConfig.js");
const upload = multer({ storage });


// router .route
router.route("/")
.get(wrapAsync(listingController.index))  // show route 
.post(
     isLoggedIn,
     upload.single('listing[image]'),
     validateListing,
     wrapAsync( listingController.post)   // post
    );

    // NEW ROUTE
     router.get("/new", isLoggedIn, listingController.renderNewForm);

  // router.route for :id
    router.route("/:id")
     .get(isLoggedIn, wrapAsync(listingController.showRoutes))  // show routes
     .put(
        isLoggedIn,
        isOwner,
         upload.single('listing[image]'),
       wrapAsync( listingController.updateRoute)
    )   // update routes
     .delete(isLoggedIn,isOwner, listingController.delete);     // delete routes

// EDIT ROUTE
router.get("/:id/edit",
    isLoggedIn,
    isOwner,
    wrapAsync( listingController.editRoute));

module.exports= router;