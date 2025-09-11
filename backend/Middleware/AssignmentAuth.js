import jwt from "jsonwebtoken";
import UserModel from "../Models/User.js";
import "dotenv/config";

export const verifyToken = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ error: "No token provided" });

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_TOKEN);
    const user = await UserModel.findById(decoded.userId);

    if (!user) {
      return res.status(401).json({ error: "User not found" });
    }

    req.user = {
      userId: user._id,
      name: user.name,
      role: user.role,
      standard: user.standard,
    };

    next();
  } catch (error) {
    res.status(401).json({ error: "Invalid token" });
  }
};
