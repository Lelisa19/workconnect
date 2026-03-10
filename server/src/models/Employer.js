// models/Employer.js
import mongoose from "mongoose";

const EmployerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  company: { type: String },
  phone: { type: String },
  jobs: [{ type: mongoose.Schema.Types.ObjectId, ref: "Job" }],
  workerRequests: [{ type: mongoose.Schema.Types.ObjectId, ref: "Request" }],
  // add any other fields you need
});

const Employer = mongoose.model("Employer", EmployerSchema);
export default Employer;