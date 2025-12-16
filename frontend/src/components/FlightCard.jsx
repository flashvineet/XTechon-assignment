import React from 'react';
import '../styles/FlightCard.css';

function FlightCard({ flight, onBook }) {
  const surgePercentage = Math.round(
    ((flight.current_price - flight.base_price) / flight.base_price) * 100
  );

  return (
    <div className="flight-card">
      <div className="flight-header">
        <h3 className="airline">{flight.airline}</h3>
        <span className="flight-id">{flight.flight_id}</span>
      </div>
      
      <div className="flight-route">
        <div className="city">
          <div className="city-name">{flight.departure_city}</div>
          <div className="label">Departure</div>
        </div>
        <div className="route-icon">→</div>
        <div className="city">
          <div className="city-name">{flight.arrival_city}</div>
          <div className="label">Arrival</div>
        </div>
      </div>

      <div className="flight-pricing">
        {flight.current_price > flight.base_price && (
          <div className="surge-indicator">
            <span className="surge-badge">Surge Pricing Active</span>
            <div className="price-comparison">
              <span className="old-price">₹{flight.base_price}</span>
              <span className="surge-percent">+{surgePercentage}%</span>
            </div>
          </div>
        )}
        <div className="current-price">₹{flight.current_price.toLocaleString()}</div>
      </div>

      <button className="btn btn-book" onClick={() => onBook(flight)}>
        Book Now
      </button>
    </div>
  );
}

export default FlightCard;