const { HttpError } = require("../utils/httpError");

const errorHandler = (err, _req, res, _next) => {
  const status = err instanceof HttpError ? err.statusCode : 500;

  const payload = {
    error: {
      message: err.message || "Internal server error"
    }
  };

  if (err instanceof HttpError && err.details) {
    payload.error.details = err.details;
  }

  if (status === 500) {
    payload.error.message = "Internal server error";
  }

  return res.status(status).json(payload);
};

module.exports = { errorHandler };
