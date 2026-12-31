const mongoose = require("mongoose");

const { User } = require("../user/user.model.js");
// const { Order } = require("../order/order.model.js");
const { Payment } = require("../payment/payment.model.js");
const { Crop, Batch } = require("./admin.model.js");

const CATEGORIES = [
  "Fruit",
  "Vegetable",
  "Rice & Grain",
  "Fish",
  "Honey & Dairy",
  "Spice",
];
const fail = (status, message) => Object.assign(new Error(message), { status });
const checkId = (id) => {
  if (!mongoose.isValidObjectId(id)) throw fail(404, "Not found");
  return id;
};
const found = (doc) => {
  if (!doc) throw fail(404, "Not found");
  return doc;
};

// Refund Pending অর্ডারের পেমেন্ট revenue-তে ধরা হয় না
const validRevenue = [
  { $match: { status: "VALID" } },
  {
    $lookup: {
      from: "orders",
      localField: "orderId",
      foreignField: "_id",
      as: "order",
    },
  },
  { $match: { "order.paymentStatus": { $ne: "refund_pending" } } },
];

async function totalRevenue() {
  const [row] = await Payment.aggregate([
    ...validRevenue,
    { $group: { _id: null, total: { $sum: "$amount" } } },
  ]);
  return row?.total || 0;
}

async function getStats() {
  const [
    totalUsers,
    totalOperators,
    pendingOperators,
    totalBatches,
    revenue,
    revenueByCategory,
  ] = await Promise.all([
    User.countDocuments(),
    User.countDocuments({ role: "operator" }),
    User.countDocuments({ role: "operator", isVerified: { $ne: true } }),
    Batch.countDocuments(),
    totalRevenue(),
    Payment.aggregate([
      ...validRevenue,
      {
        $lookup: {
          from: "batches",
          localField: "batchId",
          foreignField: "_id",
          as: "batch",
        },
      },
      {
        $group: {
          _id: { $ifNull: [{ $arrayElemAt: ["$batch.category", 0] }, "Other"] },
          revenue: { $sum: "$amount" },
        },
      },
      { $project: { _id: 0, category: "$_id", revenue: 1 } },
      { $sort: { revenue: -1 } },
    ]),
  ]);
  return {
    totalUsers,
    totalOperators,
    pendingOperators,
    totalBatches,
    totalRevenue: revenue,
    revenueByCategory,
  };
}

const getCrops = () => Crop.find().sort("name").lean();

function cropData(body, partial) {
  const data = {};
  for (const key of ["name", "category", "image", "season", "description"]) {
    if (partial && body[key] === undefined) continue;
    data[key] = String(body[key] ?? "").trim();
    if (!data[key]) throw fail(400, `${key} is required`);
  }
  if (data.category && !CATEGORIES.includes(data.category))
    throw fail(400, "Invalid category");
  if (data.image && !data.image.startsWith("https://"))
    throw fail(400, "Invalid image URL");
  if (body.isActive !== undefined) {
    if (typeof body.isActive !== "boolean")
      throw fail(400, "isActive must be true or false");
    data.isActive = body.isActive;
  }
  return data;
}

const duplicate = (err) => {
  throw err.code === 11000
    ? fail(409, "A crop with this name already exists")
    : err;
};

const createCrop = (body) => Crop.create(cropData(body)).catch(duplicate);

async function updateCrop(id, body) {
  const crop = await Crop.findByIdAndUpdate(
    checkId(id),
    { $set: cropData(body, true) },
    { new: true },
  )
    .lean()
    .catch(duplicate);
  return found(crop);
}

async function deleteCrop(id) {
  if (await Batch.exists({ cropId: checkId(id) }))
    throw fail(409, "This crop is used by a batch. Deactivate it instead.");
  found(await Crop.findByIdAndDelete(id));
}

const USER_FIELDS =
  "name email image role district phone address isVerified createdAt";

function getUsers(role) {
  const filter = ["user", "operator", "admin"].includes(role) ? { role } : {};
  return User.find(filter).select(USER_FIELDS).sort("-createdAt").lean();
}

async function setVerified(id, isVerified) {
  if (typeof isVerified !== "boolean")
    throw fail(400, "isVerified must be true or false");
  const user = await User.findOneAndUpdate(
    { _id: checkId(id), role: "operator" },
    { $set: { isVerified } },
    { new: true },
  )
    .select(USER_FIELDS)
    .lean();
  return found(user);
}

function getBatches(status) {
  const filter = ["open", "dispatched", "delivered", "cancelled"].includes(
    status,
  )
    ? { status }
    : {};
  return Batch.find(filter).sort("-createdAt").lean();
}

async function getTransactions(status) {
  const filter = ["VALID", "FAILED", "CANCELLED"].includes(status)
    ? { status }
    : {};
  const [revenue, transactions] = await Promise.all([
    totalRevenue(),
    Payment.find(filter).sort("-createdAt").lean(),
  ]);
  return { totalRevenue: revenue, transactions };
}

const getProfile = async (user) =>
  found(await User.findById(user._id).select(USER_FIELDS).lean());

async function updateProfile(user, body) {
  const data = {};
  for (const key of ["name", "phone", "district", "address", "image"]) {
    if (body[key] === undefined) continue;
    data[key] = String(body[key]).trim();
    if (!data[key]) throw fail(400, `${key} cannot be empty`);
  }
  if (
    data.image &&
    data.image !== user.image &&
    !data.image.startsWith("https://")
  )
    throw fail(400, "Invalid image URL");
  if (!Object.keys(data).length) throw fail(400, "Nothing to update");
  await User.updateOne({ _id: user._id }, { $set: data });
  return getProfile(user);
}

module.exports = {
  getStats,
  getCrops,
  createCrop,
  updateCrop,
  deleteCrop,
  getUsers,
  setVerified,
  getBatches,
  getTransactions,
  getProfile,
  updateProfile,
};
