const express = require("express");
const { signup,login,forgetpassword,verifyPassResetCode,changepassword} = require("../controllers/Auth");
const router = express.Router();
const { loginvalidator} = require('../utils/loginvalidator');
const { signupvalidator} = require('../utils/signupvalidator');



router.route("/signup")
.post(signupvalidator,signup);
router.route("/login")
.post(loginvalidator,login);

router.route("/forget-password")
  .post(forgetpassword);

// Verify reset code
router.route("/verify-reset-code")
  .post(verifyPassResetCode);

// Reset password
router.route("/reset-password")
  .post(changepassword);

module.exports = router;