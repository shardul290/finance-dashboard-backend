const { getDb } = require("../db/connection");
const { HttpError } = require("../utils/httpError");

const authenticate = async (req, _res, next) => {
  const header = req.headers.authorization || "";

  if (!header.startsWith("Bearer ")) {
    return next(new HttpError(401, "Missing or invalid Authorization header"));
  }

  const apiKey = header.slice(7).trim();
  if (!apiKey) {
    return next(new HttpError(401, "API key is required"));
  }

  const db = await getDb();
  const user = await db.get(
    `SELECT id, name, email, role, status, created_at, updated_at
     FROM users
     WHERE api_key = ?`,
    [apiKey]
  );

  if (!user) {
    return next(new HttpError(401, "Invalid API key"));
  }

  if (user.status !== "active") {
    return next(new HttpError(403, "User is inactive"));
  }

  req.user = user;
  return next();
};

module.exports = { authenticate };
