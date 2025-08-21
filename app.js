// app.js
require("dotenv").config();
const express = require("express");
require("dotenv").config();
const express = require("express");

const subscriptionRoutes = require("./routes/subscriptionRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Routes
app.use("/api", subscriptionRoutes);

// Error Handling Middleware (always last)
app.use(errorHandler);

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Subscription Manager running on port ${PORT}`);
});
