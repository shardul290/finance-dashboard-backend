const { getDb } = require("../../db/connection");

const buildRangeFilter = (filters = {}) => {
  const clauses = ["is_deleted = 0"];
  const params = [];

  if (filters.startDate) {
    clauses.push("transaction_date >= ?");
    params.push(filters.startDate);
  }

  if (filters.endDate) {
    clauses.push("transaction_date <= ?");
    params.push(filters.endDate);
  }

  return {
    whereSql: clauses.join(" AND "),
    params
  };
};

const getOverview = async (filters) => {
  const db = await getDb();
  const { whereSql, params } = buildRangeFilter(filters);

  return db.get(
    `SELECT
       COALESCE(SUM(CASE WHEN type = 'income' THEN amount END), 0) AS total_income,
       COALESCE(SUM(CASE WHEN type = 'expense' THEN amount END), 0) AS total_expense,
       COUNT(*) AS total_records
     FROM financial_records
     WHERE ${whereSql}`,
    params
  );
};

const getCategoryTotals = async (filters) => {
  const db = await getDb();
  const { whereSql, params } = buildRangeFilter(filters);

  return db.all(
    `SELECT
       category,
       COALESCE(SUM(CASE WHEN type = 'income' THEN amount END), 0) AS income,
       COALESCE(SUM(CASE WHEN type = 'expense' THEN amount END), 0) AS expense,
       COALESCE(SUM(CASE WHEN type = 'income' THEN amount ELSE -amount END), 0) AS net
     FROM financial_records
     WHERE ${whereSql}
     GROUP BY category
     ORDER BY ABS(net) DESC, category ASC`,
    params
  );
};

const getTrends = async (filters) => {
  const db = await getDb();
  const { whereSql, params } = buildRangeFilter(filters);

  const periodExpr =
    filters.groupBy === "weekly"
      ? "strftime('%Y-W%W', transaction_date)"
      : "strftime('%Y-%m', transaction_date)";

  return db.all(
    `SELECT
       ${periodExpr} AS period,
       COALESCE(SUM(CASE WHEN type = 'income' THEN amount END), 0) AS income,
       COALESCE(SUM(CASE WHEN type = 'expense' THEN amount END), 0) AS expense,
       COALESCE(SUM(CASE WHEN type = 'income' THEN amount ELSE -amount END), 0) AS net
     FROM financial_records
     WHERE ${whereSql}
     GROUP BY period
     ORDER BY period ASC`,
    params
  );
};

const getRecentActivity = async (filters, limit = 8) => {
  const db = await getDb();
  const { whereSql, params } = buildRangeFilter(filters);

  return db.all(
    `SELECT id, amount, type, category, transaction_date, notes, created_by, created_at
     FROM financial_records
     WHERE ${whereSql}
     ORDER BY transaction_date DESC, created_at DESC
     LIMIT ?`,
    [...params, limit]
  );
};

module.exports = {
  getOverview,
  getCategoryTotals,
  getTrends,
  getRecentActivity
};
