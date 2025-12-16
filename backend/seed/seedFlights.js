require("dotenv").config();
const mongoose = require("mongoose");
const Flight = require("../models/Flight");

const flights = [
  {
    flight_id: "AI101",
    airline: "Air India",
    departure_city: "Delhi",
    arrival_city: "Mumbai",
    base_price: 2500,
    current_price: 2500
  },
  {
    flight_id: "AI102",
    airline: "IndiGo",
    departure_city: "Delhi",
    arrival_city: "Mumbai",
    base_price: 2200,
    current_price: 2200
  },
  {
    flight_id: "AI103",
    airline: "Vistara",
    departure_city: "Delhi",
    arrival_city: "Mumbai",
    base_price: 2800,
    current_price: 2800
  }
];

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Flight.deleteMany(); 
    await Flight.insertMany(flights);
    console.log("Flights seeded successfully");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
