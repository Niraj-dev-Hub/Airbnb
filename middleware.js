 const express = require("express");

 const Listing = require("./models/listing");
 const ExpressError = require("./utils/expressErr.js");
 const{listingSchema, reviewSchema} =require("./Schema.js");


 module.exports.isLoggedIn = (req,res,next) =>{
  console.log(req.path, "..", req.originalUrl);
      if(!req.isAuthenticated()){

        req.session.redirectUrl = req.originalUrl;
        req.flash("error", "please, Login First");
      return  res.redirect("/login");
    }
next();

}

module.exports.saveRedirectUrl =(req, res, next)=>{
  if(req.session.redirectUrl){
    res.locals.redirectUrl =req.session.redirectUrl;
  }
  next();
};

module.exports.isOwner = async (req,res, next)=>{
  let { id } = req.params;
        let listing = await Listing.findById(id);

        if(!listing){
         req.flash("error", "Listing doesnot exist!");
         return res.redirect("/listings");
        }

        if(!listing.owner || !listing.owner.equals(res.locals.currUser._id)){
          req.flash("error", "you are not the owner of this listing");
          return res.redirect(`/listings/${id}`);
  
}
next();
};

module.exports.validateListing = (req,res,next) =>{
    let{error} = listingSchema.validate(req.body);
    if(error) {
        let errMsg=error.details.map((el) =>el.message).join(",");
        throw new ExpressError(400,errMsg);
    }else {
        next();
    }
    };