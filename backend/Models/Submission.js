import mongoose from "mongoose";

const submissionSchema = new mongoose.Schema({
  assignment: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Assignment",
    required: true,
  },
  student: {
    id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true },
    standard: { type: String, required: true },
  },
  description: { type: String },
  fileUrl: { type: String }, // optional for later use
  submittedAt: { type: Date, default: Date.now },
});

const SubmissionModel = mongoose.model("Submission", submissionSchema);
export default SubmissionModel;
