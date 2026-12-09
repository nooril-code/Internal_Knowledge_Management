
const User = require("../models/User");
const bcrypt = require("bcryptjs");

// REGISTER USER
const registerUser = async (name, email, password) => {
    // Check if email already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
        throw new Error("Email is already registered");
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 10);

    // Save user in MongoDB
    const user = await User.create({
        name,
        email,
        passwordHash,
        role: "CONTRIBUTOR"
    });

    return {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
    };
};

// LOGIN USER
const loginService = async (email, password) => {
    // Find user by email
    const user = await User.findOne({
        email: email.toLowerCase().trim()
    });

    if (!user) {
        throw new Error("Invalid email or password");
    }

    // Compare entered password with stored hash
    const isPasswordValid = await bcrypt.compare(
        password,
        user.passwordHash
    );

    if (!isPasswordValid) {
        throw new Error("Invalid email or password");
    }

    return {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
    };
};

// EXPORT BOTH FUNCTIONS
module.exports = {
    registerUser,
    loginService
};
