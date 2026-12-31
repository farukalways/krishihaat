const crypto = require("node:crypto");
const mongoose = require("mongoose");

const { Batch } = require("../batches/batches.model.js");
const { Payment } = require("../payment/payment.model.js");
const { Order } = require("./order.model.js");

const PHONE_RE = /^(?:\+?88)?01[3-9]\d{8}$/;
const FAKE_PAYMENT_DELAY_MS = 2500;
const FAKE_CARD_TYPE = "bKash";

const httpError = (statusCode, message) =>
  Object.assign(new Error(message), { statusCode });

const randomId = (prefix) =>
  `${prefix}-${Date.now()}-${crypto.randomBytes(4).toString("hex").toUpperCase()}`;

const toResult = (order, cardType) => ({
  orderId: String(order._id),
  tranId: order.tranId,
  totalAmount: order.totalAmount,
  status: order.status,
  paymentStatus: order.paymentStatus,
  ...(cardType && { cardType, paidAt: order.paidAt }),
});

const paymentData = (order) => ({
  orderId: order._id,
  batchId: order.batchId,
  tranId: order.tranId,
  amount: order.totalAmount,
  buyerEmail: order.buyerEmail,
  operatorEmail: order.operatorEmail,
  cropName: order.cropName,
});

const createOrderInDB = async (payload = {}, buyer) => {
  const { batchId, quantityKg } = payload;
  const phone = String(payload.phone ?? "").replace(/[\s-]/g, "");
  const district = String(payload.deliveryDistrict ?? "").trim();
  const address = String(payload.deliveryAddress ?? "").trim();

  if (!mongoose.isValidObjectId(batchId))
    throw httpError(400, "Invalid batch id");
  if (!PHONE_RE.test(phone))
    throw httpError(400, "Enter a valid Bangladeshi mobile number");
  if (!district) throw httpError(400, "Choose a delivery district");
  if (address.length < 10)
    throw httpError(400, "Enter your full delivery address");
  if (!Number.isInteger(quantityKg) || quantityKg < 1)
    throw httpError(400, "Quantity must be a whole number of kilograms");

  const batch = await Batch.findById(batchId).lean();

  if (!batch) throw httpError(404, "Batch not found");
  if (batch.status !== "open")
    throw httpError(409, "This batch is no longer open for orders");
  if (quantityKg < batch.minOrderKg)
    throw httpError(400, `Minimum order is ${batch.minOrderKg} kg`);
  if (quantityKg > batch.availableKg)
    throw httpError(409, `Only ${batch.availableKg} kg is available`);

  const order = await Order.create({
    batchId: batch._id,
    batchTitle: batch.title,
    cropName: batch.cropName,
    image: batch.image,
    harvestDate: batch.harvestDate,
    operatorEmail: batch.operatorEmail,
    farmName: batch.farmName,
    buyerName: buyer.name,
    buyerEmail: buyer.email,
    buyerPhone: phone,
    deliveryAddress: address,
    deliveryDistrict: district,
    quantityKg,
    pricePerKg: batch.pricePerKg,
    deliveryCharge: batch.deliveryCharge,
    totalAmount:
      Math.round((quantityKg * batch.pricePerKg + batch.deliveryCharge) * 100) /
      100,
    tranId: randomId("KH"),
  });

  return toResult(order);
};

/** স্টক না থাকলে অর্ডার failed হবে এবং একটি FAILED পেমেন্ট রেকর্ড থাকবে */
const markOrderFailed = (orderId) =>
  mongoose.connection.transaction(async (session) => {
    const order = await Order.findOneAndUpdate(
      { _id: orderId, status: "pending", paymentStatus: "unpaid" },
      { $set: { status: "failed" } },
      { returnDocument: "after", session },
    );

    if (!order) return;

    await Payment.create([{ ...paymentData(order), status: "FAILED" }], {
      session,
    });
  });

const payOrderInDB = async (orderId, buyer) => {
  if (!mongoose.isValidObjectId(orderId))
    throw httpError(400, "Invalid order id");

  const owned = { _id: orderId, buyerEmail: buyer.email.toLowerCase() };
  const existing = await Order.findOne(owned).lean();

  if (!existing) throw httpError(404, "Order not found");

  if (existing.paymentStatus === "unpaid" && existing.status === "pending") {
    // ফেক গেটওয়ের অপেক্ষা
    await new Promise((resolve) => setTimeout(resolve, FAKE_PAYMENT_DELAY_MS));

    try {
      // তিনটি কাজ একসাথে সফল হবে, নাহলে কোনোটিই হবে না
      await mongoose.connection.transaction(async (session) => {
        const order = await Order.findOneAndUpdate(
          { ...owned, status: "pending", paymentStatus: "unpaid" },
          {
            $set: {
              status: "confirmed",
              paymentStatus: "paid",
              paidAt: new Date(),
            },
          },
          { returnDocument: "after", session },
        );

        // অন্য একটি রিকোয়েস্ট আগেই এই অর্ডার প্রসেস করেছে
        if (!order) return;

        const batch = await Batch.findOneAndUpdate(
          {
            _id: order.batchId,
            status: "open",
            availableKg: { $gte: order.quantityKg },
          },
          { $inc: { availableKg: -order.quantityKg } },
          { returnDocument: "after", session },
        );

        if (!batch) throw httpError(409, "OUT_OF_STOCK");

        await Payment.create(
          [
            {
              ...paymentData(order),
              valId: randomId("FAKE"),
              status: "VALID",
              cardType: FAKE_CARD_TYPE,
            },
          ],
          { session },
        );
      });
    } catch (error) {
      if (error.message !== "OUT_OF_STOCK") throw error;

      await markOrderFailed(orderId);
      throw httpError(
        409,
        "Not enough stock left, or the batch is closed. Please place a new order.",
      );
    }
  }

  const order = await Order.findOne(owned).lean();

  // আগে থেকেই paid হলে সেই ফলাফলই ফেরত যাবে, দ্বিতীয়বার পেমেন্ট হবে না
  if (order.paymentStatus !== "paid")
    throw httpError(409, `This order can't be paid (status: ${order.status})`);

  return toResult(order, FAKE_CARD_TYPE);
};

module.exports = {
  OrderServices: {
    createOrderInDB,
    payOrderInDB,
  },
};
