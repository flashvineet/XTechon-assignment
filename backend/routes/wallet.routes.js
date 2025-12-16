const express = require("express");
const Wallet = require("../models/Wallet");

const router = express.Router();


router.get("/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    let wallet = await Wallet.findOne({ user_id: userId });

    // create wallet if not exists (first-time user)
    if (!wallet) {
      wallet = await Wallet.create({ user_id: userId });
    }

    res.json({
      user_id: wallet.user_id,
      balance: wallet.balance
    });
  } catch (err) {
    res.status(500).json({ message: "Unable to fetch wallet" });
  }
});


router.post("/add", async (req, res) => {
  try {
    const { user_id, amount } = req.body;

    if (amount <= 0) {
      return res.status(400).json({ message: "Invalid amount" });
    }

    const wallet = await Wallet.findOneAndUpdate(
      { user_id },
      { $inc: { balance: amount } },
      { new: true, upsert: true }
    );

    res.json({
      message: "Wallet updated",
      balance: wallet.balance
    });
  } catch (err) {
    res.status(500).json({ message: "Wallet update failed" });
  }
});

module.exports = router;
