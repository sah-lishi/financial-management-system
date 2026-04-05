import _config from "../config/index.js";
import User from "../models/user.model.js";
import ApiError from "../utils/ApiError.js";
import asyncHandler from "../utils/asyncHandler.js";
import jwt from "jsonwebtoken"

const jwtVerify = asyncHandler(async (req, res, next) => {
    try {
        if(!req.cookies || !req.cookies.accessToken)
            throw new ApiError(400, "User not logged in")

        const token = req.cookies?.accessToken
        const decodedToken = jwt.verify(token, _config.access_token)
        const user = await User.findById(decodedToken._id).select("-password -refreshToken")

        if(!user)
            throw new ApiError(401, "User not found")

        if(!user.isActive)
            throw new ApiError(403, "User is inactive")
        req.user = user
        next()
    } catch (error) {
            throw new ApiError(403, "Unauthorized")
    }
})

export {jwtVerify}