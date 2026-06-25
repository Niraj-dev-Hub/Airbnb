const Listing = require("../models/listing.js");



module.exports.index= async (req, res) => {
    const allList = await Listing.find({});
    res.render("listings/index.ejs", { allList });
};

// new form
module.exports.renderNewForm =(req, res) => {
  
    res.render("listings/new.ejs");
};

// show routes
module.exports.showRoutes = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id).populate("owner");
    if(!listing){
        req.flash("error", "Listing doesnot exist!");
        res.redirect("/listings");

    }
    res.render("listings/show.ejs", { listing });
};


// post 
module.exports.post=async (req, res) => {
         
          if(!req.body.listing){
            throw new ExpressError(400, "Send valid Data for listing");
          }
        
        const formData = req.body.listing;
        const listingData = {
            ...formData,
            image: {
                filename: req.file ? req.file.filename : "default.jpg",
                url: req.file ? `/uploads/${req.file.filename}` : ''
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
   
    
};

module.exports.editRoute =async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);

      if(!listing){
        req.flash("error", "Listing doesnot exist!");
        res.redirect("/listings");

    }
    res.render("listings/edit.ejs", { listing });
};

// for updation
module.exports.updateRoute =async (req, res) => {
    try {
        let { id } = req.params;
        const formData = req.body.listing;
      const listing = await Listing.findById(id);

    //    if(!listing.owner.equals(res.locals.currUser._id)){
    //     req.flash("error", "you don't have permission to edit");
    //     return res.redirect(`/listings/${id}`);

    //    }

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
};

//for deletion

module.exports.delete= async (req, res) => {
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
};