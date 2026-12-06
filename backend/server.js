import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import { notFoundHandler, errorHandler } from "./middleware/errorHandler.js";
import { protect } from "./middleware/authMiddleware.js";

import authRoutes from "./routes/authRoutes.js";
import studentRoutes from "./routes/studentRoutes.js";
import teacherRoutes from "./routes/teacherRoutes.js";
import classRoutes from "./routes/classRoutes.js";
import attendanceRoutes from "./routes/attendanceRoutes.js";
import resultRoutes from "./routes/resultRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ success: true, message: "Welcome to EduManage API" });
});

app.get("/api/health", (req, res) => {
  res.json({ success: true, status: "OK", application: "EduManage" });
});

app.use("/api/auth", authRoutes);
app.use("/api/students", protect, studentRoutes);
app.use("/api/teachers", protect, teacherRoutes);
app.use("/api/classes", protect, classRoutes);
app.use("/api/attendance", protect, attendanceRoutes);
app.use("/api/results", protect, resultRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

const startServer = async () => {
  await connectDB();

  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`EduManage server running on port ${PORT}`);
  });
};

startServer();