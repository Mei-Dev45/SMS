import express from "express";
import { adminOnly, authMiddleware } from "../Middleware/auth.js";
import UserModel from "../Models/User.js";

const UserRoutes = express.Router();



UserRoutes.get("/",  authMiddleware,adminOnly, async (req,res) => {
    try {
        const students = await UserModel.find({ role: "student" })
        
        const grouped = students.reduce((acc, student) => {
            if (!acc[student.standard]) {
                acc[student.standard]=[]
            }
            acc[student.standard].push(student)
            return acc;
        }, {})
        res.json(grouped)
    } catch (error) {
        res.json({msg:"students not exist"})
    }
})

export default UserRoutes;