
const authService = require("../services/authService");
const jwt = require("jsonwebtoken");

// REGISTER USER
const registerUserController = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const userData = await authService.registerUser(
            name,
            email,
            password
        );

        return res.status(201).json({
            message: "User registered successfully",
            user: userData
        });

    } catch (error) {
        console.error("Registration error:", error.message);

        return res.status(500).json({
            message: error.message
        });
    }
};

// LOGIN USER
const loginController = async (req, res) => {
    try {
        const { email, password } = req.body;

        const userData = await authService.loginService(
            email,
            password
        );

        const token = jwt.sign(
            {
                userId: userData.id,
                role: userData.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h"
            }
        );

        return res.status(200).json({
            message: "Login successful",
            token: token,
            user: userData
        });

    } catch (error) {
        console.error("Login error:", error.message);

        return res.status(401).json({
            message: error.message
        });
    }
};

// EXPORT BOTH CONTROLLERS
module.exports = {
    registerUserController,
    loginController
};
