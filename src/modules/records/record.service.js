const { v4: uuidv4 } = require("uuid");
const recordRepository = require("./record.repository");
const { HttpError } = require("../../utils/httpError");

const createRecord = async (payload, user) => {
  const now = new Date().toISOString();

  const recordToCreate = {
    id: uuidv4(),
    amount: payload.amount,
    type: payload.type,
    category: payload.category,
    transactionDate: payload.transactionDate,
    notes: payload.notes,
    createdBy: user.id,
    createdAt: now,
    updatedAt: now
  };

  return recordRepository.createRecord(recordToCreate);
};

const listRecords = async (filters) => {
  const result = await recordRepository.listRecords(filters);
  return {
    data: result.rows,
    pagination: {
      page: result.page,
      pageSize: result.pageSize,
      total: result.total,
      totalPages: Math.ceil(result.total / result.pageSize)
    }
  };
};

const getRecordById = async (id) => {
  const record = await recordRepository.getRecordById(id);
  if (!record) {
    throw new HttpError(404, "Record not found");
  }

  return record;
};

const updateRecord = async (id, updates) => {
  const existing = await recordRepository.getRecordById(id);
  if (!existing) {
    throw new HttpError(404, "Record not found");
  }

  const updated = await recordRepository.updateRecord(id, {
    ...updates,
    updated_at: new Date().toISOString()
  });

  return updated;
};

const deleteRecord = async (id) => {
  const existing = await recordRepository.getRecordById(id);
  if (!existing) {
    throw new HttpError(404, "Record not found");
  }

  await recordRepository.softDeleteRecord(id, new Date().toISOString());
};

module.exports = {
  createRecord,
  listRecords,
  getRecordById,
  updateRecord,
  deleteRecord
};
