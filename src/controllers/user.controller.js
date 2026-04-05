import User from "../models/user.model.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";

const getAllUsers = asyncHandler(async (req, res, next) => {
    const users = await User.find().select("-password")
    return res
        .status(200)
        .json(new ApiResponse(users, "Users fetched successfully"))
})

const updateUserRole = asyncHandler(async (req, res, next) => {
    const {user_id} = req.params
    const {role} = req.body
    if(!user_id || !role)
        throw new ApiError(400, "User Id or role is missing")
    if(user_id === req.user._id.toString())
        throw new ApiError(400, "Cannot update your own role.")
    
    const allowedRoles = ["viewer", "analyst", "admin"]
    if(!allowedRoles.includes(role))
        throw new ApiError(400, "Invalid role")

    const user = await User.findByIdAndUpdate(
        user_id, 
        {role}, 
        {returnDocument: "after", runValidators: true}
    ).select("-password")

    if (!user) {
        throw new ApiError(404, "User not found");
    }

    return res.status(200).json(
        new ApiResponse(user, "User role updated")
    )
})

const updateUserStatus = asyncHandler(async (req, res, next) => {
    const {user_id} = req.params
    const {status} = req.query
    if(!user_id || status === undefined || status === null)
        throw new ApiError(400, "User Id or status is missing")
    if(user_id === req.user._id.toString())
        throw new ApiError(400, "Cannot update your own role.")

    const user = await User.findByIdAndUpdate(
        user_id, 
        {isActive: status}, 
        {returnDocument: "after", runValidators: true}
    ).select("-password")

    if (!user) {
        throw new ApiError(404, "User not found");
    }

    return res.status(200).json(
        new ApiResponse(user, "User role updated")
    )
})

export {getAllUsers, updateUserRole, updateUserStatus}