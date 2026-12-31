const service = require("./admin.service.js");

const handle = (fn, code = 200) => async (req, res, next) => {
  try {
    res.status(code).json(await fn(req));
  } catch (err) {
    next(err);
  }
};

exports.stats = handle(() => service.getStats());
exports.crops = handle(() => service.getCrops());
exports.createCrop = handle((req) => service.createCrop(req.body || {}), 201);
exports.updateCrop = handle((req) => service.updateCrop(req.params.id, req.body || {}));
exports.deleteCrop = handle(async (req) => {
  await service.deleteCrop(req.params.id);
  return { message: "Crop deleted" };
});
exports.users = handle((req) => service.getUsers(req.query.role));
exports.verify = handle((req) => service.setVerified(req.params.id, req.body?.isVerified));
exports.batches = handle((req) => service.getBatches(req.query.status));
exports.transactions = handle((req) => service.getTransactions(req.query.status));
exports.profile = handle((req) => service.getProfile(req.user));
exports.updateProfile = handle((req) => service.updateProfile(req.user, req.body || {}));
