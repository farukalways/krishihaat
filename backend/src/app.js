const express = require("express");
const cors = require("cors");
const { auth } = require("./config/auth");
const { BatchRoutes } = require("./modules/batches/batches.route.js");
const { OperatorRoutes } = require("./modules/operator/operator.route.js");
const { UserRoutes } = require("./modules/user/user.route.js");
const { AdminRoutes } = require("./modules/admin/admin.route.js");
const { requireAdmin } = require("./middlewares/admin.middleware.js");
const { OrderRoutes } = require("./modules/order/order.route.js");
const { PaymentRoutes } = require("./modules/payment/payment.route.js");
const { AiRoutes } = require("./modules/ai/ai.route.js");

const app = express();
const authHandler = Promise.all([
  import("better-auth/node"),
  auth,
]).then(([{ toNodeHandler }, authInstance]) => toNodeHandler(authInstance));

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  }),
);

app.all("/api/auth/*splat", async (req, res, next) => {
  const handler = await authHandler;
  return handler(req, res, next);
});

app.use(express.json());

app.use("/api/v1/batches", BatchRoutes);
app.use("/api/v1/ai", AiRoutes);
app.use("/api/v1/operator", OperatorRoutes);
app.use("/api/v1/user", UserRoutes);
app.use("/api/v1/admin", requireAdmin, AdminRoutes);

app.use("/api/v1/orders", OrderRoutes);
app.use("/api/v1/payments", PaymentRoutes);

// operator
app.get("/", (_req, res) => {
  res.json({ success: true, message: "API is running" });
});

app.use((err, _req, res, _next) => {
  const status = err.status || err.statusCode || 500;
  res.status(status).json({
    success: false,
    error: {
      code: err.code || "SERVER_ERROR",
      message: err.message || "Something went wrong. Please try again.",
    },
  });
});

module.exports = app;
