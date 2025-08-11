const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const Cart = require("../models/cart");

// ✅ Middleware: JWT auth
function auth(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token)
    return res.status(401).json({ message: "Unauthorized - Token missing" });

  try {
    const user = jwt.verify(token, process.env.JWT_SECRET);
    req.user = user; // { id: ..., or _id: ... }
    next();
  } catch (err) {
    console.error("Token verify failed:", err);
    res.status(401).json({ message: "Invalid token" });
  }
}

// ✅ POST /api/cart/save
router.post("/save", auth, async (req, res) => {
  const { items } = req.body;

  console.log("🧾 Cart Save Request");
  console.log("Token User ID:", req.user?.id);
  console.log("Cart Items:", items);

  if (!items || items.length === 0) {
    return res.status(400).json({ message: "No items to save." });
  }

  try {
    const cart = new Cart({ userId: req.user.id, items });
    await cart.save();
    res.status(201).json({ message: "Cart saved successfully" });
  } catch (err) {
    console.error("❌ Error:", err.message);
    res.status(500).json({ message: "Error saving cart", error: err.message });
  }
});

module.exports = router;
