const { HttpError } = require("../utils/httpError");

const validate = (schema, source = "body") => (req, _res, next) => {
  const payload = req[source];
  const result = schema(payload);

  if (!result.valid) {
    return next(new HttpError(400, "Validation failed", result.errors));
  }

  req[source] = result.data;
  return next();
};

module.exports = { validate };
