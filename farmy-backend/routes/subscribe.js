const express = require("express");
const router = express.Router();
const Subscriber = require("../models/subscriber");

// POST /api/subscribe
router.post("/", async (req, res) => {
  const { email } = req.body;
  if (!email.includes("@"))
    return res.status(400).json({ message: "Invalid email" });

  const existing = await Subscriber.findOne({ email });
  if (existing) return res.status(409).json({ message: "Already subscribed" });

  await Subscriber.create({ email });
  res.json({ message: "Subscribed successfully!" });
});

// GET /api/subscribe/admin
router.get("/admin", (req, res) => {
  const token = req.headers.authorization;
  if (token !== process.env.ADMIN_SECRET) {
    return res.status(403).json({ message: "Forbidden" });
  }

  Subscriber.find().then((data) => res.json(data));
});

module.exports = router;
