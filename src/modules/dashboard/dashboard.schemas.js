const { parseDateString, parseEnum } = require("../../utils/validators");

const trendGroups = ["monthly", "weekly"];

const validateDashboardQuery = (payload = {}) => {
  const errors = [];

  const startDate = payload.startDate ? parseDateString(payload.startDate) : null;
  const endDate = payload.endDate ? parseDateString(payload.endDate) : null;

  if (payload.startDate && !startDate) errors.push("startDate must be a valid date");
  if (payload.endDate && !endDate) errors.push("endDate must be a valid date");

  return {
    valid: errors.length === 0,
    errors,
    data: { startDate, endDate }
  };
};

const validateTrendQuery = (payload = {}) => {
  const base = validateDashboardQuery(payload);
  const errors = [...base.errors];

  const groupBy = parseEnum(payload.groupBy || "monthly", trendGroups);
  if (!groupBy) {
    errors.push(`groupBy must be one of: ${trendGroups.join(", ")}`);
  }

  return {
    valid: errors.length === 0,
    errors,
    data: {
      ...base.data,
      groupBy
    }
  };
};

module.exports = {
  validateDashboardQuery,
  validateTrendQuery
};
