const express = require("express");
const controller = require("./record.controller");
const { PERMISSIONS } = require("../../config/permissions");
const { authorize } = require("../../middleware/authorize");
const { validate } = require("../../middleware/validate");
const {
  validateCreateRecord,
  validateUpdateRecord,
  validateRecordQuery
} = require("./record.schemas");

const router = express.Router();

router.get(
  "/",
  authorize(PERMISSIONS.records.read),
  validate(validateRecordQuery, "query"),
  controller.listRecords
);
router.get("/:id", authorize(PERMISSIONS.records.read), controller.getRecord);
router.post(
  "/",
  authorize(PERMISSIONS.records.create),
  validate(validateCreateRecord),
  controller.createRecord
);
router.patch(
  "/:id",
  authorize(PERMISSIONS.records.update),
  validate(validateUpdateRecord),
  controller.updateRecord
);
router.delete("/:id", authorize(PERMISSIONS.records.delete), controller.deleteRecord);

module.exports = { recordRouter: router };
