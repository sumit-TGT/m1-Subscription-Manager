const getContainer = require("../config/db");

// ✅ Activate Subscription
exports.activateSubscription = async (req, res, next) => {
  try {
    const container = await getContainer();
    const { subscriptionId, startDate, maxScans } = req.body;

    if (!subscriptionId || !startDate || !maxScans) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields: subscriptionId, startDate, maxScans",
      });
    }

    const subscription = {
      id: subscriptionId,
      partitionKey: "subscription", // Cosmos DB partition key
      startDate,
      maxScans,
      scansUsed: 0,
      status: "active",
    };

    await container.items.upsert(subscription);

    res.status(200).json({
      success: true,
      message: "Subscription activated",
      data: subscription,
    });
  } catch (err) {
    next(err);
  }
};

// ✅ Deactivate Subscription
exports.deactivateSubscription = async (req, res, next) => {
  try {
    const container = await getContainer();
    const { subscriptionId } = req.body;

    if (!subscriptionId) {
      return res.status(400).json({
        success: false,
        message: "Missing required field: subscriptionId",
      });
    }

    // Read subscription
    const { resource } = await container
      .item(subscriptionId, "subscription") // id + partitionKey
      .read();

    if (!resource) {
      return res.status(404).json({
        success: false,
        message: "Subscription not found",
      });
    }

    resource.status = "cancelled";
    await container.items.upsert(resource);

    res.status(200).json({
      success: true,
      message: "Subscription deactivated",
      data: { subscriptionId },
    });
  } catch (err) {
    next(err);
  }
};

// ✅ Get Subscription By ID
exports.getSubscriptionById = async (req, res, next) => {
  try {
    const container = await getContainer();
    const { id } = req.params;

    const { resource } = await container.item(id, "subscription").read();

    if (!resource) {
      return res.status(404).json({
        success: false,
        message: "Subscription not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Subscription fetched successfully",
      data: resource,
    });
  } catch (err) {
    next(err);
  }
};
