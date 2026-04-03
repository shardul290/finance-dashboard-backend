const isNonEmptyString = (value) => typeof value === "string" && value.trim().length > 0;

const parseDateString = (value) => {
  if (!isNonEmptyString(value)) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : value;
};

const parsePositiveNumber = (value) => {
  if (value === undefined || value === null || value === "") return null;
  const parsed = Number(value);
  if (Number.isNaN(parsed) || parsed < 0) return null;
  return parsed;
};

const parseEnum = (value, allowed) => (allowed.includes(value) ? value : null);

module.exports = {
  isNonEmptyString,
  parseDateString,
  parsePositiveNumber,
  parseEnum
};
