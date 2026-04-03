const sqlite3 = require("sqlite3");
const { open } = require("sqlite");
const { config } = require("../config/env");

let dbInstance;

const getDb = async () => {
  if (!dbInstance) {
    dbInstance = await open({
      filename: config.dbPath,
      driver: sqlite3.Database
    });

    await dbInstance.exec("PRAGMA foreign_keys = ON;");
  }

  return dbInstance;
};

module.exports = { getDb };
