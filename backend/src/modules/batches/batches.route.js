const { Router } = require("express");
const { BatchControllers } = require("./batches.controller.js");

const router = Router();

// Static route must come before /:id
router.get("/open", BatchControllers.getOpenHarvestBatches);

// Public listing with server-side search, filter, sort & pagination (includes availableKg: 0)
router.get("/", BatchControllers.getBatches);

// Public batch details by Mongo ObjectId
router.get("/:id", BatchControllers.getBatchById);

module.exports = { BatchRoutes: router };
