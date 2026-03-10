import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    employer: { type: mongoose.Schema.Types.ObjectId, ref: "Employer" },
    category: { type: String, enum: ["skilled", "nonskilled"] },
    location: String,
    salary: Number,
  },
  { timestamps: true }
);

export default mongoose.model("Job", jobSchema);