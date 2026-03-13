import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    role: {
      type: String,
      enum: ["skilled", "nonskilled", "employer", "admin"],
      required: true,
    },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: {
      type: String,
      required: function () {
        // password required only if user is not a Google user
        return !this.googleId;
      },
    },
    name: { type: String, required: true, trim: true },

    // Optional Google ID for OAuth users
    googleId: { type: String, unique: true, sparse: true },

    notifications: { type: Boolean, default: true },
    theme: { type: String, enum: ["light", "dark"], default: "light" },
    profilePic: { type: String, default: "" },

    skills: [String],
    title: String,
    experience: Number,
    availability: { type: String, enum: ["full-time", "part-time", "freelance"], default: "full-time" },

    radius: Number,
    phone: String,

    industry: String,
    location: String,
    desc: String,
    logo: String,
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Encrypt password before saving (only for email/password users)
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  if (!this.password) return next(); // skip hashing if password is undefined (Google user)
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Match password for login
userSchema.methods.matchPassword = async function (enteredPassword) {
  if (!this.password) return false; // Google user has no password
  return await bcrypt.compare(enteredPassword, this.password);
};

export default mongoose.model("User", userSchema);