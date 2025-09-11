import express from "express";
import SubmissionModel from "../Models/Submission.js";
import AssignmentModel from "../Models/Assignment.js";
import { verifyToken } from "../Middleware/AssignmentAuth.js";

const Submissionrouter = express.Router();

// Submit an assignment
Submissionrouter.post(
  "/submit/:assignmentId",
  verifyToken,
  async (req, res) => {
    try {
      const { assignmentId } = req.params;
      const { description, fileUrl } = req.body;
      const { userId, name, role, standard } = req.user;

      if (role !== "student") {
        return res
          .status(403)
          .json({ error: "Only students can submit assignments" });
      }

      const assignment = await AssignmentModel.findById(assignmentId);
      if (!assignment) {
        return res.status(404).json({ error: "Assignment not found" });
      }

      const submission = new SubmissionModel({
        assignment: assignmentId,
        student: {
          id: userId,
          name,
          standard,
        },
        description,
        fileUrl,
      });

      await submission.save();

      res
        .status(201)
        .json({ message: "Assignment submitted successfully", submission });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);

// Get all submissions (admin only)
Submissionrouter.get("/", verifyToken, async (req, res) => {
  try {
    const { role } = req.user;
    if (role !== "admin") {
      return res
        .status(403)
        .json({ error: "Only admin can view all submissions" });
    }

    const submissions = await SubmissionModel.find()
      .populate("assignment", "title")
      .sort({ submittedAt: -1 });

    res.json(submissions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default Submissionrouter;
