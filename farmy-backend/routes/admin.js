const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const Subscriber = require("../models/subscriber");

router.get("/subscribers", (req, res) => {
  const token = req.headers.authorization?.split(" ")[1];
  try {
    const decoded = jwt.verify(token, process.env.ADMIN_SECRET);
    if (!decoded.admin)
      return res.status(403).json({ message: "Not authorized" });

    Subscriber.find().then((data) => res.json(data));
  } catch {
    res.status(403).json({ message: "Invalid token" });
  }
});

module.exports = router;
