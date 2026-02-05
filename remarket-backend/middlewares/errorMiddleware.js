const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
    data: null,
    error: {
      code: err.code || "SERVER_ERROR",
      details: err.details || "Something went wrong. Please try again later!",
    },
    meta: {
      endpoint: req.originalUrl,
      timestamp: new Date().toISOString(),
    },
  });
};

export default errorHandler;
