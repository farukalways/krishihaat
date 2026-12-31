const express = require("express");
const { requireAuth } = require("../../middlewares/auth.middleware.js");
const { ask } = require("./ai.service.js");

const router = express.Router();

router.post("/assistant", requireAuth, express.json(), async (req, res) => {
  const list = Array.isArray(req.body?.messages)
    ? req.body.messages.slice(-9)
    : [];
  const valid =
    list.length &&
    list.every(
      (m) =>
        typeof m?.content === "string" &&
        m.content.trim() &&
        m.content.length <= 4000,
    );
  if (!valid) return res.status(400).json({ message: "Invalid message" });

  try {
    res.json({ reply: await ask(req.user, list) });
  } catch (error) {
    console.error(error);
    res.status(502).json({ message: "Assistant is unavailable" });
  }
});

module.exports = { AiRoutes: router };
