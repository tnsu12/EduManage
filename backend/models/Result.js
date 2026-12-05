import mongoose from "mongoose";

const resultSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
    class: { type: mongoose.Schema.Types.ObjectId, ref: "Class", required: true },
    subject: { type: String, required: true, trim: true },
    examType: { type: String, required: true, trim: true },
    marksObtained: { type: Number, required: true, min: 0 },
    totalMarks: { type: Number, required: true, min: 1 },
    term: { type: String, trim: true },
    academicYear: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

// Rule that involves two fields: marks cannot be higher than the total
resultSchema.pre("validate", function () {
  if (this.marksObtained > this.totalMarks) {
    this.invalidate("marksObtained", "Marks obtained cannot exceed total marks");
  }
});

export default mongoose.model("Result", resultSchema);