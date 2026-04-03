const { asyncHandler } = require("../../utils/asyncHandler");
const userService = require("./user.service");

const createUser = asyncHandler(async (req, res) => {
  const result = await userService.createUser(req.body);
  res.status(201).json(result);
});

const listUsers = asyncHandler(async (_req, res) => {
  const users = await userService.listUsers();
  res.json({ users });
});

const updateUser = asyncHandler(async (req, res) => {
  const user = await userService.updateUser(req.params.id, req.body);
  res.json({ user });
});

const getCurrentUser = asyncHandler(async (req, res) => {
  const user = await userService.getUserById(req.user.id);
  res.json({ user });
});

module.exports = {
  createUser,
  listUsers,
  updateUser,
  getCurrentUser
};
