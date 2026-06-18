import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Dashboard() {
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    Promise.all([
      fetch("http://localhost:5000/api/appointments").then(r => r.json()),
      fetch("http://localhost:5000/api/doctors").then(r => r.json()),
      fetch("http://localhost:5000/api/patients").then(r => r.json()),
    ]).then(([appts, docs, pats]) => {
      setAppointments(Array.isArray(appts) ? appts : []);
      setDoctors(Array.isArray(docs) ? docs : []);
      setPatients(Array.isArray(pats) ? pats : []);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const confirmed = appointments.filter(a => a.status === "Confirmed").length;
  const pending   = appointments.filter(a => a.status === "Pending").length;
  const cancelled = appointments.filter(a => a.status === "Cancelled").length;
  const completed = appointments.filter(a => a.status === "Completed").length;

  const today = new Date().toDateString();
  const todayAppts = appointments.filter(
    a => new Date(a.date).toDateString() === today
  );

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (loading) return <p style={{ padding: "2rem" }}>Loading...</p>;

  return (
    <div className="bg-dashboard" style={{ fontFamily: "sans-serif" }}>
      <Navbar onLogout={handleLogout} />

      <div style={{ padding: "1.5rem" }}>
        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)",
            gap: 12, marginBottom: "1.5rem" }}>
          {[
            { label: "Total Appointments", value: appointments.length, color: "#2563eb" },
            { label: "Patients",           value: patients.length,     color: "#059669" },
            { label: "Doctors",            value: doctors.length,      color: "#dc2626" },
            { label: "Pending",            value: pending,             color: "#d97706" },
          ].map((s, i) => (
            <div key={i} style={{ background: "white", borderRadius: 10,
                padding: "1rem", border: "1px solid #e5e7eb" }}>
              <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 4 }}>{s.label}</div>
              <div style={{ fontSize: 26, fontWeight: 700, color: s.color }}>{s.value}</div>
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 16 }}>

          {/* Today's Appointments */}
          <div style={{ background: "white", border: "1px solid #e5e7eb",
              borderRadius: 12, padding: "1rem 1.25rem" }}>
            <div style={{ fontWeight: 600, fontSize: 14, marginBottom: "1rem" }}>
              Today's Appointments ({todayAppts.length})
            </div>
            {todayAppts.length === 0 ? (
              <p style={{ color: "#9ca3af", fontSize: 13 }}>No appointments today.</p>
            ) : (
              todayAppts.map((a, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center",
                    gap: 12, padding: "10px 0",
                    borderBottom: i < todayAppts.length - 1 ? "1px solid #f3f4f6" : "none" }}>
                  <div style={{ width: 36, height: 36, borderRadius: "50%",
                      background: "#dbeafe", display: "flex", alignItems: "center",
                      justifyContent: "center", fontSize: 11, fontWeight: 600,
                      color: "#1d4ed8" }}>
                    {a.patient?.name?.slice(0, 2).toUpperCase() || "??"}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 500 }}>{a.patient?.name}</div>
                    <div style={{ fontSize: 11, color: "#6b7280" }}>
                      {a.doctor?.name} · {a.doctor?.specialization}
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 12, color: "#6b7280" }}>{a.timeSlot}</div>
                    <span style={{
                      fontSize: 10, padding: "2px 8px", borderRadius: 999,
                      fontWeight: 500, marginTop: 4, display: "inline-block",
                      background: a.status === "Confirmed" ? "#dcfce7" :
                                  a.status === "Pending"   ? "#fef9c3" :
                                  a.status === "Cancelled" ? "#fee2e2" : "#dbeafe",
                      color:      a.status === "Confirmed" ? "#166534" :
                                  a.status === "Pending"   ? "#854d0e" :
                                  a.status === "Cancelled" ? "#991b1b" : "#1d4ed8",
                    }}>{a.status}</span>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Right Side */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

            {/* Doctors */}
            <div style={{ background: "white", border: "1px solid #e5e7eb",
                borderRadius: 12, padding: "1rem 1.25rem" }}>
              <div style={{ fontWeight: 600, fontSize: 14, marginBottom: "1rem" }}>
                Available Doctors
              </div>
              {doctors.slice(0, 5).map((doc, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center",
                    gap: 10, padding: "8px 0",
                    borderBottom: i < doctors.length - 1 ? "1px solid #f3f4f6" : "none" }}>
                  <div style={{ width: 32, height: 32, borderRadius: "50%",
                      background: "#ede9fe", display: "flex", alignItems: "center",
                      justifyContent: "center", fontSize: 11, fontWeight: 600, color: "#5b21b6" }}>
                    {doc.name?.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 500 }}>{doc.name}</div>
                    <div style={{ fontSize: 11, color: "#6b7280" }}>{doc.specialization}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Status Summary */}
            <div style={{ background: "white", border: "1px solid #e5e7eb",
                borderRadius: 12, padding: "1rem 1.25rem" }}>
              <div style={{ fontWeight: 600, fontSize: 14, marginBottom: "1rem" }}>
                Appointment Status
              </div>
              {[
                { label: "Confirmed", value: confirmed, color: "#16a34a" },
                { label: "Pending",   value: pending,   color: "#d97706" },
                { label: "Completed", value: completed, color: "#2563eb" },
                { label: "Cancelled", value: cancelled, color: "#dc2626" },
              ].map((s, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between",
                    alignItems: "center", marginBottom: 10 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 10, height: 10, borderRadius: "50%",
                        background: s.color }} />
                    <span style={{ fontSize: 13, color: "#6b7280" }}>{s.label}</span>
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>{s.value}</span>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}