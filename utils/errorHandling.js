export const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};


export const errorHandler = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }
  const statusCode = err.statusCode || 500;

  console.error(
    `[ERROR] ${req.method} ${req.originalUrl} - ${statusCode} - ${err.message}`
  );

  if (process.env.NODE_ENV == "dev") {
    console.error(err.stack);
  }
  if (process.env.NODE_ENV === "production") {
    // Hide stack traces and internal details from the public
    res.status(statusCode).json({
      success: false,
      message: statusCode === 500 ? "Internal Server Error" : err.message,
    });
  } else {
    // In development, be helpful to the developer
    res.status(statusCode).json({
      success: false,
      message: err.message,
      stack: err.stack,
    });
  }
};