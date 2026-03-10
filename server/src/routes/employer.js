import express from "express";
import User from "../models/user.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// GET employer profile by email
router.get("/profile/:email", protect, async (req, res) => {
  try {
    const { email } = req.params;
    const user = await User.findOne({ email }).select("-password");
    if (!user) return res.status(404).json({ message: "Employer not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// UPDATE employer profile by email
router.put("/profile/:email", protect, async (req, res) => {
  try {
    const { email } = req.params;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "Employer not found" });

    const { name, phone, skills, company, industry, location, desc, website, founded, size } = req.body;
    if (name) user.name = name;
    if (phone) user.phone = phone;
    if (skills) user.skills = skills;
    if (company) user.company = company;
    if (industry) user.industry = industry;
    if (location) user.location = location;
    if (desc) user.desc = desc;
    if (website) user.website = website;
    if (founded) user.founded = founded;
    if (size) user.size = size;

    await user.save();
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Placeholder routes for employer-specific actions
// Add routes here as needed, e.g., for managing jobs or requests

export default router;