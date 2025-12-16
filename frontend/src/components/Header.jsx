import React from 'react';
import { useApp } from '../context/AppContext';
import '../styles/Header.css';
import logo from "../assets/airline.png";

function Header() {
  const { state } = useApp();

  return (
    <header className="header">
      <div className="header-content">
        
        {/* Brand section */}
        <div className="brand">
          <img src={logo} alt="SkyBooker Logo" className="logo" />
          <h1 className="app-title">SkyBooker</h1>
        </div>

        {/* Wallet */}
        <div className="wallet-display">
          <span className="wallet-label">Wallet Balance:</span>
          <span className="wallet-amount">
            ₹{state.wallet.balance?.toLocaleString()}
          </span>
        </div>

      </div>
    </header>
  );
}

export default Header;
