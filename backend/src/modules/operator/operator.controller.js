const service = require("./operator.service");

const handle =
  (fn, code = 200) =>
  async (req, res, next) => {
    try {
      res.status(code).json(await fn(req));
    } catch (err) {
      next(err);
    }
  };

exports.me = handle(({ user }) => ({
  name: user.name,
  email: user.email,
  farmName: user.farmName,
  isVerified: !!user.isVerified,
}));
exports.stats = handle((req) => service.getStats(req.user));
exports.crops = handle(() => service.getActiveCrops());
exports.list = handle((req) => service.listBatches(req.user));
exports.create = handle(
  (req) => service.createBatch(req.user, req.body || {}),
  201,
);
exports.update = handle((req) =>
  service.updateBatch(req.user, req.params.id, req.body || {}),
);
exports.remove = handle(async (req) => {
  await service.deleteBatch(req.user, req.params.id);
  return { message: "Batch deleted" };
});
exports.status = handle((req) =>
  service.changeStatus(req.user, req.params.id, req.body?.status),
);
exports.orders = handle((req) =>
  service.getBatchOrders(req.user, req.params.id),
);

exports.profile = handle((req) => service.getProfile(req.user));

exports.updateProfile = handle((req) =>
  service.updateProfile(req.user, req.body || {}),
);
