import express from "express";
import {
  getSetupStatus,
  setupAdmin,
  login,
  getMe,
} from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/status", getSetupStatus);
router.post("/setup", setupAdmin);
router.post("/login", login);
router.get("/me", protect, getMe);

export default router;