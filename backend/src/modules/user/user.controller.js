const service = require("./user.service.js");

const handle = (fn) => async (req, res, next) => {
  try {
    res.json(await fn(req));
  } catch (err) {
    next(err);
  }
};

exports.stats = handle((req) => service.getStats(req.user));
exports.orders = handle((req) => service.getOrders(req.user, req.query.status));
exports.payments = handle((req) => service.getPayments(req.user));
exports.profile = handle((req) => service.getProfile(req.user));
exports.updateProfile = handle((req) =>
  service.updateProfile(req.user, req.body),
);
