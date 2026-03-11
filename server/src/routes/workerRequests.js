// routes/requests.js
import express from "express";
import Request from "../models/Request.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// ------------------ Send Request ------------------
router.post("/:receiverId", protect, async (req, res) => {
  try {
    const { receiverId } = req.params;
    const { jobId, type } = req.body; // type = "employer-to-worker" or "worker-to-employer"
    const senderId = req.user._id;

    console.log("Creating request:", { senderId, receiverId, jobId, type });

    if (!["employer-to-worker", "worker-to-employer"].includes(type))
      return res.status(400).json({ message: "Invalid request type" });

    // Prevent duplicates
    const existing = await Request.findOne({ sender: senderId, receiver: receiverId, job: jobId, type });
    if (existing) return res.status(400).json({ message: "Request already sent" });

    const request = await Request.create({
      sender: senderId,
      receiver: receiverId,
      job: jobId || null,
      type,
      status: "pending",
    });

    console.log("Request created:", request);

    res.status(201).json(request);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// ------------------ View Requests by Role ------------------
router.get("/", protect, async (req, res) => {
  try {
    const userId = req.user._id;
    const requests = await Request.find({ $or: [{ sender: userId }, { receiver: userId }] })
      .populate("sender receiver job");
    res.json(requests);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ------------------ Update Request Status ------------------
router.put("/:requestId", protect, async (req, res) => {
  try {
    const { requestId } = req.params;
    const { status } = req.body;
    const request = await Request.findById(requestId);
    if (!request) return res.status(404).json({ message: "Request not found" });

    if (request.receiver.toString() !== req.user._id.toString())
      return res.status(403).json({ message: "Not authorized" });

    if (!["pending", "approved", "rejected"].includes(status))
      return res.status(400).json({ message: "Invalid status" });

    request.status = status;
    await request.save();
    res.json({ message: `Request ${status}`, request });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ------------------ Accept Request ------------------
router.put("/:requestId/accept", protect, async (req, res) => {
  try {
    const { requestId } = req.params;
    const request = await Request.findById(requestId);
    if (!request) return res.status(404).json({ message: "Request not found" });

    if (request.receiver.toString() !== req.user._id.toString())
      return res.status(403).json({ message: "Not authorized" });

    request.status = "approved";
    await request.save();
    res.json({ message: "Request accepted", request });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ------------------ Reject Request ------------------
router.put("/:requestId/reject", protect, async (req, res) => {
  try {
    const { requestId } = req.params;
    const request = await Request.findById(requestId);
    if (!request) return res.status(404).json({ message: "Request not found" });

    if (request.receiver.toString() !== req.user._id.toString())
      return res.status(403).json({ message: "Not authorized" });

    request.status = "rejected";
    await request.save();
    res.json({ message: "Request rejected", request });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;