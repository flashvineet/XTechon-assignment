const mongoose = require("mongoose");

const walletSchema = new mongoose.Schema({
  user_id: String,
  balance: { type: Number, default: 50000 }
});

module.exports = mongoose.model("Wallet", walletSchema);
