const express = require("express");
const { requireAuth } = require("../../middlewares/auth.middleware.js");
const c = require("./user.controller.js");
const { User } = require("./user.model.js");

const router = express.Router();

// role ডেটাবেস থেকে পড়া হয়; role না থাকলে 'user' ধরা হয়
async function onlyUser(req, res, next) {
  try {
    const user = await User.findOne({ email: req.user.email }).lean();
    if (!user || (user.role || "user") !== "user")
      return res.status(403).json({ message: "Users only" });
    req.user = user;
    next();
  } catch (err) {
    next(err);
  }
}

router.get("/stats", requireAuth, onlyUser, c.stats);
router.get("/orders", requireAuth, onlyUser, c.orders);
router.get("/payments", requireAuth, onlyUser, c.payments);
router.get("/profile", requireAuth, onlyUser, c.profile);
router.patch("/profile", requireAuth, onlyUser, c.updateProfile);

router.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "Something went wrong" });
});

module.exports = { UserRoutes: router };
