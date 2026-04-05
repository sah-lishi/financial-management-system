import ApiError from "../utils/ApiError.js"

const userStatus = () => {
    console.log("1");
    
    return (req, res, next) => {
        console.log("2");
        if(!req.user.isActive)
            throw new ApiError(403, "User is inactive")
        console.log("3");
        next()
    }
}

export default userStatus