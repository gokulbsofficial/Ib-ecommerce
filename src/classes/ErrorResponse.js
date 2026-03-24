class ErrorResponse extends Error {
  statusCode;
  code;

  constructor(message, statusCode, code) {
    super(message);
    statusCode = statusCode;
    code = code;
  }
}

export default ErrorResponse;
