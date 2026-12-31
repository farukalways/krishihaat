const mongoose = require("mongoose");
const { Schema } = mongoose;
const ObjectId = Schema.Types.ObjectId;
const { Order } = require("../order/order.model.js");

const make = (name, fields, collection) =>
  mongoose.models[name] ||
  mongoose.model(
    name,
    new Schema(
      { ...fields, createdAt: { type: Date, default: Date.now } },
      { collection, versionKey: false },
    ),
  );

const User = make(
  "User",
  {
    name: String,
    email: String,
    image: String,
    role: String,
    phone: String,
    district: String,
    address: String,
    farmName: String,
    isVerified: Boolean,
  },
  "user",
);

const Crop = make(
  "Crop",
  {
    name: { type: String, unique: true },
    category: String,
    image: String,
    season: String,
    description: String,
    isActive: { type: Boolean, default: true },
  },
  "crops",
);

const Batch = make(
  "Batch",
  {
    cropId: { type: ObjectId, ref: "Crop" },
    cropName: String,
    category: String,
    title: String,
    description: String,
    image: String,
    district: String,
    harvestDate: Date,
    totalKg: Number,
    availableKg: { type: Number, min: 0 },
    pricePerKg: Number,
    minOrderKg: Number,
    deliveryCharge: Number,
    status: {
      type: String,
      enum: ["open", "dispatched", "delivered", "cancelled"],
      default: "open",
    },
    operatorName: String,
    operatorEmail: { type: String, index: true },
    farmName: String,
  },
  "batches",
);

// const Order = make(
//   "Order",
//   {
//     batchId: { type: ObjectId, ref: "Batch", index: true },
//     batchTitle: String,
//     cropName: String,
//     image: String,
//     harvestDate: Date,
//     operatorEmail: { type: String, index: true },
//     farmName: String,
//     buyerName: String,
//     buyerEmail: String,
//     buyerPhone: String,
//     deliveryAddress: String,
//     deliveryDistrict: String,
//     quantityKg: Number,
//     pricePerKg: Number,
//     deliveryCharge: Number,
//     totalAmount: Number,
//     status: {
//       type: String,
//       enum: [
//         "pending",
//         "confirmed",
//         "dispatched",
//         "delivered",
//         "failed",
//         "cancelled",
//       ],
//       default: "pending",
//     },
//     paymentStatus: {
//       type: String,
//       enum: ["unpaid", "paid", "refund_pending"],
//       default: "unpaid",
//     },
//     tranId: { type: String, unique: true },
//   },
//   "orders",
// );

// const Payment = make("Payment", {
//   orderId: { type: ObjectId, ref: "Order" },
//    batchId: { type: ObjectId, ref: "Batch" },
//   tranId: String,
//    valId: String,
//     amount: Number,
//      currency: String,

//   status: { type: String,
//      enum: ["VALID", "FAILED", "CANCELLED"] },

//   cardType: String, buyerEmail: String, operatorEmail: { type: String, index: true }, cropName: String,
// }, "payments");

module.exports = { User, Crop, Batch, Order /* Payment */ };
