require("dotenv").config();
const { app } = require("./app");
const { config } = require("./config/env");
const { initDb } = require("./db/init");

const startServer = async () => {
  await initDb();

  app.listen(config.port, () => {
    // eslint-disable-next-line no-console
    console.log(`Server listening on http://localhost:${config.port}`);
  });
};

startServer().catch((error) => {
  // eslint-disable-next-line no-console
  console.error("Unable to start server:", error);
  process.exit(1);
});
