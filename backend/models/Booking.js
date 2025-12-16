const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  user_id: String,
  passenger_name: String,
  flight: Object,
  final_price: Number,
  pnr: String,
  pdf_path: String,
  booked_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Booking", bookingSchema);
