import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  role: {
    type: String,
    enum: ["skilled", "nonskilled", "employer"],
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },

  // Common
  name: String,

  // Skilled
  skills: [String],
  title: String,
  experience: Number,
  availability: String,

  // Non-skilled
  radius: String,
  phone: String,

  // Employer
  industry: String,
  location: String,
  desc: String,
  logo: String,
}, { timestamps: true });

export default mongoose.model("User", userSchema);