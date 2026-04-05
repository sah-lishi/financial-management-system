import { options } from "../constants.js"
import User from "../models/user.model.js"
import ApiError from "../utils/ApiError.js"
import ApiResponse from "../utils/ApiResponse.js"
import asyncHandler from "../utils/asyncHandler.js"

const userRegistration = asyncHandler(async(req, res) => {
    const {firstname, lastname, email, password} = req.body
    if([firstname, email, password].some((val) => !val || val.trim() === "")) {
        throw new ApiError(400, "All fields are required")
    }

    const userExist = await User.findOne({ email })

    if(userExist) {
        throw new ApiError(409, `User with email ${email} already exists`)
    }

    const newUser = await User.create({
        firstname,
        lastname: lastname || "",
        email,
        password, 
    })

    const accessToken = newUser.generateAccessToken()
    const refreshToken = newUser.generateRefreshToken()
    
    newUser.refreshToken  = refreshToken
    await newUser.save({validateBeforeSave: false})

    const user = await User.findById(newUser._id).select("-password -refreshToken")

    return res
        .status(201)
        .cookie("accessToken", accessToken, options)
        .cookie("refreshToken", refreshToken, options)
        .json(new ApiResponse(user, "User registered successfully"))
})

const login = asyncHandler(async (req, res) => {
    const {email, password} = req.body

    if(!email || !email.trim())
        throw new ApiError(400, "Email is required")
    if(!password || password.trim() === "")
        throw new ApiError(400, "Password is required")

    const existingUser = await User.findOne({ email }).select("+password")

    if(!existingUser)
        throw new ApiError(401, "Invalid credentials")

    const isPasswordValid = await existingUser.checkPassword(password)
    if(!isPasswordValid)
        throw new ApiError(400, "Password is incorrect")
    
    const accessToken = existingUser.generateAccessToken()
    const refreshToken = existingUser.generateRefreshToken()

    existingUser.refreshToken = refreshToken
    await existingUser.save({validateBeforeSave: false})

    const user = await User.findById(existingUser._id).select("-password -refreshToken")

    return res
        .status(200)
        .cookie("accessToken", accessToken, options)
        .cookie("refreshToken", refreshToken, options)
        .json(new ApiResponse(user, "User logged in successfully"))
})

const logout = asyncHandler(async (req, res) => {
    await User.findByIdAndUpdate(
        req.user?._id,
        { $unset: {refreshToken: 1}}
    )

    return res
        .clearCookie("accessToken", options)
        .clearCookie("refreshToken", options)
        .json(new ApiResponse({}, "Logged out successfully"))
})

const refreshAccessToken = asyncHandler(async (req, res) => {
    const refershToken = req.cookies?.refreshToken
    const user = await User.findOne({refreshToken: refershToken})
    
    if(!user)
        throw new ApiError()
    const accessToken = user.generateAccessToken()
    const refreshToken = user.generateRefreshToken()

    user.refreshToken = refershToken

    return res.status(200)
        .cookie("accessToken", accessToken, options)
        .cookie("refreshToken", refreshToken, options)
        .json(new ApiResponse({}, "Tokens generated"))
})

const updatePassword = asyncHandler(async(req, res) => {
    const {oldPassword, newPassword, confirmPassword} = req.body

    if([oldPassword, newPassword, confirmPassword].some(val => !val || val.trim() === "")) {
        throw new ApiError(400, "All fields are required")
    }
    if(newPassword !== confirmPassword)
        throw new ApiError(400, "Password incorrect")

    const user = await User.findById(req.user?._id).select("+password")
    
    const oldPassConfirm = await user.checkPassword(oldPassword)
    
    if(!oldPassConfirm)
        return new ApiError(400, "Password is incorrect")
    
    user.password = newPassword
    await user.save({validateBeforeSave: false})

    return res.status(200).json(new ApiResponse({}, "Password updated successfully"))
})

export {userRegistration, login, logout, refreshAccessToken, updatePassword}