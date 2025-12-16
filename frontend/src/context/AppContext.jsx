import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { fetchWallet, fetchBookings } from '../services/api';

const AppContext = createContext();

const initialState = {
  flights: [],
  bookings: [],
  wallet: { balance: 50000 },
  loading: false,
  error: null,
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_FLIGHTS':
      return { ...state, flights: action.payload, loading: false };
    case 'SET_BOOKINGS':
      return { ...state, bookings: action.payload };
    case 'SET_WALLET':
      return { ...state, wallet: action.payload };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'ADD_BOOKING':
      return { ...state, bookings: [action.payload, ...state.bookings] };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    try {
      const [walletData, bookingsData] = await Promise.all([
        fetchWallet(),
        fetchBookings()
      ]);
      dispatch({ type: 'SET_WALLET', payload: walletData });
      dispatch({ type: 'SET_BOOKINGS', payload: bookingsData.bookings || [] });
    } catch (error) {
      console.error('Error loading initial data:', error);
    }
  };

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}