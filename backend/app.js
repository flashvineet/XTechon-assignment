const express = require("express");
const connectDB = require("./config/db");
require("dotenv").config();


const app = express();
connectDB();

const cors = require("cors");

app.use(cors());

app.use(express.json());

app.use("/api/flights", require("./routes/flight.routes"));
app.use("/api/book", require("./routes/booking.routes"));
app.use("/api/wallet", require("./routes/wallet.routes"));

module.exports = app;
