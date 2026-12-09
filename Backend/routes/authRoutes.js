
const express = require("express");
const router = express.Router();

const authController = require("../controller/authController");
const validateUser = require("../middleware/userMiddleware");

// Registration
router.post(
    "/register",
    validateUser,
    authController.registerUserController
);

// Login
router.post(
    "/login",
    authController.loginController
);

module.exports = router;

