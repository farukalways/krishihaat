const mongoose = require("mongoose");

const { Schema, model } = mongoose;

const batchSchema = new Schema(
  {
    cropId: {
      type: Schema.Types.ObjectId,
      ref: "Crop",
      required: true,
      index: true,
    },
    cropName: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    image: {
      type: String,
      required: true,
      trim: true,
    },
    district: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    harvestDate: {
      type: Date,
      required: true,
      index: true,
    },
    totalKg: {
      type: Number,
      required: true,
      min: [0, "totalKg cannot be negative"],
    },
    availableKg: {
      type: Number,
      required: true,
      min: [0, "availableKg cannot be negative"],
    },
    pricePerKg: {
      type: Number,
      required: true,
      min: [0, "pricePerKg cannot be negative"],
    },
    minOrderKg: {
      type: Number,
      required: true,
      min: [1, "minOrderKg must be at least 1"],
    },
    deliveryCharge: {
      type: Number,
      required: true,
      min: [0, "deliveryCharge cannot be negative"],
    },
    status: {
      type: String,
      enum: {
        values: ["open", "dispatched", "delivered", "cancelled"],
        message: "{VALUE} is not a valid batch status",
      },
      default: "open",
      index: true,
    },
    operatorName: {
      type: String,
      required: true,
      trim: true,
    },
    operatorEmail: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    farmName: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
    collection: "batches",
  },
);

// Open Harvest Batches + diversity-first fallback query optimization
batchSchema.index({ status: 1, availableKg: 1, createdAt: -1, category: 1 });

const Batch = model("Batch", batchSchema, "batches");
module.exports = { Batch };
