import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", specialization: "",
    experience: "", consultationFee: "",
    availableDays: [], availableTime: { start: "", end: "" }
  });
  const navigate = useNavigate();

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

  useEffect(() => { fetchDoctors(); }, []);

  const fetchDoctors = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/doctors");
      const data = await res.json();
      setDoctors(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleDayToggle = (day) => {
    setFormData(prev => ({
      ...prev,
      availableDays: prev.availableDays.includes(day)
        ? prev.availableDays.filter(d => d !== day)
        : [...prev.availableDays, day]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch("http://localhost:5000/api/doctors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      setShowForm(false);
      setFormData({
        name: "", email: "", phone: "", specialization: "",
        experience: "", consultationFee: "",
        availableDays: [], availableTime: { start: "", end: "" }
      });
      fetchDoctors();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/api/doctors/${id}`, { method: "DELETE" });
    fetchDoctors();
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (loading) return <p style={{ padding: "2rem" }}>Loading...</p>;

  return (
    <div className="bg-doctors" style={{ fontFamily: "sans-serif" }}>
      <Navbar onLogout={handleLogout} />
      <div style={{ padding: "1.5rem" }}>

        <div style={{ display: "flex", justifyContent: "space-between",
            alignItems: "center", marginBottom: "1.5rem" }}>
          <h2 style={{ fontSize: 20, fontWeight: 700 }}>Doctors</h2>
          <button onClick={() => setShowForm(!showForm)}
            style={{ padding: "8px 16px", background: "#2563eb", color: "white",
              border: "none", borderRadius: 8, cursor: "pointer", fontSize: 14 }}>
            {showForm ? "Cancel" : "+ Add Doctor"}
          </button>
        </div>

        {showForm && (
          <div style={{ background: "white", border: "1px solid #e5e7eb",
              borderRadius: 12, padding: "1.5rem", marginBottom: "1.5rem" }}>
            <h3 style={{ marginBottom: "1rem", fontSize: 16 }}>Add New Doctor</h3>
            <form onSubmit={handleSubmit}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {[
                  { name: "name",            placeholder: "Full Name",        type: "text"   },
                  { name: "email",           placeholder: "Email",            type: "email"  },
                  { name: "phone",           placeholder: "Phone",            type: "text"   },
                  { name: "specialization",  placeholder: "Specialization",   type: "text"   },
                  { name: "experience",      placeholder: "Experience (yrs)", type: "number" },
                  { name: "consultationFee", placeholder: "Consultation Fee", type: "number" },
                ].map((f, i) => (
                  <input key={i} name={f.name} type={f.type} placeholder={f.placeholder}
                    value={formData[f.name]} onChange={handleChange} required
                    style={{ padding: "10px 14px", border: "1px solid #d1d5db",
                      borderRadius: 8, fontSize: 14 }} />
                ))}
              </div>

              <div style={{ marginTop: 12 }}>
                <p style={{ fontSize: 13, color: "#6b7280", marginBottom: 8 }}>Available Days:</p>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {days.map(day => (
                    <button key={day} type="button" onClick={() => handleDayToggle(day)}
                      style={{ padding: "4px 12px", borderRadius: 999, fontSize: 12,
                        border: "1px solid #d1d5db", cursor: "pointer",
                        background: formData.availableDays.includes(day) ? "#2563eb" : "white",
                        color: formData.availableDays.includes(day) ? "white" : "#374151" }}>
                      {day}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 12 }}>
                <input type="time" value={formData.availableTime.start}
                  onChange={e => setFormData(prev => ({
                    ...prev, availableTime: { ...prev.availableTime, start: e.target.value }
                  }))}
                  style={{ padding: "10px 14px", border: "1px solid #d1d5db", borderRadius: 8, fontSize: 14 }} />
                <input type="time" value={formData.availableTime.end}
                  onChange={e => setFormData(prev => ({
                    ...prev, availableTime: { ...prev.availableTime, end: e.target.value }
                  }))}
                  style={{ padding: "10px 14px", border: "1px solid #d1d5db", borderRadius: 8, fontSize: 14 }} />
              </div>

              <button type="submit"
                style={{ marginTop: 16, padding: "10px 24px", background: "#2563eb",
                  color: "white", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 14 }}>
                Add Doctor
              </button>
            </form>
          </div>
        )}

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
          {doctors.length === 0 ? (
            <p style={{ color: "#9ca3af" }}>No doctors found.</p>
          ) : (
            doctors.map((doc, i) => (
              <div key={i} style={{ background: "white", border: "1px solid #e5e7eb",
                  borderRadius: 12, padding: "1.25rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                  <img
                    src={`https://ui-avatars.com/api/?name=${encodeURIComponent(doc.name)}&background=ede9fe&color=5b21b6&size=48&bold=true`}
                    alt={doc.name}
                    style={{ width: 48, height: 48, borderRadius: "50%", objectFit: "cover" }}
                  />
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{doc.name}</div>
                    <div style={{ fontSize: 12, color: "#6b7280" }}>{doc.specialization}</div>
                  </div>
                </div>
                <div style={{ fontSize: 13, color: "#6b7280", marginBottom: 4 }}>📞 {doc.phone}</div>
                <div style={{ fontSize: 13, color: "#6b7280", marginBottom: 4 }}>
                  ⏰ {doc.availableTime?.start} - {doc.availableTime?.end}
                </div>
                <div style={{ fontSize: 13, color: "#6b7280", marginBottom: 4 }}>💰 Rs. {doc.consultationFee}</div>
                <div style={{ fontSize: 13, color: "#6b7280", marginBottom: 12 }}>
                  📅 {doc.availableDays?.join(", ")}
                </div>
                <button onClick={() => handleDelete(doc._id)}
                  style={{ padding: "6px 14px", background: "#fee2e2", color: "#991b1b",
                    border: "none", borderRadius: 6, cursor: "pointer", fontSize: 12 }}>
                  Remove
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}