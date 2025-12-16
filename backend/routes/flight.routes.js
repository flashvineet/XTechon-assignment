const express = require("express");
const Flight = require("../models/Flight");

const router = express.Router();

router.get("/", async (req, res) => {
  const { from, to } = req.query;

  const flights = await Flight.find({
    departure_city: { $regex: new RegExp(`^${from}$`, "i") },
    arrival_city: { $regex: new RegExp(`^${to}$`, "i") }
  }).limit(10);

  res.json(flights);
});

module.exports = router;
