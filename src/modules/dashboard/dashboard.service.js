const dashboardRepository = require("./dashboard.repository");

const getOverview = async (filters) => {
  const raw = await dashboardRepository.getOverview(filters);

  return {
    totalIncome: Number(raw.total_income),
    totalExpense: Number(raw.total_expense),
    netBalance: Number(raw.total_income) - Number(raw.total_expense),
    totalRecords: raw.total_records
  };
};

const getCategoryTotals = (filters) => dashboardRepository.getCategoryTotals(filters);

const getTrends = (filters) => dashboardRepository.getTrends(filters);

const getRecentActivity = (filters, limit) => dashboardRepository.getRecentActivity(filters, limit);

module.exports = {
  getOverview,
  getCategoryTotals,
  getTrends,
  getRecentActivity
};
