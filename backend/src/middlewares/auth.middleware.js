const { User } = require("../modules/operator/operator.model.js");

const requireAuth = async (req, res, next) => {
  try {
    const { fromNodeHeaders } = await import("better-auth/node");
    const { auth: authPromise } = await import("../config/auth.js");
    const auth = await authPromise;

    const session = await auth.api.getSession({
      headers: fromNodeHeaders(req.headers),
    });

    if (!session) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized access",
      });
    }

    req.user = session.user;
    req.session = session.session;

    next();
  } catch (error) {
    next(error);
  }
};

const requireOperator = async (req, res, next) => {
  try {
    const { fromNodeHeaders } = await import("better-auth/node");
    const { auth: authPromise } = await import("../config/auth.js");
    const auth = await authPromise;

    const session = await auth.api.getSession({
      headers: fromNodeHeaders(req.headers),
    });

    if (!session) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized access",
      });
    }

    // role, farmName ও isVerified প্রতিবার ডেটাবেস থেকে পড়া হয়
    const user = await User.findOne({ email: session.user.email }).lean();

    if (user?.role !== "operator") {
      return res.status(403).json({
        success: false,
        message: "Operators only",
      });
    }

    req.user = user;
    req.session = session.session;

    next();
  } catch (error) {
    next(error);
  }
};

const requireBuyer = async (req, res, next) => {
  try {
    const { fromNodeHeaders } = await import("better-auth/node");
    const { auth: authPromise } = await import("../config/auth.js");
    const auth = await authPromise;

    const session = await auth.api.getSession({
      headers: fromNodeHeaders(req.headers),
    });

    if (!session) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized access",
      });
    }

    const user = await User.findOne({ email: session.user.email }).lean();

    if (user?.role !== "user") {
      return res.status(403).json({
        success: false,
        message: "Only buyers can place orders",
      });
    }

    req.user = session.user;
    req.session = session.session;

    next();
  } catch (error) {
    next(error);
  }
};

module.exports = {
  requireAuth,
  requireOperator,
  requireBuyer,
};
