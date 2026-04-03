const { isNonEmptyString, parseEnum } = require("../../utils/validators");

const roles = ["viewer", "analyst", "admin"];
const statuses = ["active", "inactive"];

const validateCreateUser = (payload = {}) => {
  const errors = [];

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";
  const role = parseEnum(payload.role, roles);
  const status = parseEnum(payload.status || "active", statuses);

  if (!isNonEmptyString(name)) errors.push("name is required");
  if (!isNonEmptyString(email) || !email.includes("@")) errors.push("valid email is required");
  if (!role) errors.push(`role must be one of: ${roles.join(", ")}`);
  if (!status) errors.push(`status must be one of: ${statuses.join(", ")}`);

  return {
    valid: errors.length === 0,
    errors,
    data: { name, email, role, status }
  };
};

const validateUpdateUser = (payload = {}) => {
  const errors = [];
  const data = {};

  if (payload.name !== undefined) {
    const name = typeof payload.name === "string" ? payload.name.trim() : "";
    if (!isNonEmptyString(name)) errors.push("name cannot be empty");
    else data.name = name;
  }

  if (payload.role !== undefined) {
    const role = parseEnum(payload.role, roles);
    if (!role) errors.push(`role must be one of: ${roles.join(", ")}`);
    else data.role = role;
  }

  if (payload.status !== undefined) {
    const status = parseEnum(payload.status, statuses);
    if (!status) errors.push(`status must be one of: ${statuses.join(", ")}`);
    else data.status = status;
  }

  if (Object.keys(data).length === 0) {
    errors.push("at least one of name, role, or status must be provided");
  }

  return {
    valid: errors.length === 0,
    errors,
    data
  };
};

module.exports = {
  validateCreateUser,
  validateUpdateUser,
  USER_ROLES: roles,
  USER_STATUSES: statuses
};
