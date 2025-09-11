import "dotenv/config"
import express from "express"
import cors from "cors"
import router from "./Routes/auth.js";
import Router from "./Routes/assignment.js";
import DB from "./config/db.js";
import UserRoutes from "./Routes/alluser.js";
import Submissionrouter from "./Routes/submission.js";

// const authRoutes = require("./Routes/auth.js");
// const assignmentRoutes = require("../Routes/assignments.js");

const app = express();

app.use(cors());
app.use(express.json());

//for signup and login
app.use("/api/auth", router);
//assignment routes
app.use("/api/assignments", Router);
//for getting all users only in admin
app.use("/api/students", UserRoutes)
//for submitting assignemnt
app.use("/submissions",Submissionrouter)

// mongoose
//   .connect(
//     process.env.MONGODB_URI || "mongodb://localhost:27017/student-admin-system"
//   )
//   .then(() => console.log("MongoDB connected"))
//   .catch((err) => console.error("MongoDB connection error:", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  DB()
});
