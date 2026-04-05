import express from "express"
import { login, logout, refreshAccessToken, updatePassword, userRegistration } from "../controllers/auth.controllers.js"
import { jwtVerify } from "../middlewares/auth.middleware.js"
import userStatus from "../middlewares/statusCheck.middleware.js"

const router = express.Router()

router.route("/register").post(userRegistration)
router.route("/login").post(login)
router.route("/logout").post(logout)
router.route("/refresh-accesstoken").post(userStatus, refreshAccessToken)
router.route("/update-password").patch(jwtVerify, updatePassword)

export default router