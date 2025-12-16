# SkyBooker – Flight Booking System (Full Stack)

SkyBooker is a full‑stack flight booking application that allows users to search flights from a database, apply dynamic surge pricing, book tickets using an in‑app wallet, and download booking tickets as PDFs.
This project was built as a technical assignment to demonstrate end‑to‑end full‑stack development, clean architecture, and real‑world feature implementation.

## Features

* Flight search backed by MongoDB (no static JSON / no external APIs)
* Dynamic surge pricing based on repeated booking attempts
* In‑app wallet system with balance validation
* Flight booking with unique PNR generation
* PDF ticket generation after successful booking
* Booking history
* Responsive and clean UI

##Tech Stack
### Frontend
* React
* Context API
* CSS

### Backend
* Node.js
* Express.js
* MongoDB (Mongoose)


## Backend Setup
### Install dependencies
```bash
cd backend
npm install
```
### Environment Variables
Create a `.env` file inside the `backend` folder:
```env
MONGO_URI=mongodb://127.0.0.1:27017/flight_booking
PORT=5000
```
### Seed Flight Data (Required)
```bash
node seed/seedFlights.js
```
### Run Backend Server
```bash
npm start
```
Backend runs on:
```
http://localhost:5000
```


## Frontend Setup

### nstall dependencies
```bash
cd frontend
npm install
```
### Run Frontend
```bash
npm run dev
```
(or `npm start` if using Create React App)
Frontend runs on:
```
http://localhost:3000
```

