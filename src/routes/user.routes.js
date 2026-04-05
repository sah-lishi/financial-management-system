import express from "express"
import { jwtVerify } from "../middlewares/auth.middleware.js"
import allowRole from "../middlewares/roleCheck.middleware.js"
import { getAllUsers, updateUserRole, updateUserStatus } from "../controllers/user.controller.js"

const router = express.Router()
router.use(jwtVerify)
router.use(allowRole("admin"))

router.route("/").get(getAllUsers)
router.route("/:user_id/status").patch(updateUserStatus)
router.route("/:user_id/role").patch(updateUserRole)

export default router