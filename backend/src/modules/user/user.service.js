// const { Order, Payment, User } = require("./user.model.js");

const { User } = require("./user.model.js");
const { Order } = require("../order/order.model.js");
const { Payment } = require("../payment/payment.model.js");

const STATUSES = [
  "confirmed",
  "dispatched",
  "delivered",
  "cancelled",
  "failed",
];

async function getStats({ email }) {
  const [totalOrders, activeOrders, [kg], [spent]] = await Promise.all([
    Order.countDocuments({ buyerEmail: email }),
    Order.countDocuments({
      buyerEmail: email,
      status: { $in: ["confirmed", "dispatched"] },
    }),
    Order.aggregate([
      {
        $match: {
          buyerEmail: email,
          status: { $in: ["confirmed", "dispatched", "delivered"] },
        },
      },
      { $group: { _id: null, total: { $sum: "$quantityKg" } } },
    ]),
    // Refund Pending অর্ডারের টাকা খরচ হিসেবে ধরা হয় না
    Payment.aggregate([
      { $match: { buyerEmail: email, status: "VALID" } },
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
    ]),
  ]);
  return {
    totalOrders,
    activeOrders,
    totalKg: kg?.total || 0,
    totalSpent: spent?.total || 0,
  };
}

function getOrders({ email }, status) {
  const filter = { buyerEmail: email };
  if (STATUSES.includes(status)) filter.status = status;
  return Order.find(filter)
    .select(
      "image batchTitle farmName quantityKg totalAmount harvestDate status paymentStatus",
    )
    .sort("-createdAt")
    .lean();
}

function getPayments({ email }) {
  return Payment.aggregate([
    { $match: { buyerEmail: email } },
    { $sort: { createdAt: -1 } },
    {
      $lookup: {
        from: "orders",
        localField: "orderId",
        foreignField: "_id",
        as: "order",
      },
    },
    {
      $project: {
        cropName: 1,
        amount: 1,
        tranId: 1,
        cardType: 1,
        status: 1,
        createdAt: 1,
        batchTitle: { $arrayElemAt: ["$order.batchTitle", 0] },
      },
    },
  ]);
}

async function getProfile(user) {
  const profile = await User.findById(user._id)
    .select("name email image role phone district address createdAt")
    .lean();

  if (!profile) {
    throw Object.assign(new Error("Profile not found"), { status: 404 });
  }

  return profile;
}

async function updateProfile(user, body) {
  const data = {};
  for (const key of ["phone", "district", "address"]) {
    data[key] = String(body[key] ?? "").trim();
    if (!data[key]) {
      throw Object.assign(new Error(`${key} is required`), { status: 400 });
    }
  }
  await User.updateOne({ _id: user._id }, { $set: data });
  return getProfile(user);
}

module.exports = {
  getStats,
  getOrders,
  getPayments,
  getProfile,
  updateProfile,
};
