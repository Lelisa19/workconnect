import express from "express";
import Job from "../models/job.js";
import Employer from "../models/Employer.js";
import User from "../models/user.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// GET all jobs (optionally filter by employer email)
router.get("/", async (req, res) => {
  try {
    const filter = {};
    if (req.query.employerEmail) {
      const email = req.query.employerEmail;
      const employer = await Employer.findOne({ email });
      if (employer) filter.employer = employer._id;
      else filter.employer = null; // no results
    }

    const jobs = await Job.find(filter).populate("employer", "name email");
    res.json(jobs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Create a new job (employer only)
router.post("/", protect, async (req, res) => {
  try {
    const { title, description, category, location, salary } = req.body;

    // optional: enforce that only employers can create jobs
    if (req.user.role !== "employer") {
      return res.status(403).json({ message: "Only employers can post jobs" });
    }

    const job = await Job.create({
      title,
      description,
      category,
      location,
      salary,
      employer: req.user._id,
    });

    res.status(201).json(job);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET a single job by ID
router.get("/:id", async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate("employer", "name email");
    if (!job) return res.status(404).json({ message: "Job not found" });
    res.json(job);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET accepted jobs for a worker (based on approved requests)
router.get("/accepted", protect, async (req, res) => {
  try {
    const workerEmail = req.query.workerEmail;
    if (!workerEmail) return res.status(400).json({ message: "Missing workerEmail" });

    const worker = await User.findOne({ email: workerEmail });
    if (!worker) return res.status(404).json({ message: "Worker not found" });

    const Request = (await import("../models/Request.js")).default;
    const reqs = await Request.find({ receiver: worker._id, status: "approved" }).populate("job");
    const jobs = reqs.map((r) => r.job).filter(Boolean);
    res.json(jobs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;