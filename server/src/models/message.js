// server/src/models/message.js
import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
  chatId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: "Chat" },
  sender: { type: mongoose.Schema.Types.ObjectId, required: true, ref: "User" },
  content: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

// ✅ Default export
export default mongoose.model("Message", messageSchema);