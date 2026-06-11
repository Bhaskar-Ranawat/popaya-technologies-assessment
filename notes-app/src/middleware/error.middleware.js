const errorHandler = (err, req, res, next) => {
  console.error("Error:", err);

  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal server error";

  if (err.isJoi) {
    return res.status(err.statusCode || 400).json({
      success: false,
      message: "Validation error",
      errors: err.details?.map((detail) => ({
        field: detail.path.join("."),
        message: detail.message,
      })),
    });
  }

  // Mongoose validation error handling.
  if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((val) => val.message)
      .join(", ");
  }
  // Mongoose throws CastError when the mongo _id is invalid
  if (err.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: "Invalid note id",
    });
  }

  // Duplicate key error. Though i do not have any unique key in my schema
  if (err.code === 11000) {
    statusCode = 400;
    message = "Duplicate field value entered";
  }

  return res.status(statusCode).json({
    success: false,
    message,
  });
};

module.exports = errorHandler;
