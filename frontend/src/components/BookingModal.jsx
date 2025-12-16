import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { bookFlight, fetchWallet } from '../services/api';
import '../styles/BookingModal.css';

function BookingModal({ flight, onClose }) {
  const { state, dispatch } = useApp();
  const [passengerName, setPassengerName] = useState('');
  const [loading, setLoading] = useState(false);

  const handleBooking = async () => {
    if (!passengerName.trim()) {
      alert('Please enter passenger name');
      return;
    }

    if (state.wallet.balance < flight.current_price) {
      alert('Insufficient wallet balance!');
      return;
    }

    setLoading(true);
    try {
      const data = await bookFlight(flight.flight_id, passengerName);
      alert('Booking successful! PNR: ' + data.booking.pnr);
      dispatch({ type: 'ADD_BOOKING', payload: data.booking });
      
      const walletData = await fetchWallet();
      dispatch({ type: 'SET_WALLET', payload: walletData });
      
      onClose();
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Book Flight</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        
        <div className="modal-body">
          <div className="booking-summary">
            <h3>{flight.airline}</h3>
            <p>{flight.departure_city} → {flight.arrival_city}</p>
            <p className="flight-id">{flight.flight_id}</p>
            <div className="price-display">
              <span>Total Amount:</span>
              <span className="price">₹{flight.current_price.toLocaleString()}</span>
            </div>
          </div>

          <div className="form-group">
            <label>Passenger Name *</label>
            <input
              type="text"
              placeholder="Enter full name"
              value={passengerName}
              onChange={(e) => setPassengerName(e.target.value)}
              autoFocus
            />
          </div>

          <div className="wallet-check">
            <p>Wallet Balance: ₹{state.wallet.balance?.toLocaleString()}</p>
            {state.wallet.balance < flight.current_price && (
              <p className="error">Insufficient balance!</p>
            )}
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button 
            className="btn btn-primary"
            onClick={handleBooking}
            disabled={loading || state.wallet.balance < flight.current_price}
          >
            {loading ? 'Booking...' : 'Confirm Booking'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default BookingModal;