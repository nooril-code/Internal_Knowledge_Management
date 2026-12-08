
const express = require("express");
const router = express.Router();

const registerUserController = require("../controller/registerUserController");
const validateUser = require("../middleware/userMiddleware");

// User registration route
router.post(
    "/register",
    validateUser,
    registerUserController
);

module.exports = router;
