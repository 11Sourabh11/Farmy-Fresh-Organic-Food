// models/cart.js

const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, required: true },
  items: [{ type: String }],
  savedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Cart", cartSchema);
