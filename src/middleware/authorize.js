const { ROLE_PERMISSIONS } = require("../config/permissions");
const { HttpError } = require("../utils/httpError");

const authorize = (...requiredPermissions) => (req, _res, next) => {
  if (!req.user) {
    return next(new HttpError(401, "Unauthenticated request"));
  }

  const granted = ROLE_PERMISSIONS[req.user.role] || [];
  const isAllowed = requiredPermissions.every((perm) => granted.includes(perm));

  if (!isAllowed) {
    return next(new HttpError(403, "Insufficient permissions"));
  }

  return next();
};

module.exports = { authorize };
