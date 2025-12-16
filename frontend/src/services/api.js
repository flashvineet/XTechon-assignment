const API_BASE = "http://localhost:5000/api";
const USER_ID = "user1";

export async function fetchWallet() {
  const res = await fetch(`${API_BASE}/wallet/${USER_ID}`);
  if (!res.ok) throw new Error("Failed to fetch wallet");
  return res.json();
}

export async function searchFlights({ departure, arrival }) {
  const res = await fetch(
    `${API_BASE}/flights?from=${departure}&to=${arrival}`
  );

  if (!res.ok) throw new Error("Failed to fetch flights");
  return res.json(); 
}

export async function bookFlight(flight_id, passenger_name) {
  const res = await fetch(`${API_BASE}/book`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      user_id: USER_ID,
      flight_id,
      passenger_name
    })
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message || "Booking failed");
  }

  return res.json();
}

export async function fetchBookings() {
  return { bookings: [] };
}

export async function downloadTicket(pnr) {
  const res = await fetch(`http://localhost:5000/tickets/${pnr}.pdf`);
  if (!res.ok) throw new Error("Failed to download ticket");

  const blob = await res.blob();
  const url = window.URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = `ticket_${pnr}.pdf`;
  a.click();

  window.URL.revokeObjectURL(url);
}
