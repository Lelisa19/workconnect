// server/src/routes/auth.js
import express from "express";
import { registerUser, loginUser, googleLogin } from "../controllers/authController.js";

const router = express.Router();

// Register
router.post("/register", registerUser);

// Email login
router.post("/login", loginUser);

// Google login
router.post("/google-login", googleLogin);

export default router;