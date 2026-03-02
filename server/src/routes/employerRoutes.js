import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { restrictTo } from "../middleware/roleMiddleware.js";
import { createJob, getJobs } from "../controllers/employerController.js";

const router = express.Router();

router.post("/create-job", protect, restrictTo("employer"), createJob);
router.get("/jobs", protect, restrictTo("employer"), getJobs);

export default router;