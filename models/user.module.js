const mongoose = require("mongoose")
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    role: {
        type: String,
        enum: ["admin", "customer"],
        default: "customer",
    },
    email: {
        type: String,
        unique: true,
        required: true,
        trim: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true,
        trim: true
    },
    phone:{
        type:Number,
        unique:true,
        trim:true
    },
    isVerified:{
        type:Boolean,
        default:false
    }, refreshToken: {
            type: String
        }
})
const User = mongoose.model("User", userSchema)
module.exports = User