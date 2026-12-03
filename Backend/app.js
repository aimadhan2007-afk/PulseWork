import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  department: { type: String, required: true,enum: ["CSE", "IT", "AI&DS"] },
  year: { type: Number, required: true, min: 1, max: 4 },
  isActive: { type: Boolean, default: true },
  email: { type: String, required: true, unique: true },       g
});

const Student = mongoose.model("Student", studentSchema);

export default Student;

