import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

const rooms = [
  { id: 1, name: "Room 101", type: "General Ward",   price: 2500,  beds: 4, available: true,  image: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=400&q=80" },
  { id: 2, name: "Room 202", type: "Private Room",   price: 8000,  beds: 1, available: true,  image: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=400&q=80" },
  { id: 3, name: "Room 303", type: "ICU",            price: 15000, beds: 1, available: false, image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=400&q=80" },
  { id: 4, name: "Room 404", type: "Semi-Private",   price: 5000,  beds: 2, available: true,  image: "https://images.unsplash.com/photo-1504813184591-01572f98c85f?w=400&q=80" },
  { id: 5, name: "Room 505", type: "Deluxe Room",    price: 12000, beds: 1, available: true,  image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=400&q=80" },
  { id: 6, name: "Room 606", type: "General Ward",   price: 2500,  beds: 4, available: false, image: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=400&q=80" },
];

export default function RoomBooking() {
  const [patients, setPatients] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [formData, setFormData] = useState({ patient: "", checkIn: "", checkOut: "", notes: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/api/patients")
      .then(r => r.json()).then(d => setPatients(Array.isArray(d) ? d : []));
    const saved = JSON.parse(localStorage.getItem("roomBookings") || "[]");
    setBookings(saved);
  }, []);

  const handleBook = (room) => {
    setSelectedRoom(room);
    setShowForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const patient = patients.find(p => p._id === formData.patient);
    const newBooking = {
      id: Date.now(),
      room: selectedRoom,
      patient: patient?.name,
      checkIn: formData.checkIn,
      checkOut: formData.checkOut,
      notes: formData.notes,
      status: "Active"
    };
    const updated = [...bookings, newBooking];
    setBookings(updated);
    localStorage.setItem("roomBookings", JSON.stringify(updated));
    setMessage(`✅ ${selectedRoom.name} booked for ${patient?.name}!`);
    setShowForm(false);
    setFormData({ patient: "", checkIn: "", checkOut: "", notes: "" });
    setTimeout(() => setMessage(""), 3000);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="bg-rooms" style={{ fontFamily: "sans-serif", minHeight: "100vh" }}>
      <Navbar onLogout={handleLogout} />
      <div style={{ padding: "1.5rem" }}>

        <div style={{ display: "flex", justifyContent: "space-between",
            alignItems: "center", marginBottom: "1.5rem" }}>
          <h2 style={{ fontSize: 20, fontWeight: 700 }}>🛏️ Room Booking</h2>
        </div>

        {message && (
          <div style={{ background: "#dcfce7", color: "#166534", padding: "12px 16px",
              borderRadius: 8, marginBottom: "1rem", fontWeight: 500 }}>
            {message}
          </div>
        )}

        {/* Room Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginBottom: "2rem" }}>
          {rooms.map((room) => (
            <div key={room.id} style={{ background: "white", borderRadius: 12,
                border: "1px solid #e5e7eb", overflow: "hidden",
                opacity: room.available ? 1 : 0.7 }}>
              <img src={room.image} alt={room.name}
                style={{ width: "100%", height: 160, objectFit: "cover" }} />
              <div style={{ padding: "1rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>{room.name}</div>
                  <span style={{
                    fontSize: 11, padding: "2px 10px", borderRadius: 999, fontWeight: 600,
                    background: room.available ? "#dcfce7" : "#fee2e2",
                    color: room.available ? "#166534" : "#991b1b"
                  }}>{room.available ? "Available" : "Occupied"}</span>
                </div>
                <div style={{ fontSize: 13, color: "#6b7280", marginBottom: 4 }}>🏥 {room.type}</div>
                <div style={{ fontSize: 13, color: "#6b7280", marginBottom: 4 }}>🛏️ {room.beds} Bed(s)</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#2563eb", marginBottom: 12 }}>
                  Rs. {room.price.toLocaleString()}/day
                </div>
                <button onClick={() => handleBook(room)} disabled={!room.available}
                  style={{ width: "100%", padding: "8px", fontSize: 13, fontWeight: 600,
                    background: room.available ? "#2563eb" : "#e5e7eb",
                    color: room.available ? "white" : "#9ca3af",
                    border: "none", borderRadius: 8,
                    cursor: room.available ? "pointer" : "not-allowed" }}>
                  {room.available ? "Book Room" : "Not Available"}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Booking Form */}
        {showForm && selectedRoom && (
          <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
              background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center",
              justifyContent: "center", zIndex: 1000 }}>
            <div style={{ background: "white", borderRadius: 16, padding: "2rem",
                width: "100%", maxWidth: 480, boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }}>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: "1.5rem" }}>
                Book {selectedRoom.name} — {selectedRoom.type}
              </h3>
              <form onSubmit={handleSubmit}>
                <select value={formData.patient}
                  onChange={e => setFormData({...formData, patient: e.target.value})} required
                  style={{ width: "100%", padding: "10px 14px", border: "1px solid #d1d5db",
                    borderRadius: 8, fontSize: 14, marginBottom: 12 }}>
                  <option value="">Select Patient</option>
                  {patients.map(p => <option key={p._id} value={p._id}>{p.name}</option>)}
                </select>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
                  <div>
                    <label style={{ fontSize: 12, color: "#6b7280" }}>Check In</label>
                    <input type="date" value={formData.checkIn}
                      onChange={e => setFormData({...formData, checkIn: e.target.value})} required
                      style={{ width: "100%", padding: "10px 14px", border: "1px solid #d1d5db",
                        borderRadius: 8, fontSize: 14, boxSizing: "border-box" }} />
                  </div>
                  <div>
                    <label style={{ fontSize: 12, color: "#6b7280" }}>Check Out</label>
                    <input type="date" value={formData.checkOut}
                      onChange={e => setFormData({...formData, checkOut: e.target.value})} required
                      style={{ width: "100%", padding: "10px 14px", border: "1px solid #d1d5db",
                        borderRadius: 8, fontSize: 14, boxSizing: "border-box" }} />
                  </div>
                </div>
                <textarea value={formData.notes} placeholder="Special notes (optional)"
                  onChange={e => setFormData({...formData, notes: e.target.value})} rows={3}
                  style={{ width: "100%", padding: "10px 14px", border: "1px solid #d1d5db",
                    borderRadius: 8, fontSize: 14, marginBottom: 16, boxSizing: "border-box" }} />
                <div style={{ display: "flex", gap: 12 }}>
                  <button type="submit"
                    style={{ flex: 1, padding: "10px", background: "#2563eb", color: "white",
                      border: "none", borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: "pointer" }}>
                    Confirm Booking
                  </button>
                  <button type="button" onClick={() => setShowForm(false)}
                    style={{ flex: 1, padding: "10px", background: "#f3f4f6", color: "#374151",
                      border: "none", borderRadius: 8, fontSize: 14, cursor: "pointer" }}>
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Current Bookings */}
        {bookings.length > 0 && (
          <div style={{ background: "white", border: "1px solid #e5e7eb", borderRadius: 12, overflow: "hidden" }}>
            <div style={{ padding: "1rem 1.25rem", fontWeight: 600, fontSize: 14,
                borderBottom: "1px solid #e5e7eb" }}>Current Bookings</div>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "#f9fafb" }}>
                  {["Room", "Type", "Patient", "Check In", "Check Out", "Price/day", "Status"].map((h, i) => (
                    <th key={i} style={{ padding: "12px 16px", textAlign: "left",
                        fontSize: 13, fontWeight: 600, color: "#6b7280" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {bookings.map((b, i) => (
                  <tr key={i} style={{ borderTop: "1px solid #f3f4f6" }}>
                    <td style={{ padding: "12px 16px", fontSize: 13, fontWeight: 500 }}>{b.room.name}</td>
                    <td style={{ padding: "12px 16px", fontSize: 13, color: "#6b7280" }}>{b.room.type}</td>
                    <td style={{ padding: "12px 16px", fontSize: 13 }}>{b.patient}</td>
                    <td style={{ padding: "12px 16px", fontSize: 13, color: "#6b7280" }}>{b.checkIn}</td>
                    <td style={{ padding: "12px 16px", fontSize: 13, color: "#6b7280" }}>{b.checkOut}</td>
                    <td style={{ padding: "12px 16px", fontSize: 13, color: "#2563eb", fontWeight: 600 }}>
                      Rs. {b.room.price.toLocaleString()}
                    </td>
                    <td style={{ padding: "12px 16px" }}>
                      <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 999,
                          background: "#dcfce7", color: "#166534", fontWeight: 600 }}>
                        {b.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}