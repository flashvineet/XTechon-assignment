import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { searchFlights } from '../services/api';
import FlightCard from './FlightCard';
import BookingModal from './BookingModal';
import '../styles/SearchFlights.css';

function SearchFlights() {
  const { state, dispatch } = useApp();
  const [searchParams, setSearchParams] = useState({ departure: '', arrival: '' });
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [sortBy, setSortBy] = useState('price');
  const [filterAirline, setFilterAirline] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const data = await searchFlights(searchParams);
      dispatch({ type: 'SET_FLIGHTS', payload: data });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
    }
  };

  const getFilteredFlights = () => {
    let filtered = [...state.flights];
    
    if (filterAirline) {
      filtered = filtered.filter(f => 
        f.airline.toLowerCase().includes(filterAirline.toLowerCase())
      );
    }

    filtered.sort((a, b) => {
      if (sortBy === 'price') return a.current_price - b.current_price;
      if (sortBy === 'airline') return a.airline.localeCompare(b.airline);
      return 0;
    });

    return filtered;
  };

  const filteredFlights = getFilteredFlights();
  const uniqueAirlines = [...new Set(state.flights.map(f => f.airline))];

  return (
    <div className="search-section">
      <div className="search-card">
        <h2>Search Flights</h2>
        <form onSubmit={handleSearch} className="search-form">
          <div className="form-row">
            <div className="form-group">
              <label>Departure City</label>
              <input
                type="text"
                placeholder="e.g., Delhi"
                value={searchParams.departure}
                onChange={(e) => setSearchParams({ ...searchParams, departure: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Arrival City</label>
              <input
                type="text"
                placeholder="e.g., Mumbai"
                value={searchParams.arrival}
                onChange={(e) => setSearchParams({ ...searchParams, arrival: e.target.value })}
              />
            </div>
          </div>
          <button type="submit" className="btn btn-primary">
            Search Flights
          </button>
        </form>
      </div>

      {state.flights.length > 0 && (
        <div className="filters-section">
          <div className="filter-group">
            <label>Sort By:</label>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="price">Price</option>
              <option value="airline">Airline</option>
            </select>
          </div>
          <div className="filter-group">
            <label>Filter Airline:</label>
            <select value={filterAirline} onChange={(e) => setFilterAirline(e.target.value)}>
              <option value="">All Airlines</option>
              {uniqueAirlines.map(airline => (
                <option key={airline} value={airline}>{airline}</option>
              ))}
            </select>
          </div>
        </div>
      )}

      {state.loading && <div className="loading">Loading flights...</div>}

      <div className="flights-grid">
        {filteredFlights.map((flight) => (
          <FlightCard 
            key={flight.flight_id} 
            flight={flight}
            onBook={setSelectedFlight}
          />
        ))}
      </div>

      {state.flights.length === 0 && !state.loading && (
        <div className="empty-state">
          <p>No flights found. Try searching for flights!</p>
        </div>
      )}

      {selectedFlight && (
        <BookingModal 
          flight={selectedFlight}
          onClose={() => setSelectedFlight(null)}
        />
      )}
    </div>
  );
}

export default SearchFlights;