import { useState, useEffect } from "react";

export default function AppointmentForm() {
  const [doctors, setDoctors] = useState([]);
  const [formData, setFormData] = useState({
    patientName: "", patientEmail: "", patientPhone: "",
    age: "", gender: "", doctor: "", date: "", timeSlot: "", reason: "",
  });
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/doctors")
      .then(r => r.json()).then(setDoctors);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const patientRes = await fetch("http://localhost:5000/api/patients", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: formData.patientName, email: formData.patientEmail,
        phone: formData.patientPhone, age: formData.age, gender: formData.gender,
      }),
    });
    const patientData = await patientRes.json();

    const apptRes = await fetch("http://localhost:5000/api/appointments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        patient: patientData.patient._id, doctor: formData.doctor,
        date: formData.date, timeSlot: formData.timeSlot, reason: formData.reason,
      }),
    });

    if (apptRes.ok) {
      setMessage("✅ Appointment booked! Check your email.");
      setFormData({ patientName: "", patientEmail: "", patientPhone: "",
        age: "", gender: "", doctor: "", date: "", timeSlot: "", reason: "" });
    } else {
      setMessage("❌ Something went wrong.");
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: "40px auto", padding: 20,
        background: "white", borderRadius: 12, border: "1px solid #e5e7eb" }}>
      <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: "1.5rem" }}>
        🏥 Book Appointment
      </h2>

      {message && <p style={{ color: "green", marginBottom: "1rem" }}>{message}</p>}

      <form onSubmit={handleSubmit}>
        {[
          { name: "patientName",  placeholder: "Full Name",    type: "text"   },
          { name: "patientEmail", placeholder: "Email",        type: "email"  },
          { name: "patientPhone", placeholder: "Phone Number", type: "text"   },
          { name: "age",          placeholder: "Age",          type: "number" },
        ].map((f, i) => (
          <input key={i} name={f.name} type={f.type} placeholder={f.placeholder}
            value={formData[f.name]} onChange={handleChange} required
            style={{ width: "100%", padding: "10px 14px", marginBottom: 12,
              border: "1px solid #d1d5db", borderRadius: 8, fontSize: 14,
              boxSizing: "border-box" }} />
        ))}

        <select name="gender" value={formData.gender} onChange={handleChange} required
          style={{ width: "100%", padding: "10px 14px", marginBottom: 12,
            border: "1px solid #d1d5db", borderRadius: 8, fontSize: 14 }}>
          <option value="">Select Gender</option>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>

        <select name="doctor" value={formData.doctor} onChange={handleChange} required
          style={{ width: "100%", padding: "10px 14px", marginBottom: 12,
            border: "1px solid #d1d5db", borderRadius: 8, fontSize: 14 }}>
          <option value="">Select Doctor</option>
          {doctors.map(doc => (
            <option key={doc._id} value={doc._id}>
              {doc.name} – {doc.specialization}
            </option>
          ))}
        </select>

        <input name="date" type="date" value={formData.date} onChange={handleChange} required
          style={{ width: "100%", padding: "10px 14px", marginBottom: 12,
            border: "1px solid #d1d5db", borderRadius: 8, fontSize: 14,
            boxSizing: "border-box" }} />

        <select name="timeSlot" value={formData.timeSlot} onChange={handleChange} required
          style={{ width: "100%", padding: "10px 14px", marginBottom: 12,
            border: "1px solid #d1d5db", borderRadius: 8, fontSize: 14 }}>
          <option value="">Select Time Slot</option>
          {["09:00 AM","10:00 AM","11:00 AM","02:00 PM","03:00 PM","04:00 PM"].map(t => (
            <option key={t}>{t}</option>
          ))}
        </select>

        <textarea name="reason" placeholder="Reason for visit"
          value={formData.reason} onChange={handleChange} required rows={3}
          style={{ width: "100%", padding: "10px 14px", marginBottom: 12,
            border: "1px solid #d1d5db", borderRadius: 8, fontSize: 14,
            boxSizing: "border-box" }} />

        <button type="submit"
          style={{ width: "100%", padding: 11, fontSize: 14, fontWeight: 600,
            background: "#2563eb", color: "white", border: "none",
            borderRadius: 8, cursor: "pointer" }}>
          Book Appointment
        </button>
      </form>
    </div>
  );
}