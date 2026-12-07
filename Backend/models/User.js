
const {Schema} = require('mongoose');
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: {type: String,required: true,trim: true},

        email: {type: String,required: true,unique: true,lowercase: true,trim: true},

        passwordHash: {type: String,required: true},

        role: {type: String,enum: ["ADMIN", "CONTRIBUTOR"],default: "CONTRIBUTOR",required: true}},{timestamps: true}
);

User.diffIndexes({role: 1,active: 1});

const User = mongoose.model("User", userSchema);

module.exports = User;
