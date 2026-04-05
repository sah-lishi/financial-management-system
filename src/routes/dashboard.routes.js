import express from "express"
import { jwtVerify } from "../middlewares/auth.middleware.js"
import { getCategoryWiseSummary, getMonthlyTrends, getRecentActivity, getSummary } from "../controllers/dashboard.controllers.js"
import allowRole from "../middlewares/roleCheck.middleware.js"

const router = express.Router()

router.use(jwtVerify)

router.route("/summary").get(allowRole("viewer", "analyst", "admin"), getSummary)
router.route("/category").get(allowRole("viewer", "analyst", "admin"), getCategoryWiseSummary)
router.route("/recentActivity").get(allowRole("analyst", "admin"), getRecentActivity)
router.route("/monthlyTrends").get(allowRole("analyst", "admin"), getMonthlyTrends)

export default router