
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const RevokedToken = require("../models/RevokedToken");
const AuditLog = require("../models/AuditLog");
const crypto = require("crypto");
const registerUser = async (userData) => {
    const { name, email, password } = userData;

    const normalizedEmail = email.toLowerCase().trim();
    const existingUser = await User.findOne({
        email: normalizedEmail
    });
    if (existingUser) {
        const err = new Error("Email is already registered");
        err.statusCode = 409;
        throw err;
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({
        name: name.trim(),
        email: normalizedEmail,
        passwordHash,
        role: "USER"
    });
    await AuditLog.create({
        action: "USER_REGISTERED",
        actor: {
            userId: user._id,
            email: user.email,
            role: user.role
        },
        entityType: "USER",
        entityId: user._id.toString()
    });
    return {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
    };
};
const loginUser = async (userData) => {
    const { email, password } = userData;

    const normalizedEmail = email.toLowerCase().trim();

    const user = await User.findOne({
        email: normalizedEmail
    }).select("+passwordHash");

    if (!user) {
        const err = new Error("Invalid email or password");
        err.statusCode = 401;
        throw err;
    }
    const isMatch = await bcrypt.compare(
        password,
        user.passwordHash
    );
    if (!isMatch) {
        await AuditLog.create({
            action: "FAILED_LOGIN_ATTEMPT",
            actor: {
                email: user.email,
                role: user.role
            },
            entityType: "AUTH",
            entityId: user._id.toString(),
            details: {
                message: "Invalid credentials"
            }
        });
        const err = new Error("Invalid email or password");
        err.statusCode = 401;
        throw err;
    }
    if (!user.active) {
        const err = new Error("User account is deactivated");
        err.statusCode = 403;
        throw err;
    }
    user.lastLoginAt = new Date();
    await user.save();
    const jti = crypto.randomUUID();
    const token = jwt.sign(
        {
            id: user._id.toString(),
            role: user.role,
            jti
        },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRY_DATE || "1h"
        }
    );
    await AuditLog.create({
        action: "LOGIN_SUCCESS",
        actor: {
            userId: user._id,
            email: user.email,
            role: user.role
        },
        entityType: "AUTH",
        entityId: user._id.toString()
    });
    return {
        token,
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
        }
    };
};
const logoutUser = async (userData, tokenPayload) => {
    if (!userData || !tokenPayload) {
        const err = new Error("User and token data are required");
        err.statusCode = 400;
        throw err;
    }
    if (tokenPayload.jti && tokenPayload.exp) {
        await RevokedToken.create({
            jti: tokenPayload.jti,
            userId: userData._id,
            revokedAt: new Date(),
            expiresAt: new Date(tokenPayload.exp * 1000)
        });
    }
    await AuditLog.create({
        action: "LOGOUT_SUCCESS",
        actor: {
            userId: userData._id,
            email: userData.email,
            role: userData.role
        },
        entityType: "AUTH",
        entityId: userData._id.toString()
    });
};
module.exports = {
    registerUser,
    loginUser,
    logoutUser
};