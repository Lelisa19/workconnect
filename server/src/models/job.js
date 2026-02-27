import mongoose from "mongoose";

const jobSchema = new mongoose.Schema({
  employerEmail: String,
  title: String,
  description: String,
  category: { type: String, enum: ["skilled", "nonskilled"] },
  location: String,
  salary: String,
}, { timestamps: true });

export default mongoose.model("Job", jobSchema);