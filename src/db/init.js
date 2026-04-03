const { getDb } = require("./connection");

const initDb = async () => {
  const db = await getDb();

  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      role TEXT NOT NULL CHECK(role IN ('viewer', 'analyst', 'admin')),
      status TEXT NOT NULL CHECK(status IN ('active', 'inactive')),
      api_key TEXT NOT NULL UNIQUE,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS financial_records (
      id TEXT PRIMARY KEY,
      amount REAL NOT NULL CHECK(amount >= 0),
      type TEXT NOT NULL CHECK(type IN ('income', 'expense')),
      category TEXT NOT NULL,
      transaction_date TEXT NOT NULL,
      notes TEXT,
      created_by TEXT NOT NULL,
      is_deleted INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY(created_by) REFERENCES users(id)
    );

    CREATE INDEX IF NOT EXISTS idx_records_transaction_date
      ON financial_records(transaction_date);
    CREATE INDEX IF NOT EXISTS idx_records_category
      ON financial_records(category);
    CREATE INDEX IF NOT EXISTS idx_records_type
      ON financial_records(type);
    CREATE INDEX IF NOT EXISTS idx_records_deleted
      ON financial_records(is_deleted);
  `);
};

module.exports = { initDb };
