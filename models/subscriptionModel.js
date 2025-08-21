// models/subscriptionModel.js

/**
 * Factory function to create a subscription object
 * Ensures consistent schema for Cosmos DB
 */
function createSubscription({ subscriptionId, startDate, maxScans }) {
  return {
    id: subscriptionId, // Cosmos DB requires `id`
    partitionKey: "subscription", // fixed partition
    startDate,
    maxScans,
    scansUsed: 0,
    status: "active", // default when created
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

module.exports = { createSubscription };
