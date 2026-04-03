const express = require("express");
const { PERMISSIONS } = require("../../config/permissions");
const { authorize } = require("../../middleware/authorize");
const { validate } = require("../../middleware/validate");
const controller = require("./dashboard.controller");
const { validateDashboardQuery, validateTrendQuery } = require("./dashboard.schemas");

const router = express.Router();

router.get(
  "/overview",
  authorize(PERMISSIONS.dashboard.read),
  validate(validateDashboardQuery, "query"),
  controller.getOverview
);
router.get(
  "/categories",
  authorize(PERMISSIONS.dashboard.read),
  validate(validateDashboardQuery, "query"),
  controller.getCategoryTotals
);
router.get(
  "/trends",
  authorize(PERMISSIONS.dashboard.read),
  validate(validateTrendQuery, "query"),
  controller.getTrends
);
router.get(
  "/recent-activity",
  authorize(PERMISSIONS.dashboard.read),
  validate(validateDashboardQuery, "query"),
  controller.getRecentActivity
);

module.exports = { dashboardRouter: router };
