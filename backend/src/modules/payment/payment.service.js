const { Payment } = require("./payment.model.js");

const getMyPaymentsFromDB = (buyer, query = {}) => {
  const page = Math.max(parseInt(query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(parseInt(query.limit, 10) || 10, 1), 50);

  return Payment.aggregate([
    // aggregate-এ schema-র lowercase কাজ করে না, তাই নিজে করতে হবে
    { $match: { buyerEmail: buyer.email.toLowerCase() } },
    { $sort: { createdAt: -1, _id: -1 } },
    { $skip: (page - 1) * limit },
    { $limit: limit },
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
        orderId: 1,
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
};

module.exports = { PaymentServices: { getMyPaymentsFromDB } };
