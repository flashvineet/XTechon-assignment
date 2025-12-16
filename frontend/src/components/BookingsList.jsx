import React from 'react';
import { useApp } from '../context/AppContext';
import { downloadTicket } from '../services/api';
import '../styles/BookingsList.css';

function BookingsList() {
  const { state } = useApp();

  const handleDownload = async (pnr) => {
    try {
      await downloadTicket(pnr);
    } catch (error) {
      alert('Error downloading ticket: ' + error.message);
    }
  };

  if (state.bookings.length === 0) {
    return (
      <div className="empty-state">
        <p>No bookings yet. Book your first flight!</p>
      </div>
    );
  }

  return (
    <div className="bookings-section">
      <h2>My Bookings</h2>
      <div className="bookings-list">
        {state.bookings.map((booking) => (
          <div key={booking.pnr} className="booking-card">
            <div className="booking-header">
              <div>
                <h3>{booking.passenger_name}</h3>
                <p className="pnr">PNR: {booking.pnr}</p>
              </div>
              <div className="booking-status">Confirmed</div>
            </div>

            <div className="booking-details">
              <div className="detail-row">
                <span className="label">Flight:</span>
                <span className="value">{booking.flight_id} - {booking.airline}</span>
              </div>
              <div className="detail-row">
                <span className="label">Route:</span>
                <span className="value">
                  {booking.departure_city} → {booking.arrival_city}
                </span>
              </div>
              <div className="detail-row">
                <span className="label">Amount Paid:</span>
                <span className="value amount">
                  ₹{booking.amount_paid.toLocaleString()}
                </span>
              </div>
              <div className="detail-row">
                <span className="label">Booking Date:</span>
                <span className="value">
                  {new Date(booking.booking_date).toLocaleString()}
                </span>
              </div>
            </div>

            <button 
              className="btn btn-secondary"
              onClick={() => handleDownload(booking.pnr)}
            >
              Download Ticket
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BookingsList;