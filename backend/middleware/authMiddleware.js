import jwt from "jsonwebtoken";
import User from "../models/User.js";

const unauthorized = (res, message) =>
  res.status(401).json({ success: false, message });

export const protect = async (req, res, next) => {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token) {
    return unauthorized(res, "Not authorized: please log in");
  }

  try {
    const { id } = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(id);

    if (!user) {
      return unauthorized(res, "Not authorized: user no longer exists");
    }

    req.user = user;
    next();
  } catch {
    unauthorized(res, "Not authorized: invalid or expired token");
  }
};