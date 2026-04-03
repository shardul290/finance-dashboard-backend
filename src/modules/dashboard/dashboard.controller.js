const { asyncHandler } = require("../../utils/asyncHandler");
const dashboardService = require("./dashboard.service");

const getOverview = asyncHandler(async (req, res) => {
  const overview = await dashboardService.getOverview(req.query);
  res.json({ overview });
});

const getCategoryTotals = asyncHandler(async (req, res) => {
  const categories = await dashboardService.getCategoryTotals(req.query);
  res.json({ categories });
});

const getTrends = asyncHandler(async (req, res) => {
  const trends = await dashboardService.getTrends(req.query);
  res.json({ trends, groupBy: req.query.groupBy });
});

const getRecentActivity = asyncHandler(async (req, res) => {
  const recentActivity = await dashboardService.getRecentActivity(req.query, 10);
  res.json({ recentActivity });
});

module.exports = {
  getOverview,
  getCategoryTotals,
  getTrends,
  getRecentActivity
};
