const {
  isNonEmptyString,
  parseDateString,
  parsePositiveNumber,
  parseEnum
} = require("../../utils/validators");

const recordTypes = ["income", "expense"];
const sortableColumns = ["transaction_date", "amount", "created_at", "category"];

const validateCreateRecord = (payload = {}) => {
  const errors = [];

  const amount = parsePositiveNumber(payload.amount);
  const type = parseEnum(payload.type, recordTypes);
  const category = typeof payload.category === "string" ? payload.category.trim() : "";
  const transactionDate = parseDateString(payload.transactionDate);
  const notes = payload.notes === undefined ? null : String(payload.notes).trim();

  if (amount === null) errors.push("amount must be a non-negative number");
  if (!type) errors.push(`type must be one of: ${recordTypes.join(", ")}`);
  if (!isNonEmptyString(category)) errors.push("category is required");
  if (!transactionDate) errors.push("transactionDate must be a valid date string");

  return {
    valid: errors.length === 0,
    errors,
    data: {
      amount,
      type,
      category,
      transactionDate,
      notes
    }
  };
};

const validateUpdateRecord = (payload = {}) => {
  const errors = [];
  const data = {};

  if (payload.amount !== undefined) {
    const amount = parsePositiveNumber(payload.amount);
    if (amount === null) errors.push("amount must be a non-negative number");
    else data.amount = amount;
  }

  if (payload.type !== undefined) {
    const type = parseEnum(payload.type, recordTypes);
    if (!type) errors.push(`type must be one of: ${recordTypes.join(", ")}`);
    else data.type = type;
  }

  if (payload.category !== undefined) {
    const category = String(payload.category || "").trim();
    if (!isNonEmptyString(category)) errors.push("category cannot be empty");
    else data.category = category;
  }

  if (payload.transactionDate !== undefined) {
    const transactionDate = parseDateString(payload.transactionDate);
    if (!transactionDate) errors.push("transactionDate must be a valid date string");
    else data.transaction_date = transactionDate;
  }

  if (payload.notes !== undefined) {
    data.notes = payload.notes === null ? null : String(payload.notes).trim();
  }

  if (Object.keys(data).length === 0) {
    errors.push("at least one field must be provided for update");
  }

  return {
    valid: errors.length === 0,
    errors,
    data
  };
};

const validateRecordQuery = (payload = {}) => {
  const errors = [];

  const type = payload.type ? parseEnum(payload.type, recordTypes) : null;
  const category = payload.category ? String(payload.category).trim() : null;
  const startDate = payload.startDate ? parseDateString(payload.startDate) : null;
  const endDate = payload.endDate ? parseDateString(payload.endDate) : null;
  const minAmount = payload.minAmount !== undefined ? parsePositiveNumber(payload.minAmount) : null;
  const maxAmount = payload.maxAmount !== undefined ? parsePositiveNumber(payload.maxAmount) : null;

  const page = Number(payload.page || 1);
  const pageSize = Number(payload.pageSize || 20);

  const sortBy = payload.sortBy ? String(payload.sortBy) : "transaction_date";
  const sortOrder = String(payload.sortOrder || "desc").toLowerCase();

  if (payload.type && !type) errors.push("type must be income or expense");
  if (payload.startDate && !startDate) errors.push("startDate must be a valid date");
  if (payload.endDate && !endDate) errors.push("endDate must be a valid date");
  if (payload.minAmount !== undefined && minAmount === null) errors.push("minAmount must be >= 0");
  if (payload.maxAmount !== undefined && maxAmount === null) errors.push("maxAmount must be >= 0");
  if (!Number.isInteger(page) || page < 1) errors.push("page must be a positive integer");
  if (!Number.isInteger(pageSize) || pageSize < 1 || pageSize > 100) {
    errors.push("pageSize must be an integer between 1 and 100");
  }
  if (!sortableColumns.includes(sortBy)) {
    errors.push(`sortBy must be one of: ${sortableColumns.join(", ")}`);
  }
  if (!["asc", "desc"].includes(sortOrder)) errors.push("sortOrder must be asc or desc");

  return {
    valid: errors.length === 0,
    errors,
    data: {
      type,
      category,
      startDate,
      endDate,
      minAmount,
      maxAmount,
      page,
      pageSize,
      sortBy,
      sortOrder
    }
  };
};

module.exports = {
  validateCreateRecord,
  validateUpdateRecord,
  validateRecordQuery
};
