import express from "express";
import mongoose from "mongoose";
import Student from "../models/Student.js";

const router = express.Router();
const allowedFields = ["name", "email", "rollNumber", "branch"];

function validatePayload(body, partial = false) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return "Request body must be a JSON object.";
  }
  const keys = Object.keys(body);
  if (keys.some(key => !allowedFields.includes(key))) return "Request contains unsupported fields.";
  if (!partial && ["name", "email", "rollNumber"].some(key => !String(body[key] ?? "").trim())) {
    return "Name, email, and roll number are required.";
  }
  if (body.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) return "Please enter a valid email address.";
  return null;
}

router.get("/", async (req, res, next) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json({ success: true, data: students });
  } catch (error) { next(error); }
});

router.get("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: "Invalid student ID." });
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ success: false, message: "Student not found." });
    res.json({ success: true, data: student });
  } catch (error) { next(error); }
});

router.post("/", async (req, res, next) => {
  try {
    const issue = validatePayload(req.body);
    if (issue) return res.status(400).json({ success: false, message: issue });
    const student = await Student.create(req.body);
    res.status(201).json({ success: true, data: student });
  } catch (error) { next(error); }
});

router.put("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: "Invalid student ID." });
    const issue = validatePayload(req.body, true);
    if (issue) return res.status(400).json({ success: false, message: issue });
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!student) return res.status(404).json({ success: false, message: "Student not found." });
    res.json({ success: true, data: student });
  } catch (error) { next(error); }
});

router.delete("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: "Invalid student ID." });
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ success: false, message: "Student not found." });
    res.json({ success: true, message: "Student deleted successfully." });
  } catch (error) { next(error); }
});

export default router;
