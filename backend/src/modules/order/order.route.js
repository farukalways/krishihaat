const express = require("express");

const { requireBuyer } = require("../../middlewares/auth.middleware.js");
const { OrderControllers } = require("./order.controller.js");

const router = express.Router();

router.post("/", requireBuyer, OrderControllers.createOrder);
router.post("/:orderId/pay", requireBuyer, OrderControllers.payOrder);

module.exports = { OrderRoutes: router };
