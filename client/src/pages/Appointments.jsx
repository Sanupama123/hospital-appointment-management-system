import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    patient: "", doctor: "", date: "", timeSlot: "", reason: "", status: "Pending"
  });
  const navigate = useNavigate();

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    try {
      const [a, d, p] = await Promise.all([
        fetch("http://localhost:5000/api/appointments").then(r => r.json()),
        fetch("http://localhost:5000/api/doctors").then(r => r.json()),
        fetch("http://localhost:5000/api/patients").then(r => r.json()),
      ]);
      setAppointments(Array.isArray(a) ? a : []);
      setDoctors(Array.isArray(d) ? d : []);
      setPatients(Array.isArray(p) ? p : []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch("http://localhost:5000/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      setShowForm(false);
      setFormData({ patient: "", doctor: "", date: "", timeSlot: "", reason: "", status: "Pending" });
      fetchAll();
    } catch (err) {
      console.error(err);
    }
  };

  const handleStatusChange = async (id, status) => {
    await fetch(`http://localhost:5000/api/appointments/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status })
    });
    fetchAll();
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (loading) return <p style={{ padding: "2rem" }}>Loading...</p>;

  return (
    <div className="bg-appointments" style={{ fontFamily: "sans-serif" }}>
      <Navbar onLogout={handleLogout} />
      <div style={{ padding: "1.5rem" }}>

        <div style={{ display: "flex", justifyContent: "space-between",
            alignItems: "center", marginBottom: "1.5rem" }}>
          <h2 style={{ fontSize: 20, fontWeight: 700 }}>Appointments</h2>
          <button onClick={() => setShowForm(!showForm)}
            style={{ padding: "8px 16px", background: "#2563eb", color: "white",
              border: "none", borderRadius: 8, cursor: "pointer", fontSize: 14 }}>
            {showForm ? "Cancel" : "+ Book Appointment"}
          </button>
        </div>

        {showForm && (
          <div style={{ background: "white", border: "1px solid #e5e7eb",
              borderRadius: 12, padding: "1.5rem", marginBottom: "1.5rem" }}>
            <h3 style={{ marginBottom: "1rem", fontSize: 16 }}>Book New Appointment</h3>
            <form onSubmit={handleSubmit}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <select name="patient" value={formData.patient} onChange={handleChange} required
                  style={{ padding: "10px 14px", border: "1px solid #d1d5db", borderRadius: 8, fontSize: 14 }}>
                  <option value="">Select Patient</option>
                  {patients.map(p => <option key={p._id} value={p._id}>{p.name}</option>)}
                </select>
                <select name="doctor" value={formData.doctor} onChange={handleChange} required
                  style={{ padding: "10px 14px", border: "1px solid #d1d5db", borderRadius: 8, fontSize: 14 }}>
                  <option value="">Select Doctor</option>
                  {doctors.map(d => <option key={d._id} value={d._id}>{d.name} — {d.specialization}</option>)}
                </select>
                <input name="date" type="date" value={formData.date} onChange={handleChange} required
                  style={{ padding: "10px 14px", border: "1px solid #d1d5db", borderRadius: 8, fontSize: 14 }} />
                <select name="timeSlot" value={formData.timeSlot} onChange={handleChange} required
                  style={{ padding: "10px 14px", border: "1px solid #d1d5db", borderRadius: 8, fontSize: 14 }}>
                  <option value="">Select Time</option>
                  {["09:00 AM","10:00 AM","11:00 AM","02:00 PM","03:00 PM","04:00 PM"].map(t => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
                <input name="reason" placeholder="Reason for visit" value={formData.reason}
                  onChange={handleChange} required
                  style={{ padding: "10px 14px", border: "1px solid #d1d5db", borderRadius: 8,
                    fontSize: 14, gridColumn: "1 / -1" }} />
              </div>
              <button type="submit"
                style={{ marginTop: 16, padding: "10px 24px", background: "#2563eb",
                  color: "white", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 14 }}>
                Book Appointment
              </button>
            </form>
          </div>
        )}

        <div style={{ background: "white", border: "1px solid #e5e7eb", borderRadius: 12, overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#f9fafb" }}>
                {["Patient", "Doctor", "Date", "Time", "Reason", "Status", "Action"].map((h, i) => (
                  <th key={i} style={{ padding: "12px 16px", textAlign: "left",
                      fontSize: 13, fontWeight: 600, color: "#6b7280" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {appointments.length === 0 ? (
                <tr><td colSpan={7} style={{ padding: 16, color: "#9ca3af", textAlign: "center" }}>
                  No appointments found.
                </td></tr>
              ) : (
                appointments.map((a, i) => (
                  <tr key={i} style={{ borderTop: "1px solid #f3f4f6" }}>
                    <td style={{ padding: "12px 16px", fontSize: 13, fontWeight: 500 }}>
                      {a.patient?.name || "N/A"}
                    </td>
                    <td style={{ padding: "12px 16px", fontSize: 13, color: "#6b7280" }}>
                      {a.doctor?.name || "N/A"}
                    </td>
                    <td style={{ padding: "12px 16px", fontSize: 13, color: "#6b7280" }}>
                      {new Date(a.date).toLocaleDateString()}
                    </td>
                    <td style={{ padding: "12px 16px", fontSize: 13, color: "#6b7280" }}>
                      {a.timeSlot}
                    </td>
                    <td style={{ padding: "12px 16px", fontSize: 13, color: "#6b7280" }}>
                      {a.reason}
                    </td>
                    <td style={{ padding: "12px 16px" }}>
                      <span style={{
                        fontSize: 11, padding: "3px 10px", borderRadius: 999, fontWeight: 500,
                        background: a.status === "Confirmed" ? "#dcfce7" :
                                    a.status === "Pending"   ? "#fef9c3" :
                                    a.status === "Cancelled" ? "#fee2e2" : "#dbeafe",
                        color:      a.status === "Confirmed" ? "#166534" :
                                    a.status === "Pending"   ? "#854d0e" :
                                    a.status === "Cancelled" ? "#991b1b" : "#1d4ed8",
                      }}>{a.status}</span>
                    </td>
                    <td style={{ padding: "12px 16px" }}>
                      <select value={a.status}
                        onChange={e => handleStatusChange(a._id, e.target.value)}
                        style={{ padding: "4px 8px", border: "1px solid #d1d5db",
                          borderRadius: 6, fontSize: 12 }}>
                        <option>Pending</option>
                        <option>Confirmed</option>
                        <option>Completed</option>
                        <option>Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}