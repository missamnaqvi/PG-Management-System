import express from "express";

import {
  getAllResidents,
  getResidentDetails,
} from "../controllers/residentDetail.js";
import {
  generateMonthlyFees,
  getFeeStatusByMonth,
  updateFeeStatus,
} from "../controllers/feesController.js";
import { residentRegistrations } from "../controllers/residentRegistration.js";

const router = express.Router();

router.get("/resident/:id", getResidentDetails);
router.post("/residentregistration", residentRegistrations);
router.get("/all", getAllResidents);

// router.get("/generateMonthlyFees", generateMonthlyFees);
router.get("/fees", getFeeStatusByMonth);
router.put("/fees/:feeId", updateFeeStatus);

export default router;
