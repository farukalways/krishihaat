const mongoose = require("mongoose");
const { User } = require("../user/user.model.js");
const { Order } = require("../order/order.model.js");
const { Payment } = require("../payment/payment.model.js");
const { Crop, Batch } = require("./operator.model");

const SOLD = ["confirmed", "dispatched", "delivered"];
const fail = (status, message) => Object.assign(new Error(message), { status });
const checkId = (id) => {
  if (!mongoose.isValidObjectId(id)) throw fail(404, "Not found");
  return new mongoose.Types.ObjectId(String(id));
};

async function ownBatch(user, id, session) {
  const batch = await Batch.findOne({
    _id: checkId(id),
    operatorEmail: user.email,
  })
    .session(session || null)
    .lean();
  if (!batch) throw fail(404, "Batch not found");
  return batch;
}

async function transaction(work) {
  const session = await mongoose.startSession();
  try {
    return await session.withTransaction(() => work(session));
  } finally {
    await session.endSession();
  }
}

// Valid payments, leaving out orders that are waiting for a refund
async function revenue(match) {
  const [row] = await Payment.aggregate([
    { $match: { ...match, status: "VALID" } },
    {
      $lookup: {
        from: "orders",
        localField: "orderId",
        foreignField: "_id",
        as: "order",
      },
    },
    { $match: { "order.paymentStatus": { $ne: "refund_pending" } } },
    { $group: { _id: null, total: { $sum: "$amount" } } },
  ]);
  return row?.total || 0;
}

async function getStats({ email }) {
  const [totalBatches, openBatches, [kg], totalRevenue] = await Promise.all([
    Batch.countDocuments({ operatorEmail: email }),
    Batch.countDocuments({ operatorEmail: email, status: "open" }),
    Order.aggregate([
      { $match: { operatorEmail: email, status: { $in: SOLD } } },
      { $group: { _id: null, total: { $sum: "$quantityKg" } } },
    ]),
    revenue({ operatorEmail: email }),
  ]);
  return {
    totalBatches,
    openBatches,
    totalKgSold: kg?.total || 0,
    totalRevenue,
  };
}

const getActiveCrops = () =>
  Crop.find({ isActive: true }).select("name category").sort("name").lean();

async function listBatches({ email }) {
  const [batches, locked] = await Promise.all([
    Batch.find({ operatorEmail: email }).sort("-createdAt").lean(),
    Order.distinct("batchId", { operatorEmail: email, ...blocksDelete() }),
  ]);
  const ids = new Set(locked.map(String));
  return batches.map((b) => ({ ...b, canDelete: !ids.has(String(b._id)) }));
}

function blocksDelete() {
  return {
    $or: [
      { status: { $in: SOLD } },
      { paymentStatus: { $in: ["paid", "refund_pending"] } },
    ],
  };
}

// Only these fields are read from the client
async function cleanInput(body, current) {
  const data = {};
  for (const key of ["title", "description", "district"]) {
    data[key] = String(body[key] ?? "").trim();
    if (!data[key]) throw fail(400, `${key} is required`);
  }
  for (const key of ["totalKg", "pricePerKg", "minOrderKg", "deliveryCharge"]) {
    data[key] = Number(body[key]);
    if (!Number.isFinite(data[key]) || data[key] <= 0)
      throw fail(400, `${key} must be a positive number`);
  }
  data.image = String(body.image ?? "");
  if (!data.image.startsWith("https://i.ibb.co/"))
    throw fail(400, "A valid image URL is required");
  const date = String(body.harvestDate ?? "");
  const today = new Date().toLocaleDateString("en-CA", {
    timeZone: "Asia/Dhaka",
  });
  const parsed = new Date(date);
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    isNaN(parsed) ||
    parsed.toISOString().slice(0, 10) !== date ||
    date <= today
  )
    throw fail(400, "harvestDate must be a valid future date");
  data.harvestDate = parsed;

  const crop = await Crop.findById(checkId(body.cropId)).lean();
  const unchanged = current && String(current.cropId) === String(body.cropId);
  if (!crop || (!crop.isActive && !unchanged))
    throw fail(400, "Choose an active crop");
  return {
    ...data,
    cropId: crop._id,
    cropName: crop.name,
    category: crop.category,
  };
}

async function createBatch(user, body) {
  const data = await cleanInput(body);
  return Batch.create({
    ...data,
    availableKg: data.totalKg,
    status: "open",
    operatorName: user.name,
    operatorEmail: user.email,
    farmName: user.farmName,
  });
}

async function updateBatch(user, id, body) {
  const current = await ownBatch(user, id);
  if (current.status !== "open")
    throw fail(409, "Only open batches can be edited");
  const data = await cleanInput(body, current);

  const sold = { $subtract: ["$totalKg", "$availableKg"] };
  const set = Object.fromEntries(
    Object.entries(data).map(([k, v]) => [k, { $literal: v }]),
  );
  set.availableKg = { $subtract: [data.totalKg, sold] };
  // One conditional update, so a payment arriving now cannot be overwritten
  const result = await Batch.updateOne(
    { _id: current._id, status: "open", $expr: { $lte: [sold, data.totalKg] } },
    [{ $set: set }],
    { updatePipeline: true },
  );
  if (!result.matchedCount)
    throw fail(
      409,
      "totalKg is below the kg already sold, or the batch is no longer open",
    );
  return Batch.findById(current._id).lean();
}

async function deleteBatch(user, id) {
  await transaction(async (session) => {
    const batch = await ownBatch(user, id, session);
    if (
      await Order.exists({ batchId: batch._id, ...blocksDelete() }).session(
        session,
      )
    )
      throw fail(409, "This batch has confirmed or paid orders");
    await Order.updateMany(
      { batchId: batch._id, status: "pending" },
      { status: "cancelled" },
      { session },
    );
    await Batch.deleteOne({ _id: batch._id }, { session });
  });
}

async function changeStatus(user, id, next) {
  const from = {
    dispatched: "open",
    delivered: "dispatched",
    cancelled: "open",
  };
  if (!Object.hasOwn(from, next)) throw fail(400, "Invalid status");

  await transaction(async (session) => {
    const batch = await ownBatch(user, id, session);
    const result = await Batch.updateOne(
      { _id: batch._id, status: from[next] },
      { status: next },
      { session },
    );
    if (!result.matchedCount) throw fail(409, `Batch must be ${from[next]}`);

    const move = (filter, update) =>
      Order.updateMany({ batchId: batch._id, ...filter }, update, { session });
    if (next === "dispatched") {
      await move({ status: "confirmed" }, { status: "dispatched" });
      await move({ status: "pending" }, { status: "cancelled" });
    } else if (next === "delivered") {
      await move({ status: "dispatched" }, { status: "delivered" });
    } else {
      await move(
        { paymentStatus: "paid" },
        { paymentStatus: "refund_pending" },
      );
      await move(
        { status: { $in: ["pending", "confirmed"] } },
        { status: "cancelled" },
      );
    }
  });
  return { status: next };
}

async function getBatchOrders(user, id) {
  const batch = await ownBatch(user, id);
  const [orders, total] = await Promise.all([
    Order.find({ batchId: batch._id }).sort("-createdAt").lean(),
    revenue({ batchId: batch._id }),
  ]);
  return {
    summary: {
      totalOrders: orders.length,
      kgSold: orders
        .filter((o) => SOLD.includes(o.status))
        .reduce((n, o) => n + o.quantityKg, 0),
      kgLeft: batch.availableKg,
      revenue: total,
    },
    orders: orders.map((o) => ({
      _id: o._id,
      buyerName: o.buyerName,
      phone: o.buyerPhone,
      district: o.deliveryDistrict,
      address: o.deliveryAddress,
      quantityKg: o.quantityKg,
      amount: o.totalAmount,
      status: o.status,
      paymentStatus: o.paymentStatus,
    })),
  };
}

const PROFILE_FIELDS =
  "name email image phone district address farmName isVerified";

async function getProfile(user) {
  const profile = await User.findById(user._id).select(PROFILE_FIELDS).lean();
  if (!profile) throw fail(404, "Profile not found");
  return profile;
}

async function updateProfile(user, body) {
  const data = {};

  // Only the fields that were sent are updated
  for (const key of ["name", "farmName", "phone", "district", "address"]) {
    if (body[key] === undefined) continue;
    data[key] = String(body[key]).trim();
    if (!data[key]) throw fail(400, `${key} cannot be empty`);
  }

  if (body.image && body.image !== user.image) {
    if (!String(body.image).startsWith("https://i.ibb.co/"))
      throw fail(400, "Invalid image URL");
    data.image = body.image;
  }

  if (!Object.keys(data).length) throw fail(400, "Nothing to update");

  const profile = await User.findByIdAndUpdate(
    user._id,
    { $set: data },
    { new: true },
  )
    .select(PROFILE_FIELDS)
    .lean();

  if (!profile) throw fail(404, "Profile not found");
  return profile;
}

module.exports = {
  fail,
  getStats,
  getActiveCrops,
  listBatches,
  createBatch,
  updateBatch,
  deleteBatch,
  changeStatus,
  getBatchOrders,
  getProfile,
  updateProfile,
};
