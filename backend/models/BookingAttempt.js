const mongoose = require("mongoose");

const bookingAttemptSchema = new mongoose.Schema({
  user_id: String,
  flight_id: String,
  created_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model("BookingAttempt", bookingAttemptSchema);
