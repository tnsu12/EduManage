import mongoose from "mongoose";

const classSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    grade: { type: String, required: true, trim: true },
    section: { type: String, required: true, trim: true },
    academicYear: { type: String, required: true, trim: true },
    teacher: { type: mongoose.Schema.Types.ObjectId, ref: "Teacher" },
    capacity: { type: Number, default: 40, min: 1 },
  },
  { timestamps: true }
);

// No two classes may share the same grade + section + academic year
classSchema.index({ grade: 1, section: 1, academicYear: 1 }, { unique: true });

export default mongoose.model("Class", classSchema);