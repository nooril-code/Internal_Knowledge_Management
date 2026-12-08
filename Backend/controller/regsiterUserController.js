
const userService = require("../services/userService");

const registerUserController = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Call the service layer
        const userData = await userService.registerUser(
            name,
            email,
            password
        );

        console.log("Registering user:", name, email);

        return res.status(201).json({
            message: "User registered successfully",
            user: userData
        });

    } catch (error) {
        console.error("Registration error:", error.message);

        return res.status(500).json({
            message: "User registration failed",
            error: error.message
        });
    }
};

module.exports = registerUserController;
