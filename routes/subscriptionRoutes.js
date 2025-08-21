const express = require("express");
const {
  activateSubscription,
  deactivateSubscription,
  getSubscriptionById,
} = require("../controllers/subscriptionController");

const router = express.Router();

// ✅ Activate a subscription
router.post("/subscription/activate", activateSubscription);

// ✅ Deactivate a subscription
router.post("/subscription/deactivate", deactivateSubscription);

// ✅ Get subscription details by ID
router.get("/subscription/:id", getSubscriptionById);

module.exports = router;
