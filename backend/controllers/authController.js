import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { asyncHandler } from "../middleware/asyncHandler.js";

const httpError = (status, message) =>
  Object.assign(new Error(message), { status });

const signToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });

const publicUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
});

const sendAuthResponse = (res, status, user) =>
  res.status(status).json({
    success: true,
    token: signToken(user),
    user: publicUser(user),
  });

// Tells the Login page whether the first admin still needs to be created
export const getSetupStatus = asyncHandler(async (req, res) => {
  const userCount = await User.countDocuments();
  res.json({ success: true, setupRequired: userCount === 0 });
});

// Creates the very first admin. Allowed only while no users exist.
export const setupAdmin = asyncHandler(async (req, res) => {
  if ((await User.countDocuments()) > 0) {
    throw httpError(403, "Setup already completed. Please log in.");
  }

  const { name, email, password } = req.body;
  const user = await User.create({ name, email, password, role: "admin" });

  sendAuthResponse(res, 201, user);
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw httpError(400, "Email and password are required");
  }

  const user = await User.findOne({
    email: String(email).toLowerCase(),
  }).select("+password");

  const passwordIsCorrect =
    user && (await user.matchPassword(String(password)));

  if (!passwordIsCorrect) {
    throw httpError(401, "Invalid email or password");
  }

  sendAuthResponse(res, 200, user);
});

export const getMe = (req, res) => {
  res.json({ success: true, user: publicUser(req.user) });
};