// config/db.js
const { CosmosClient } = require("@azure/cosmos");

let container; // Singleton container instance

const initDB = async () => {
  try {
    // Validate env vars
    if (
      !process.env.COSMOS_URI ||
      !process.env.COSMOS_DB_NAME ||
      !process.env.COSMOS_CONTAINER
    ) {
      throw new Error("❌ Missing Cosmos DB configuration in .env file");
    }

    // Initialize only once
    if (!container) {
      const client = new CosmosClient(process.env.COSMOS_URI);
      const database = client.database(process.env.COSMOS_DB_NAME);
      container = database.container(process.env.COSMOS_CONTAINER);

      console.log(
        `✅ Connected to Cosmos DB: ${process.env.COSMOS_DB_NAME}/${process.env.COSMOS_CONTAINER}`
      );
    }

    return container;
  } catch (err) {
    console.error("❌ Cosmos DB initialization failed:", err.message);
    throw err;
  }
};

module.exports = initDB;
