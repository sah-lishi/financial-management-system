import mongoose from "mongoose"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import _config from "../config/index.js"

const userSchema = new mongoose.Schema({
    firstname: {
        type: String,
        required: [true, "Firstname is required"],
        trim: true
    },
    lastname: {
        type: String,
        trim: true
    },
    email: {
        type: String,
        required: [true, "email is required for login"],
        trim: true,
        unique: true,
        lowercase: true,
    },
    password: {
        type: String,
        required: true,
        select: false
    },
    role: {
        type: String,
        enum: ["viewer", "analyst", "admin"],
        default: "viewer"
    },
    isActive: {
        type: Boolean,
        default: true
    },
    refreshToken: {
        type: String,
        select: false
    },
}, {timestamps: true})

userSchema.pre("save", async function() {
    if(!this.isModified("password"))
        return 
    this.password = await bcrypt.hash(this.password, 10)
})

userSchema.methods.checkPassword = async function(inputPassword) {
    return await bcrypt.compare(inputPassword, this.password)
}

userSchema.methods.generateAccessToken = function() {
    return jwt.sign(
        {
            _id: this._id,
            email: this.email,
            role: this.role
        },
        _config.access_token,
        {
            expiresIn: _config.access_token_expiry
        }
    )
}

userSchema.methods.generateRefreshToken = function() {
    return jwt.sign(
        {
            _id: this._id
        },
        _config.refresh_token,
        {
            expiresIn: _config.refresh_token_expiry
        }
    )
}

userSchema.virtual("fullname").get(function() {
    return `${this.firstname} ${this.lastname || ""}`
})

const User = mongoose.model("User", userSchema)

export default User