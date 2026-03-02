import express from "express";
import User from "../models/user.js";
import WorkerRequest from "../models/WorkerRequest.js";

const router = express.Router();

// GET all workers
router.get("/", async (req, res) => {
  try {
    const workers = await User.find({ role: { $in: ["skilled", "nonskilled"] } });
    res.json(workers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST send request to worker
router.post("/requests", async (req, res) => {
  const { employerEmail, workerEmail, employerProfile } = req.body;
  try {
    const existing = await WorkerRequest.findOne({ employerEmail, workerEmail, status: "pending" });
    if (existing) return res.status(400).json({ message: "Request already exists" });

    const request = new WorkerRequest({ employerEmail, workerEmail, employerProfile });
    await request.save();
    res.json(request);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;