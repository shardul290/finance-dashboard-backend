const path = require("path");

const getEnv = (name, fallback) => process.env[name] || fallback;

const config = {
  nodeEnv: getEnv("NODE_ENV", "development"),
  port: Number(getEnv("PORT", 3000)),
  dbPath: path.resolve(process.cwd(), getEnv("DB_PATH", "./finance-dashboard.db"))
};

module.exports = { config };
