import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 80 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    rollNumber: { type: String, required: true, unique: true, trim: true, uppercase: true },
    branch: { type: String, enum: ["CSE", "IT", "ECE", "ME", "Other"], default: "CSE" },
  },
  { timestamps: true }
);

export default mongoose.model("Student", studentSchema);