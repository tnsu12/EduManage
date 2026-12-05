import mongoose from "mongoose";

const teacherSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, trim: true },
    subject: { type: String, required: true, trim: true },
    qualification: { type: String, trim: true },
  },
  { timestamps: true }
);

export default mongoose.model("Teacher", teacherSchema);