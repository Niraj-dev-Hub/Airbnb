const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const{saveRedirectUrl} = require("../middleware.js");

const userController = require("../controllers/user.js");

// router.route for signup
router.route("/signup")
.get( userController.renderSignup)
.post(
  wrapAsync(userController.post),
);



//login form
router.route("/login")
.get( userController.renderLoginForm)
// login route
.post(
  saveRedirectUrl,
  passport.authenticate("local", {
    failureRedirect: "/login",
    failureFlash: true,
  }),
    userController.loginRoute,
);


//logout route
router.get("/logout",userController.logoutRoute );

module.exports = router;
