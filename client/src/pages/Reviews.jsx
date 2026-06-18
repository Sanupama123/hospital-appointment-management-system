import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    patient: "", doctor: "", rating: 5, comment: ""
  });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/api/doctors").then(r => r.json()).then(d => setDoctors(Array.isArray(d) ? d : []));
    fetch("http://localhost:5000/api/patients").then(r => r.json()).then(d => setPatients(Array.isArray(d) ? d : []));
    setReviews(JSON.parse(localStorage.getItem("reviews") || "[]"));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const patient = patients.find(p => p._id === formData.patient);
    const doctor = doctors.find(d => d._id === formData.doctor);
    const newReview = {
      id: Date.now(),
      patient: patient?.name,
      doctor: doctor?.name,
      specialization: doctor?.specialization,
      rating: formData.rating,
      comment: formData.comment,
      date: new Date().toLocaleDateString()
    };
    const updated = [...reviews, newReview];
    setReviews(updated);
    localStorage.setItem("reviews", JSON.stringify(updated));
    setShowForm(false);
    setFormData({ patient: "", doctor: "", rating: 5, comment: "" });
    setMessage("✅ Review submitted successfully!");
    setTimeout(() => setMessage(""), 3000);
  };

  const avgRating = reviews.length > 0
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : 0;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const stars = (count) => "★".repeat(count) + "☆".repeat(5 - count);

  return (
    <div className="bg-reviews" style={{ fontFamily: "sans-serif", minHeight: "100vh" }}>
      <Navbar onLogout={handleLogout} />
      <div style={{ padding: "1.5rem" }}>

        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between",
            alignItems: "center", marginBottom: "1.5rem" }}>
          <h2 style={{ fontSize: 20, fontWeight: 700 }}>⭐ Patient Reviews</h2>
          <button onClick={() => setShowForm(!showForm)}
            style={{ padding: "8px 16px", background: "#2563eb", color: "white",
              border: "none", borderRadius: 8, cursor: "pointer", fontSize: 14, fontWeight: 600 }}>
            {showForm ? "Cancel" : "+ Add Review"}
          </button>
        </div>

        {message && (
          <div style={{ background: "#dcfce7", color: "#166534", padding: "12px 16px",
              borderRadius: 8, marginBottom: "1rem", fontWeight: 500 }}>{message}</div>
        )}

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12, marginBottom: "1.5rem" }}>
          {[
            { label: "Total Reviews", value: reviews.length, icon: "📝" },
            { label: "Average Rating", value: `${avgRating} / 5`, icon: "⭐" },
            { label: "Doctors Reviewed", value: [...new Set(reviews.map(r => r.doctor))].length, icon: "👨‍⚕️" },
          ].map((s, i) => (
            <div key={i} style={{ background: "white", borderRadius: 12,
                border: "1px solid #e5e7eb", padding: "1rem", textAlign: "center" }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>{s.icon}</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: "#2563eb" }}>{s.value}</div>
              <div style={{ fontSize: 13, color: "#6b7280" }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Add Review Form */}
        {showForm && (
          <div style={{ background: "white", border: "1px solid #e5e7eb",
              borderRadius: 12, padding: "1.5rem", marginBottom: "1.5rem" }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: "1rem" }}>Add New Review</h3>
            <form onSubmit={handleSubmit}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
                <select value={formData.patient}
                  onChange={e => setFormData({...formData, patient: e.target.value})} required
                  style={{ padding: "10px 14px", border: "1px solid #d1d5db", borderRadius: 8, fontSize: 14 }}>
                  <option value="">Select Patient</option>
                  {patients.map(p => <option key={p._id} value={p._id}>{p.name}</option>)}
                </select>
                <select value={formData.doctor}
                  onChange={e => setFormData({...formData, doctor: e.target.value})} required
                  style={{ padding: "10px 14px", border: "1px solid #d1d5db", borderRadius: 8, fontSize: 14 }}>
                  <option value="">Select Doctor</option>
                  {doctors.map(d => <option key={d._id} value={d._id}>{d.name}</option>)}
                </select>
              </div>

              <div style={{ marginBottom: 12 }}>
                <label style={{ fontSize: 13, color: "#6b7280", display: "block", marginBottom: 8 }}>
                  Rating:
                </label>
                <div style={{ display: "flex", gap: 8 }}>
                  {[1,2,3,4,5].map(n => (
                    <button key={n} type="button" onClick={() => setFormData({...formData, rating: n})}
                      style={{ fontSize: 28, background: "none", border: "none", cursor: "pointer",
                        color: n <= formData.rating ? "#f59e0b" : "#d1d5db" }}>
                      ★
                    </button>
                  ))}
                </div>
              </div>

              <textarea value={formData.comment} placeholder="Write your review here..."
                onChange={e => setFormData({...formData, comment: e.target.value})} required rows={4}
                style={{ width: "100%", padding: "10px 14px", border: "1px solid #d1d5db",
                  borderRadius: 8, fontSize: 14, marginBottom: 16, boxSizing: "border-box" }} />

              <button type="submit"
                style={{ padding: "10px 24px", background: "#2563eb", color: "white",
                  border: "none", borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: "pointer" }}>
                Submit Review
              </button>
            </form>
          </div>
        )}

        {/* Reviews Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
          {reviews.length === 0 ? (
            <p style={{ color: "#9ca3af" }}>No reviews yet.</p>
          ) : (
            reviews.map((r, i) => (
              <div key={i} style={{ background: "white", borderRadius: 12,
                  border: "1px solid #e5e7eb", padding: "1.25rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 40, height: 40, borderRadius: "50%",
                        background: "#dbeafe", display: "flex", alignItems: "center",
                        justifyContent: "center", fontWeight: 700, color: "#1d4ed8", fontSize: 14 }}>
                      {r.patient?.slice(0,2).toUpperCase()}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{r.patient}</div>
                      <div style={{ fontSize: 11, color: "#6b7280" }}>{r.date}</div>
                    </div>
                  </div>
                  <div style={{ color: "#f59e0b", fontSize: 18 }}>{stars(r.rating)}</div>
                </div>
                <div style={{ fontSize: 12, color: "#2563eb", marginBottom: 8, fontWeight: 500 }}>
                  👨‍⚕️ {r.doctor} · {r.specialization}
                </div>
                <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.5 }}>{r.comment}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}