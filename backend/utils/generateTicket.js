const PDFDocument = require("pdfkit");
const fs = require("fs");

module.exports = ({ passenger_name, flight, price, pnr }) => {
  return new Promise((resolve) => {
    const doc = new PDFDocument();
    const path = `tickets/${pnr}.pdf`;

    doc.pipe(fs.createWriteStream(path));
    doc.fontSize(14).text(`PNR: ${pnr}`);
    doc.text(`Passenger: ${passenger_name}`);
    doc.text(`Flight: ${flight.airline} (${flight.flight_id})`);
    doc.text(`Route: ${flight.departure_city} → ${flight.arrival_city}`);
    doc.text(`Price Paid: ₹${price}`);
    doc.text(`Date: ${new Date().toLocaleString()}`);
    doc.end();

    resolve(path);
  });
};
