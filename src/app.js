const express = require("express");
const { authenticate } = require("./middleware/authenticate");
const { errorHandler } = require("./middleware/errorHandler");
const { notFoundHandler } = require("./middleware/notFoundHandler");
const { userRouter } = require("./modules/users/user.routes");
const { recordRouter } = require("./modules/records/record.routes");
const { dashboardRouter } = require("./modules/dashboard/dashboard.routes");

const app = express();

app.use(express.json());

app.get("/", (_req, res) => {
  res.json({
    name: "Finance Dashboard API",
    status: "running",
    docsHint: "Use /health for health check. Protected routes require Authorization: Bearer <api_key>."
  });
});

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

// Everything below this line requires a valid API key.
app.use(authenticate);

app.use("/users", userRouter);
app.use("/records", recordRouter);
app.use("/dashboard", dashboardRouter);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = { app };
