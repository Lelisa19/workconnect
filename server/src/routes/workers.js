// src/routes/workers.js
import express from "express";
import User from "../models/user.js";

const router = express.Router();

// GET all workers from User collection
router.get("/", async (req, res) => {
  try {
    const workers = await User.find({
      role: { $in: ["skilled", "nonskilled"] }
    });
    res.json(workers);
  } catch (err) {
    console.error("Error fetching workers:", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;