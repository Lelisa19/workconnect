import express from "express";
import User from "../models/User.js";
import Job from "../models/job.js";
import WorkerRequest from "../models/WorkerRequest.js";

const router = express.Router();

// ---------------- Profile ----------------

// GET employer profile
router.get("/profile/:email", async (req, res) => {
  try {
    const user = await User.findOne({ email: req.params.email, role: "employer" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update profile
router.put("/profile/:email", async (req, res) => {
  try {
    const updated = await User.findOneAndUpdate(
      { email: req.params.email, role: "employer" },
      req.body,
      { new: true, upsert: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ---------------- Jobs ----------------

// GET jobs
router.get("/jobs/:email", async (req, res) => {
  try {
    const jobs = await Job.find({ employerEmail: req.params.email });
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST new job
router.post("/jobs/:email", async (req, res) => {
  try {
    const job = new Job({ ...req.body, employerEmail: req.params.email });
    await job.save();
    res.json(job);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update job
router.put("/jobs/:jobId", async (req, res) => {
  try {
    const updated = await Job.findByIdAndUpdate(req.params.jobId, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE job
router.delete("/jobs/:jobId", async (req, res) => {
  try {
    await Job.findByIdAndDelete(req.params.jobId);
    res.json({ message: "Job deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ---------------- Worker Requests ----------------

// GET requests
router.get("/requests/:email", async (req, res) => {
  try {
    const requests = await WorkerRequest.find({ employerEmail: req.params.email, status: "pending" });
    res.json(requests);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST accept request
router.post("/requests/accept", async (req, res) => {
  const { employerEmail, workerEmail } = req.body;
  try {
    const updated = await WorkerRequest.findOneAndUpdate(
      { employerEmail, workerEmail },
      { status: "accepted" },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST reject request
router.post("/requests/reject", async (req, res) => {
  const { employerEmail, workerEmail } = req.body;
  try {
    const updated = await WorkerRequest.findOneAndUpdate(
      { employerEmail, workerEmail },
      { status: "rejected" },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;