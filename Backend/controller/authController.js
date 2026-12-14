const authService = require("../services/authService");

// Send JWT token through cookie
const sendTokenCookie = (res, token) => {
    res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 24 * 60 * 60 * 1000
    });
};

// REGISTER USER
const registerUserController = async (req, res, next) => {
    try {
        const userData = await authService.registerUser(req.body);

        return res.status(201).json(userData);

    } catch (error) {
        next(error);
    }
};

// LOGIN USER
const loginController = async (req, res, next) => {
    try {
        const result = await authService.loginUser(req.body);

        sendTokenCookie(res, result.token);

        return res.status(200).json({
            message: "Login successful",
            user: result.user
        });

    } catch (error) {
        next(error);
    }
};

// LOGOUT USER
const logoutController = async (req, res, next) => {
    try {
        await authService.logoutUser(
            req.user,
            req.tokenPayload
        );

        res.clearCookie("token", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict"
        });

        return res.status(200).json({
            message: "Logout successful"
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    registerUserController,
    loginController,
    logoutController
};