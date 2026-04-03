const { getDb } = require("../../db/connection");

const listUsers = async () => {
  const db = await getDb();
  return db.all(
    `SELECT id, name, email, role, status, created_at, updated_at
     FROM users
     ORDER BY created_at DESC`
  );
};

const getUserById = async (id) => {
  const db = await getDb();
  return db.get(
    `SELECT id, name, email, role, status, created_at, updated_at
     FROM users
     WHERE id = ?`,
    [id]
  );
};

const getUserByEmail = async (email) => {
  const db = await getDb();
  return db.get(`SELECT * FROM users WHERE email = ?`, [email]);
};

const createUser = async (user) => {
  const db = await getDb();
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
      user.createdAt,
      user.updatedAt
    ]
  );

  return getUserById(user.id);
};

const updateUser = async (id, fields) => {
  const db = await getDb();
  const updates = [];
  const params = [];

  Object.entries(fields).forEach(([key, value]) => {
    updates.push(`${key} = ?`);
    params.push(value);
  });

  params.push(id);

  await db.run(
    `UPDATE users
     SET ${updates.join(", ")}
     WHERE id = ?`,
    params
  );

  return getUserById(id);
};

module.exports = {
  listUsers,
  getUserById,
  getUserByEmail,
  createUser,
  updateUser
};
