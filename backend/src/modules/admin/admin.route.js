const express = require("express");
const { requireAdmin } = require("../../middlewares/admin.middleware.js");
const c = require("./admin.controller.js");

const router = express.Router();
router.use(requireAdmin, express.json());

router.get("/profile", c.profile);
router.patch("/profile", c.updateProfile);
router.get("/stats", c.stats);
router.get("/crops", c.crops);
router.post("/crops", c.createCrop);
router.patch("/crops/:id", c.updateCrop);
router.delete("/crops/:id", c.deleteCrop);
router.get("/users", c.users);
router.patch("/users/:id/verify", c.verify);
router.get("/batches", c.batches);
router.get("/transactions", c.transactions);

router.use((err, req, res, next) => {
  const status = err.status || 500;
  if (status === 500) console.error(err);
  res.status(status).json({ message: status === 500 ? "Something went wrong" : err.message });
});

module.exports = { AdminRoutes: router };
