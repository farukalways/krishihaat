const mongoose = require("mongoose");

const { Schema, model } = mongoose;

const paymentSchema = new Schema(
  {
    orderId: {
      type: Schema.Types.ObjectId,
      ref: "Order",
      required: true,
      index: true,
    },
    batchId: { type: Schema.Types.ObjectId, ref: "Batch", required: true },
    tranId: { type: String, required: true, index: true },
    valId: { type: String }, // শুধু VALID পেমেন্টে থাকবে
    amount: { type: Number, required: true, min: 0 },
    currency: { type: String, default: "BDT" },
    status: {
      type: String,
      enum: ["VALID", "FAILED", "CANCELLED"],
      required: true,
    },
    cardType: { type: String },
    buyerEmail: { type: String, required: true, lowercase: true },
    operatorEmail: { type: String, required: true, lowercase: true },
    cropName: { type: String, required: true },
    gateway: { type: String, default: "fake" },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
    versionKey: false,
    collection: "payments",
  },
);

const Payment = model("Payment", paymentSchema, "payments");
module.exports = { Payment };
