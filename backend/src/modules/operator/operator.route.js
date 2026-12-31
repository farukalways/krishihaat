const express = require("express");
const { requireOperator } = require("../../middlewares/auth.middleware.js");
const c = require("./operator.controller.js");
const { fail } = require("./operator.service.js");

const router = express.Router();

const verified = (req, res, next) =>
  req.user.isVerified
    ? next()
    : next(fail(403, "Your account is not verified"));

router.get("/profile", requireOperator, c.profile);
router.patch("/profile", requireOperator, c.updateProfile);

router.get("/crops", requireOperator, c.crops);
router.get("/me", requireOperator, c.me);
router.get("/stats", requireOperator, c.stats);
router.get("/batches", requireOperator, c.list);
router.post("/batches", requireOperator, verified, c.create);
router.patch("/batches/:id", requireOperator, c.update);
router.delete("/batches/:id", requireOperator, c.remove);
router.patch("/batches/:id/status", requireOperator, c.status);
router.get("/batches/:id/orders", requireOperator, c.orders);

router.use((err, req, res, next) => {
  const status = err.status || 500;
  if (status === 500) console.error(err);
  res
    .status(status)
    .json({ message: status === 500 ? "Something went wrong" : err.message });
});

module.exports = { OperatorRoutes: router };
