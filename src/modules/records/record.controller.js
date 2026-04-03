const { asyncHandler } = require("../../utils/asyncHandler");
const recordService = require("./record.service");

const createRecord = asyncHandler(async (req, res) => {
  const record = await recordService.createRecord(req.body, req.user);
  res.status(201).json({ record });
});

const listRecords = asyncHandler(async (req, res) => {
  const result = await recordService.listRecords(req.query);
  res.json(result);
});

const getRecord = asyncHandler(async (req, res) => {
  const record = await recordService.getRecordById(req.params.id);
  res.json({ record });
});

const updateRecord = asyncHandler(async (req, res) => {
  const record = await recordService.updateRecord(req.params.id, req.body);
  res.json({ record });
});

const deleteRecord = asyncHandler(async (req, res) => {
  await recordService.deleteRecord(req.params.id);
  res.status(204).send();
});

module.exports = {
  createRecord,
  listRecords,
  getRecord,
  updateRecord,
  deleteRecord
};
