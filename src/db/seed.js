require("dotenv").config();
const crypto = require("node:crypto");
const { v4: uuidv4 } = require("uuid");
const { initDb } = require("./init");
const { getDb } = require("./connection");

const createApiKey = () => crypto.randomBytes(24).toString("hex");

const seed = async () => {
  await initDb();
  const db = await getDb();

  await db.exec("DELETE FROM financial_records;");
  await db.exec("DELETE FROM users;");

  const now = new Date().toISOString();

  const users = [
    {
      id: uuidv4(),
      name: "Alice Admin",
      email: "admin@finance.local",
      role: "admin",
      status: "active",
      apiKey: createApiKey()
    },
    {
      id: uuidv4(),
      name: "Andy Analyst",
      email: "analyst@finance.local",
      role: "analyst",
      status: "active",
      apiKey: createApiKey()
    },
    {
      id: uuidv4(),
      name: "Vera Viewer",
      email: "viewer@finance.local",
      role: "viewer",
      status: "active",
      apiKey: createApiKey()
    }
  ];

  for (const user of users) {
    await db.run(
      `INSERT INTO users (id, name, email, role, status, api_key, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        user.id,
        user.name,
        user.email,
        user.role,
        user.status,
        user.apiKey,
        now,
        now
      ]
    );
  }

  const admin = users.find((user) => user.role === "admin");

  const records = [
    { amount: 5000, type: "income", category: "Salary", transactionDate: "2026-01-05", notes: "Monthly salary" },
    { amount: 1200, type: "expense", category: "Rent", transactionDate: "2026-01-06", notes: "Apartment rent" },
    { amount: 350, type: "expense", category: "Groceries", transactionDate: "2026-01-08", notes: "Weekly groceries" },
    { amount: 760, type: "income", category: "Freelance", transactionDate: "2026-02-02", notes: "Client milestone" },
    { amount: 290, type: "expense", category: "Utilities", transactionDate: "2026-02-10", notes: "Electricity + internet" },
    { amount: 5000, type: "income", category: "Salary", transactionDate: "2026-03-05", notes: "Monthly salary" },
    { amount: 620, type: "expense", category: "Travel", transactionDate: "2026-03-11", notes: "Work travel" },
    { amount: 180, type: "expense", category: "Entertainment", transactionDate: "2026-03-18", notes: "Movie + dinner" }
  ];

  for (const record of records) {
    await db.run(
      `INSERT INTO financial_records (
        id, amount, type, category, transaction_date, notes, created_by, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        uuidv4(),
        record.amount,
        record.type,
        record.category,
        record.transactionDate,
        record.notes,
        admin.id,
        now,
        now
      ]
    );
  }

  // eslint-disable-next-line no-console
  console.log("Seed complete. API keys:");
  users.forEach((user) => {
    // eslint-disable-next-line no-console
    console.log(`${user.role}: ${user.apiKey} (${user.email})`);
  });
};

seed().catch((err) => {
  // eslint-disable-next-line no-console
  console.error("Seed failed", err);
  process.exit(1);
});
