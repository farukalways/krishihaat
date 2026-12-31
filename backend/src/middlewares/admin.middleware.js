const { User } = require("../modules/operator/operator.model.js");

const requireAdmin = async (req, res, next) => {
  try {
    const { fromNodeHeaders } = await import("better-auth/node");
    const { auth: authPromise } = await import("../config/auth.js");
    const auth = await authPromise;

    const session = await auth.api.getSession({
      headers: fromNodeHeaders(req.headers),
    });
    if (!session) {
      return res
        .status(401)
        .json({ success: false, message: "Unauthorized access" });
    }

    const user = await User.findOne({ email: session.user.email }).lean();
    if (user?.role !== "admin") {
      return res.status(403).json({ success: false, message: "Admins only" });
    }

    req.user = user;
    req.session = session.session;
    next();
  } catch (error) {
    next(error);
  }
};

module.exports = { requireAdmin };
