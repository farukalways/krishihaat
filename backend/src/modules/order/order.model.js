const mongoose = require("mongoose");

const { Schema, model } = mongoose;

const orderSchema = new Schema(
  {
    batchId: {
      type: Schema.Types.ObjectId,
      ref: "Batch",
      required: true,
      index: true,
    },

    // ব্যাচ থেকে কপি করা
    batchTitle: { type: String, required: true },
    cropName: { type: String, required: true },
    image: { type: String, required: true },
    harvestDate: { type: Date, required: true },
    operatorEmail: {
      type: String,
      required: true,
      lowercase: true,
      index: true,
    },
    farmName: { type: String, required: true },

    // লগইন করা বায়ার থেকে
    buyerName: { type: String, required: true },
    buyerEmail: { type: String, required: true, lowercase: true, index: true },

    // অর্ডার ফর্ম থেকে
    buyerPhone: { type: String, required: true },
    deliveryAddress: { type: String, required: true, trim: true },
    deliveryDistrict: { type: String, required: true, trim: true },

    quantityKg: { type: Number, required: true, min: 1 },
    pricePerKg: { type: Number, required: true, min: 0 },
    deliveryCharge: { type: Number, required: true, min: 0 },
    totalAmount: { type: Number, required: true, min: 0 },

    status: {
      type: String,
      enum: [
        "pending",
        "confirmed",
        "dispatched",
        "delivered",
        "failed",
        "cancelled",
      ],
      default: "pending",
    },
    paymentStatus: {
      type: String,
      enum: ["unpaid", "paid", "refund_pending"],
      default: "unpaid",
    },
    tranId: { type: String, required: true, unique: true },
    paidAt: { type: Date },
  },
  {
    timestamps: true,
    versionKey: false,
    collection: "orders",
  },
);

const Order = model("Order", orderSchema, "orders");
module.exports = { Order };
