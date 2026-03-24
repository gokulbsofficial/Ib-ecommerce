import { ErrorResponse } from "../classes/index.js";

const errorHandler = (err, req, res) => {
  const error = { ...err };

  error.message = err.message;
  error.statusCode = err.statusCode;

  return res.status(500).json({
    success: true,
    message: error.message || "Internal Server Error",
  });
};

export default errorHandler;
