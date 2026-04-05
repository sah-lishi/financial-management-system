import express from "express"
import { jwtVerify } from "../middlewares/auth.middleware.js"
import { createRecord, deleteRecord, getAllRecords, getRecordById, updateRecord } from "../controllers/record.controllers.js"
import allowRole from "../middlewares/roleCheck.middleware.js"

const router = express.Router()
router.use(jwtVerify)

router.route("/")
    .get(allowRole("analyst", "admin"), getAllRecords)
    .post(allowRole("analyst", "admin"), createRecord)

router.route("/:record_id")
    .delete(allowRole("analyst", "admin"), deleteRecord)
    .patch(allowRole("analyst", "admin"), updateRecord)
    .get(allowRole("analyst", "admin"), getRecordById)

export default router