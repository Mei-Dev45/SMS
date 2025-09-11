import express from "express";
import AssignmentModel from "../Models/Assignment.js";
import UserModel from "../Models/User.js";
import { adminOnly,authMiddleware } from "../Middleware/auth.js";

const Router = express.Router();

// Create assignment for admin only
Router.post("/", authMiddleware, adminOnly, async (req, res) => {
  try {
    const { title, description, standard, dueDate } = req.body;

    const assignment = new AssignmentModel({
      title,
      description,
      standard,
      dueDate,
      createdBy: req.userId,
    });

    await assignment.save();
    res.status(201).json(assignment);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get assignments (Students see only their standard, Admins see all)
Router.get("/", authMiddleware, async (req, res) => {
  try {
    let query = {};

    if (req.userRole === "student") {
      // Get the student's standard
      const student = await UserModel.findById(req.userId);
      query.standard = student.standard;
    }

    const assignments = await AssignmentModel.find(query)
      .populate("createdBy", "name email")
      .sort("-createdAt");

    res.json(assignments);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

//delete assignment admin only
Router.delete("/:id", authMiddleware, adminOnly, async (req, res) => {
  try {
    const assignmentID = req.params.id
    const response = await AssignmentModel.findById(assignmentID)

    if (!response) {
      return res.status(404).json({msg :"Assignment not found"})
    }
    await AssignmentModel.findByIdAndDelete(assignmentID)
    res.json({msg :"Assignment deleted successfully"})
  } catch (error) {
    res.status(500).json({msg :"error when delete the assignment"})
  }
})




export default Router
