// models/Assignment.js
import mongoose from "mongoose";


const assignmentSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    standard: { type: String, required: true },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    dueDate: { type: Date },
  },
  { timestamps: true }
);

const AssignmentModel = mongoose.model("Assignment", assignmentSchema);
export default AssignmentModel
