// Requires Node.js 22.12+
const { MongoClient } = require("mongodb");
const { DISTRICTS } = require("../modules/auth/auth.model");

const client = new MongoClient(process.env.MONGODB_URI);
const db = client.db();

const auth = Promise.all([
  import("better-auth"),
  import("better-auth/api"),
  import("better-auth/adapters/mongodb"),
]).then(([{ betterAuth }, { APIError }, { mongodbAdapter }]) => {
  const badRequest = (message) => new APIError("BAD_REQUEST", { message });

  return betterAuth({
    database: mongodbAdapter(db, { client }),
    secret: process.env.BETTER_AUTH_SECRET,
    baseURL: process.env.BETTER_AUTH_URL,
    trustedOrigins: [process.env.CLIENT_URL],
    advanced: {
      defaultCookieAttributes:
        process.env.NODE_ENV === "production"
          ? { sameSite: "none", secure: true }
          : { sameSite: "lax", secure: false },
    },
    emailAndPassword: {
      enabled: true,
    },
    user: {
      additionalFields: {
        role: { type: "string", defaultValue: "user", required: false },
        phone: { type: "string", required: false },
        district: { type: "string", required: false },
        address: { type: "string", required: false },
        farmName: { type: "string", required: false },
        isVerified: { type: "boolean", defaultValue: false, input: false },
      },
    },
    databaseHooks: {
      user: {
        create: {
          before: async (user) => {
            const role = user.role || "user";

            if (!["user", "operator"].includes(role)) {
              throw badRequest("Invalid role");
            }
            if (user.district && !DISTRICTS.includes(user.district)) {
              throw badRequest("Invalid district");
            }
            if (role === "operator" && !user.farmName) {
              throw badRequest("Farm name is required for operators");
            }

            return { data: { ...user, role, isVerified: false } };
          },
        },
        update: {
          before: async (data) => {
            if (data.role !== undefined) {
              throw badRequest("Role cannot be changed");
            }
            if (data.isVerified !== undefined) {
              throw badRequest("Verification status cannot be changed");
            }
            if (data.district && !DISTRICTS.includes(data.district)) {
              throw badRequest("Invalid district");
            }
            return { data };
          },
        },
      },
    },
  });
});

module.exports = { auth };
