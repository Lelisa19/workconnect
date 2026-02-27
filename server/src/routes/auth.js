import express from "express";
import bcrypt from "bcryptjs";
import User from "../models/User.js";

const router = express.Router();

router.post("/register", async (req, res) => {
  try {
    const { role, email, password, name, skills, company } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "User already registered" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      role,
      email,
      password: hashedPassword,
      name: role === "employer" ? company : name,
      skills: role === "skilled"
        ? skills.split(",").map((s) => s.trim())
        : [],
      availability: role === "skilled" ? "Open to work" : "Available",
      experience: role === "skilled" ? 0 : undefined,
      radius: role === "nonskilled" ? "Local" : undefined,
    });

    await newUser.save();

    res.status(201).json(newUser);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;