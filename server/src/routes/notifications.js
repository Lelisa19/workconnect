// server/src/routes/notifications.js
import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { getNotifications, createNotification, markAsRead } from "../controllers/notificationController.js";

const router = express.Router();

// GET all notifications for current user
router.get("/", protect, getNotifications);

// POST a new notification (optional)
router.post("/", protect, createNotification);

// PUT mark notification as read
router.put("/:id/read", protect, markAsRead);

// ✅ Default export
export default router;