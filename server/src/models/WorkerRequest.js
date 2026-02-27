import mongoose from "mongoose";

const requestSchema = new mongoose.Schema({
  employerEmail: String,
  workerEmail: String,
  employerProfile: Object, // store name, phone, industry, etc.
  status: { type: String, enum: ["pending", "accepted", "rejected"], default: "pending" },
}, { timestamps: true });

export default mongoose.model("WorkerRequest", requestSchema);