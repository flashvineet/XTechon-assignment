const mongoose = require("mongoose");

const flightSchema = new mongoose.Schema({
  flight_id: { type: String, unique: true },
  airline: String,
  departure_city: String,
  arrival_city: String,
  base_price: Number,
  current_price: Number,
}, { timestamps: true });

module.exports = mongoose.model("Flight", flightSchema);
