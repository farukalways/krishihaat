const express = require("express");
const { requireBuyer } = require("../../middlewares/auth.middleware.js");
const { PaymentServices } = require("./payment.service.js");

const router = express.Router();

router.get("/my", requireBuyer, async (req, res) => {
  try {
    const data = await PaymentServices.getMyPaymentsFromDB(req.user, req.query);
    res.json({ success: true, message: "Payments retrieved", data });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Failed to get payments" });
  }
});

module.exports = { PaymentRoutes: router };
