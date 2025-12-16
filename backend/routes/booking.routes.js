const express = require("express");
const Flight = require("../models/Flight");
const Wallet = require("../models/Wallet");
const Booking = require("../models/Booking");
const BookingAttempt = require("../models/BookingAttempt");
const generatePNR = require("../utils/generatePNR");
const generateTicket = require("../utils/generateTicket");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { user_id, flight_id, passenger_name } = req.body;

    const flight = await Flight.findOne({ flight_id });
    if (!flight) {
      return res.status(404).json({ message: "Flight not found" });
    }

    // save booking attempt
    await BookingAttempt.create({ user_id, flight_id });

    const fiveMinAgo = new Date(Date.now() - 5 * 60 * 1000);
    const tenMinAgo = new Date(Date.now() - 10 * 60 * 1000);

    const attempts = await BookingAttempt.countDocuments({
      user_id,
      flight_id,
      created_at: { $gte: fiveMinAgo }
    });

    if (attempts >= 3) {
      flight.current_price = Math.round(flight.base_price * 1.1);
    }

    // reset price if no attempts by this user in last 10 mins
    const recentAttempt = await BookingAttempt.findOne({
      user_id,
      flight_id,
      created_at: { $gte: tenMinAgo }
    });

    if (!recentAttempt) {
      flight.current_price = flight.base_price;
    }

    await flight.save();

    // wallet handling
    let wallet = await Wallet.findOne({ user_id });
    if (!wallet) {
      wallet = await Wallet.create({ user_id });
    }

    if (wallet.balance < flight.current_price) {
      return res
        .status(400)
        .json({ message: "Insufficient wallet balance" });
    }

    wallet.balance -= flight.current_price;
    await wallet.save();

    const pnr = generatePNR();
    const pdfPath = await generateTicket({
      passenger_name,
      flight,
      price: flight.current_price,
      pnr
    });

    const booking = await Booking.create({
      user_id,
      passenger_name,
      flight,
      final_price: flight.current_price,
      pnr,
      pdf_path: pdfPath
    });

    res.json({
      message: "Booking successful",
      booking
    });
  } catch (err) {
    res.status(500).json({ message: "Booking failed" });
  }
});

module.exports = router;
