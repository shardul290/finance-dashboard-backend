const crypto = require("node:crypto");
const { v4: uuidv4 } = require("uuid");
const userRepository = require("./user.repository");
const { HttpError } = require("../../utils/httpError");

const buildApiKey = () => crypto.randomBytes(24).toString("hex");

const createUser = async (payload) => {
  const existing = await userRepository.getUserByEmail(payload.email);
  if (existing) {
    throw new HttpError(409, "A user with this email already exists");
  }

  const now = new Date().toISOString();
  const newUser = {
    id: uuidv4(),
    name: payload.name,
    email: payload.email,
    role: payload.role,
    status: payload.status,
    apiKey: buildApiKey(),
    createdAt: now,
    updatedAt: now
  };

  const user = await userRepository.createUser(newUser);

  return {
    user,
    apiKey: newUser.apiKey
  };
};

const listUsers = () => userRepository.listUsers();

const updateUser = async (id, updates) => {
  const currentUser = await userRepository.getUserById(id);
  if (!currentUser) {
    throw new HttpError(404, "User not found");
  }

  const nextFields = {
    ...updates,
    updated_at: new Date().toISOString()
  };

  return userRepository.updateUser(id, nextFields);
};

const getUserById = async (id) => {
  const user = await userRepository.getUserById(id);
  if (!user) throw new HttpError(404, "User not found");
  return user;
};

module.exports = {
  createUser,
  listUsers,
  updateUser,
  getUserById
};
