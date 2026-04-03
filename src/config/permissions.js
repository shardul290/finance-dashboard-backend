const PERMISSIONS = {
  users: {
    create: "users:create",
    read: "users:read",
    update: "users:update"
  },
  records: {
    create: "records:create",
    read: "records:read",
    update: "records:update",
    delete: "records:delete"
  },
  dashboard: {
    read: "dashboard:read"
  }
};

const ROLE_PERMISSIONS = {
  viewer: [PERMISSIONS.dashboard.read],
  analyst: [PERMISSIONS.dashboard.read, PERMISSIONS.records.read],
  admin: [
    PERMISSIONS.dashboard.read,
    PERMISSIONS.records.read,
    PERMISSIONS.records.create,
    PERMISSIONS.records.update,
    PERMISSIONS.records.delete,
    PERMISSIONS.users.create,
    PERMISSIONS.users.read,
    PERMISSIONS.users.update
  ]
};

module.exports = { PERMISSIONS, ROLE_PERMISSIONS };
