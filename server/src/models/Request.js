// models/Request.js
import mongoose from "mongoose";

const requestSchema = new mongoose.Schema({
  employerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  workerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  type: {
    type: String, // "worker_to_employer" OR "employer_to_worker"
  },
  status: {
    type: String,
    default: "pending", // accepted, rejected
  }
}, { timestamps: true });

export default mongoose.model("Request", requestSchema);