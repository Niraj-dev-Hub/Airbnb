const express = require("express");

const User = require("../models/user.js");

// render signup form
module.exports.renderSignup =(req, res) => {
  res.render("users/signup.ejs");
};

// signup 
module.exports.post= async (req, res, next) => {
    try {
      let { username, email, password } = req.body;
      const newUser = new User({ email, username });
      let registeredUser = await User.register(newUser, password);
      console.log(registeredUser);

      req.login(registeredUser, (err) => {
        if (err) {
          return next(err);
        }
        req.flash("success", "Welcome to Wanderlust!");
        res.redirect("/listings");
      });
    } catch (e) {
      req.flash("error", e.message);
      res.redirect("/signup");
    }
  };


  module.exports.renderLoginForm =(req, res) => {
  res.render("users/login.ejs");
};


// login route
module.exports.loginRoute =async (req, res) => {
    req.flash("success", "welcome back to wanderlust!");

    let redirectUrl = res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
  };


  //logout route
  module.exports.logoutRoute =(req, res, next) => {
  req.logout((err) => {
    if (err) {
      next(err);
    }
    req.flash("success", "You are logged out!");
    res.redirect("/listings");
  });
};