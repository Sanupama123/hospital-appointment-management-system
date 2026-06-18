import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function Patients() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", age: "", gender: "", address: "", bloodGroup: ""
  });
  const navigate = useNavigate();

  useEffect(() => { fetchPatients(); }, []);

  const fetchPatients = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/patients");
      const data = await res.json();
      setPatients(Array.isArray(data) ? data : []);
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
      await fetch("http://localhost:5000/api/patients", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      setShowForm(false);
      setFormData({ name: "", email: "", phone: "", age: "", gender: "", address: "", bloodGroup: "" });
      fetchPatients();
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (loading) return <p style={{ padding: "2rem" }}>Loading...</p>;

  return (
    <div className="bg-patients" style={{ fontFamily: "sans-serif" }}>
      <Navbar onLogout={handleLogout} />
      <div style={{ padding: "1.5rem" }}>

        <div style={{ display: "flex", justifyContent: "space-between",
            alignItems: "center", marginBottom: "1.5rem" }}>
          <h2 style={{ fontSize: 20, fontWeight: 700 }}>Patients</h2>
          <button onClick={() => setShowForm(!showForm)}
            style={{ padding: "8px 16px", background: "#059669", color: "white",
              border: "none", borderRadius: 8, cursor: "pointer", fontSize: 14 }}>
            {showForm ? "Cancel" : "+ Add Patient"}
          </button>
        </div>

        {showForm && (
          <div style={{ background: "white", border: "1px solid #e5e7eb",
              borderRadius: 12, padding: "1.5rem", marginBottom: "1.5rem" }}>
            <h3 style={{ marginBottom: "1rem", fontSize: 16 }}>Add New Patient</h3>
            <form onSubmit={handleSubmit}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <input name="name" placeholder="Full Name" value={formData.name}
                  onChange={handleChange} required
                  style={{ padding: "10px 14px", border: "1px solid #d1d5db", borderRadius: 8, fontSize: 14 }} />
                <input name="email" type="email" placeholder="Email" value={formData.email}
                  onChange={handleChange} required
                  style={{ padding: "10px 14px", border: "1px solid #d1d5db", borderRadius: 8, fontSize: 14 }} />
                <input name="phone" placeholder="Phone" value={formData.phone}
                  onChange={handleChange} required
                  style={{ padding: "10px 14px", border: "1px solid #d1d5db", borderRadius: 8, fontSize: 14 }} />
                <input name="age" type="number" placeholder="Age" value={formData.age}
                  onChange={handleChange} required
                  style={{ padding: "10px 14px", border: "1px solid #d1d5db", borderRadius: 8, fontSize: 14 }} />
                <select name="gender" value={formData.gender} onChange={handleChange} required
                  style={{ padding: "10px 14px", border: "1px solid #d1d5db", borderRadius: 8, fontSize: 14 }}>
                  <option value="">Select Gender</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
                <select name="bloodGroup" value={formData.bloodGroup} onChange={handleChange}
                  style={{ padding: "10px 14px", border: "1px solid #d1d5db", borderRadius: 8, fontSize: 14 }}>
                  <option value="">Blood Group</option>
                  {["A+","A-","B+","B-","O+","O-","AB+","AB-"].map(b => (
                    <option key={b}>{b}</option>
                  ))}
                </select>
                <input name="address" placeholder="Address" value={formData.address}
                  onChange={handleChange}
                  style={{ padding: "10px 14px", border: "1px solid #d1d5db", borderRadius: 8,
                    fontSize: 14, gridColumn: "1 / -1" }} />
              </div>
              <button type="submit"
                style={{ marginTop: 16, padding: "10px 24px", background: "#059669",
                  color: "white", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 14 }}>
                Add Patient
              </button>
            </form>
          </div>
        )}

        <div style={{ background: "white", border: "1px solid #e5e7eb", borderRadius: 12, overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#f9fafb" }}>
                {["Patient", "Phone", "Age", "Gender", "Blood Group", "Address"].map((h, i) => (
                  <th key={i} style={{ padding: "12px 16px", textAlign: "left",
                      fontSize: 13, fontWeight: 600, color: "#6b7280" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {patients.length === 0 ? (
                <tr><td colSpan={6} style={{ padding: 16, color: "#9ca3af", textAlign: "center" }}>
                  No patients found.
                </td></tr>
              ) : (
                patients.map((p, i) => (
                  <tr key={i} style={{ borderTop: "1px solid #f3f4f6" }}>
                    <td style={{ padding: "12px 16px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{ width: 32, height: 32, borderRadius: "50%",
                            background: "#dcfce7", display: "flex", alignItems: "center",
                            justifyContent: "center", fontSize: 11, fontWeight: 600, color: "#166534" }}>
                          {p.name?.slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 500 }}>{p.name}</div>
                          <div style={{ fontSize: 11, color: "#6b7280" }}>{p.email}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: "12px 16px", fontSize: 13, color: "#6b7280" }}>{p.phone}</td>
                    <td style={{ padding: "12px 16px", fontSize: 13, color: "#6b7280" }}>{p.age}</td>
                    <td style={{ padding: "12px 16px", fontSize: 13, color: "#6b7280" }}>{p.gender}</td>
                    <td style={{ padding: "12px 16px", fontSize: 13, color: "#6b7280" }}>{p.bloodGroup}</td>
                    <td style={{ padding: "12px 16px", fontSize: 13, color: "#6b7280" }}>{p.address}</td>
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