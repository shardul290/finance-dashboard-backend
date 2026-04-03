const { getDb } = require("../../db/connection");

const buildRecordFilters = (filters = {}) => {
  const where = ["is_deleted = 0"];
  const params = [];

  if (filters.type) {
    where.push("type = ?");
    params.push(filters.type);
  }

  if (filters.category) {
    where.push("category = ?");
    params.push(filters.category);
  }

  if (filters.startDate) {
    where.push("transaction_date >= ?");
    params.push(filters.startDate);
  }

  if (filters.endDate) {
    where.push("transaction_date <= ?");
    params.push(filters.endDate);
  }

  if (filters.minAmount !== null && filters.minAmount !== undefined) {
    where.push("amount >= ?");
    params.push(filters.minAmount);
  }

  if (filters.maxAmount !== null && filters.maxAmount !== undefined) {
    where.push("amount <= ?");
    params.push(filters.maxAmount);
  }

  return { whereSql: where.join(" AND "), params };
};

const getRecordById = async (id) => {
  const db = await getDb();
  return db.get(
    `SELECT id, amount, type, category, transaction_date, notes, created_by, created_at, updated_at
     FROM financial_records
     WHERE id = ? AND is_deleted = 0`,
    [id]
  );
};

const createRecord = async (record) => {
  const db = await getDb();
  await db.run(
    `INSERT INTO financial_records (
      id, amount, type, category, transaction_date, notes, created_by, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      record.id,
      record.amount,
      record.type,
      record.category,
      record.transactionDate,
      record.notes,
      record.createdBy,
      record.createdAt,
      record.updatedAt
    ]
  );

  return getRecordById(record.id);
};

const listRecords = async (filters) => {
  const db = await getDb();
  const { whereSql, params } = buildRecordFilters(filters);

  const totalRow = await db.get(
    `SELECT COUNT(*) as count
     FROM financial_records
     WHERE ${whereSql}`,
    params
  );

  const offset = (filters.page - 1) * filters.pageSize;
  const rows = await db.all(
    `SELECT id, amount, type, category, transaction_date, notes, created_by, created_at, updated_at
     FROM financial_records
     WHERE ${whereSql}
     ORDER BY ${filters.sortBy} ${filters.sortOrder.toUpperCase()}
     LIMIT ? OFFSET ?`,
    [...params, filters.pageSize, offset]
  );

  return {
    rows,
    total: totalRow.count,
    page: filters.page,
    pageSize: filters.pageSize
  };
};

const updateRecord = async (id, fields) => {
  const db = await getDb();

  const updates = [];
  const params = [];

  Object.entries(fields).forEach(([key, value]) => {
    updates.push(`${key} = ?`);
    params.push(value);
  });

  params.push(id);

  await db.run(
    `UPDATE financial_records
     SET ${updates.join(", ")}
     WHERE id = ? AND is_deleted = 0`,
    params
  );

  return getRecordById(id);
};

const softDeleteRecord = async (id, deletedAt) => {
  const db = await getDb();
  await db.run(
    `UPDATE financial_records
     SET is_deleted = 1, updated_at = ?
     WHERE id = ? AND is_deleted = 0`,
    [deletedAt, id]
  );
};

module.exports = {
  getRecordById,
  createRecord,
  listRecords,
  updateRecord,
  softDeleteRecord,
  buildRecordFilters
};
