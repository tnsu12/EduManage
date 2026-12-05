export const notFoundHandler = (req, res) => {
  res.status(404).json({ success: false, message: "API endpoint not found" });
};

export const errorHandler = (error, req, res, next) => {
  let status = error.status || 500;
  let message = error.message || "Internal server error";

  if (error.name === "ValidationError") {
    status = 400;
    message = Object.values(error.errors).map((e) => e.message).join(", ");
  } else if (error.name === "CastError") {
    status = 400;
    message = `Invalid value for ${error.path}`;
  } else if (error.code === 11000) {
    status = 409;
    message = `Duplicate value for: ${Object.keys(error.keyPattern).join(", ")}`;
  }

  if (status === 500) console.error(error);

  res.status(status).json({ success: false, message });
};