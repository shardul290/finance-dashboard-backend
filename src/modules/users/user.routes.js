const express = require("express");
const { PERMISSIONS } = require("../../config/permissions");
const { authorize } = require("../../middleware/authorize");
const { validate } = require("../../middleware/validate");
const controller = require("./user.controller");
const { validateCreateUser, validateUpdateUser } = require("./user.schemas");

const router = express.Router();

router.get("/me", controller.getCurrentUser);
router.get("/", authorize(PERMISSIONS.users.read), controller.listUsers);
router.post(
  "/",
  authorize(PERMISSIONS.users.create),
  validate(validateCreateUser),
  controller.createUser
);
router.patch(
  "/:id",
  authorize(PERMISSIONS.users.update),
  validate(validateUpdateUser),
  controller.updateUser
);

module.exports = { userRouter: router };
