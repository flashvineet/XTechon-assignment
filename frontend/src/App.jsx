import React, { useState } from 'react';
import Header from './components/Header';
import SearchFlights from './components/SearchFlights';
import BookingsList from './components/BookingsList';
import './styles/App.css';

function App() {
  const [activeTab, setActiveTab] = useState('search');

  return (
    <div className="app-container">
      <Header />
      
      <nav className="tabs">
        <button 
          className={`tab ${activeTab === 'search' ? 'active' : ''}`}
          onClick={() => setActiveTab('search')}
        >
          Search Flights
        </button>
        <button 
          className={`tab ${activeTab === 'bookings' ? 'active' : ''}`}
          onClick={() => setActiveTab('bookings')}
        >
          My Bookings
        </button>
      </nav>

      <main className="main-content">
        {activeTab === 'search' && <SearchFlights />}
        {activeTab === 'bookings' && <BookingsList />}
      </main>
    </div>
  );
}

export default App;