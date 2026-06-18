import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function Bill() {
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState("");
  const [bill, setBill] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/api/patients")
      .then(r => r.json()).then(d => setPatients(Array.isArray(d) ? d : []));
  }, []);

  const generateBill = () => {
    if (!selectedPatient) return;

    const patient = patients.find(p => p._id === selectedPatient);

    // LocalStorage ගෙන් data ගන්න
    const roomBookings = JSON.parse(localStorage.getItem("roomBookings") || "[]")
      .filter(b => b.patient === patient?.name);

    const foodOrders = JSON.parse(localStorage.getItem("foodOrders") || "[]")
      .filter(o => o.patient === patient?.name);

    const pharmacyOrders = JSON.parse(localStorage.getItem("pharmacyOrders") || "[]")
      .filter(o => o.patient === patient?.name);

    // Appointments ගෙන් doctor fee
    const doctorFee = 2000; // default consultation fee

    const roomTotal = roomBookings.reduce((sum, b) => {
      const nights = b.checkIn && b.checkOut
        ? Math.max(1, Math.ceil((new Date(b.checkOut) - new Date(b.checkIn)) / (1000*60*60*24)))
        : 1;
      return sum + (b.room.price * nights);
    }, 0);

    const foodTotal = foodOrders.reduce((sum, o) => sum + o.total, 0);
    const pharmacyTotal = pharmacyOrders.reduce((sum, o) => sum + o.total, 0);
    const grandTotal = doctorFee + roomTotal + foodTotal + pharmacyTotal;

    setBill({
      patient,
      date: new Date().toLocaleDateString(),
      billNo: `BILL-${Date.now().toString().slice(-6)}`,
      items: [
        { category: "Consultation Fee",  details: "Doctor Consultation",          amount: doctorFee,      },
        ...roomBookings.map(b => ({
          category: "Room Charges",
          details: `${b.room.name} (${b.room.type}) — ${b.checkIn} to ${b.checkOut}`,
          amount: b.room.price
        })),
        ...foodOrders.map(o => ({
          category: "Food & Nutrition",
          details: o.items.map(i => i.name).join(", "),
          amount: o.total
        })),
        ...pharmacyOrders.map(o => ({
          category: "Pharmacy",
          details: o.items.map(i => i.name).join(", "),
          amount: o.total
        })),
      ],
      doctorFee,
      roomTotal,
      foodTotal,
      pharmacyTotal,
      grandTotal,
    });
  };

  const handlePrint = () => window.print();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="bg-bill" style={{ fontFamily: "sans-serif", minHeight: "100vh" }}>
      <Navbar onLogout={handleLogout} />
      <div style={{ padding: "1.5rem", maxWidth: 900, margin: "0 auto" }}>

        <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: "1.5rem" }}>🧾 Patient Bill</h2>

        {/* Patient Select */}
        <div style={{ background: "white", borderRadius: 12, border: "1px solid #e5e7eb",
            padding: "1.5rem", marginBottom: "1.5rem",
            display: "flex", gap: 12, alignItems: "flex-end" }}>
          <div style={{ flex: 1 }}>
            <label style={{ fontSize: 13, color: "#6b7280", display: "block", marginBottom: 6 }}>
              Select Patient
            </label>
            <select value={selectedPatient} onChange={e => setSelectedPatient(e.target.value)}
              style={{ width: "100%", padding: "10px 14px", border: "1px solid #d1d5db",
                borderRadius: 8, fontSize: 14 }}>
              <option value="">-- Select Patient --</option>
              {patients.map(p => <option key={p._id} value={p._id}>{p.name}</option>)}
            </select>
          </div>
          <button onClick={generateBill} disabled={!selectedPatient}
            style={{ padding: "10px 24px", background: selectedPatient ? "#2563eb" : "#e5e7eb",
              color: selectedPatient ? "white" : "#9ca3af", border: "none",
              borderRadius: 8, fontSize: 14, fontWeight: 600,
              cursor: selectedPatient ? "pointer" : "not-allowed" }}>
            Generate Bill
          </button>
        </div>

        {/* Bill */}
        {bill && (
          <div id="bill-print" style={{ background: "white", borderRadius: 12,
              border: "1px solid #e5e7eb", padding: "2rem" }}>

            {/* Header */}
            <div style={{ display: "flex", justifyContent: "space-between",
                alignItems: "flex-start", marginBottom: "2rem",
                paddingBottom: "1.5rem", borderBottom: "2px solid #e5e7eb" }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                  <div style={{ width: 40, height: 40, background: "#2563eb", borderRadius: 10,
                      display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>🏥</div>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: 20, color: "#111827" }}>MediCare Center</div>
                    <div style={{ fontSize: 12, color: "#6b7280" }}>No. 123, Hospital Road, Colombo 07</div>
                  </div>
                </div>
                <div style={{ fontSize: 12, color: "#6b7280" }}>Tel: +94 11 234 5678</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 22, fontWeight: 800, color: "#2563eb", marginBottom: 4 }}>
                  INVOICE
                </div>
                <div style={{ fontSize: 13, color: "#6b7280" }}>Bill No: {bill.billNo}</div>
                <div style={{ fontSize: 13, color: "#6b7280" }}>Date: {bill.date}</div>
              </div>
            </div>

            {/* Patient Info */}
            <div style={{ background: "#f8fafc", borderRadius: 10, padding: "1rem 1.25rem",
                marginBottom: "1.5rem", display: "grid", gridTemplateColumns: "1fr 1fr" }}>
              <div>
                <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 4 }}>Patient Name</div>
                <div style={{ fontWeight: 700, fontSize: 16 }}>{bill.patient?.name}</div>
              </div>
              <div>
                <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 4 }}>Contact</div>
                <div style={{ fontWeight: 600 }}>{bill.patient?.phone}</div>
              </div>
              <div style={{ marginTop: 8 }}>
                <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 4 }}>Email</div>
                <div style={{ fontSize: 13 }}>{bill.patient?.email}</div>
              </div>
              <div style={{ marginTop: 8 }}>
                <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 4 }}>Blood Group</div>
                <div style={{ fontSize: 13 }}>{bill.patient?.bloodGroup || "N/A"}</div>
              </div>
            </div>

            {/* Bill Items */}
            <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "1.5rem" }}>
              <thead>
                <tr style={{ background: "#2563eb", color: "white" }}>
                  <th style={{ padding: "12px 16px", textAlign: "left", fontSize: 13, borderRadius: "8px 0 0 0" }}>
                    Category
                  </th>
                  <th style={{ padding: "12px 16px", textAlign: "left", fontSize: 13 }}>Details</th>
                  <th style={{ padding: "12px 16px", textAlign: "right", fontSize: 13, borderRadius: "0 8px 0 0" }}>
                    Amount
                  </th>
                </tr>
              </thead>
              <tbody>
                {bill.items.map((item, i) => (
                  <tr key={i} style={{ borderBottom: "1px solid #f3f4f6",
                      background: i % 2 === 0 ? "white" : "#f9fafb" }}>
                    <td style={{ padding: "12px 16px", fontSize: 13, fontWeight: 600, color: "#374151" }}>
                      {item.category}
                    </td>
                    <td style={{ padding: "12px 16px", fontSize: 13, color: "#6b7280" }}>
                      {item.details}
                    </td>
                    <td style={{ padding: "12px 16px", fontSize: 13, fontWeight: 600,
                        color: "#111827", textAlign: "right" }}>
                      Rs. {item.amount.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Totals */}
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <div style={{ width: 300 }}>
                {[
                  { label: "Consultation Fee", value: bill.doctorFee },
                  { label: "Room Charges",     value: bill.roomTotal },
                  { label: "Food & Nutrition", value: bill.foodTotal },
                  { label: "Pharmacy",         value: bill.pharmacyTotal },
                ].map((t, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between",
                      padding: "6px 0", borderBottom: "1px solid #f3f4f6" }}>
                    <span style={{ fontSize: 13, color: "#6b7280" }}>{t.label}</span>
                    <span style={{ fontSize: 13, fontWeight: 500 }}>Rs. {t.value.toLocaleString()}</span>
                  </div>
                ))}

                <div style={{ display: "flex", justifyContent: "space-between",
                    padding: "14px 0", marginTop: 8,
                    borderTop: "2px solid #2563eb" }}>
                  <span style={{ fontSize: 16, fontWeight: 800, color: "#111827" }}>Grand Total</span>
                  <span style={{ fontSize: 18, fontWeight: 800, color: "#2563eb" }}>
                    Rs. {bill.grandTotal.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div style={{ marginTop: "2rem", paddingTop: "1.5rem",
                borderTop: "1px solid #e5e7eb", textAlign: "center" }}>
              <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 8 }}>
                Thank you for choosing MediCare Center. We wish you a speedy recovery!
              </p>
              <p style={{ fontSize: 12, color: "#9ca3af" }}>
                This is a computer-generated bill. No signature required.
              </p>
            </div>

            {/* Print Button */}
            <div style={{ marginTop: "1.5rem", display: "flex", justifyContent: "center", gap: 12 }}>
              <button onClick={handlePrint}
                style={{ padding: "10px 32px", background: "#2563eb", color: "white",
                  border: "none", borderRadius: 8, fontSize: 14, fontWeight: 600,
                  cursor: "pointer" }}>
                🖨️ Print Bill
              </button>
              <button onClick={() => setBill(null)}
                style={{ padding: "10px 32px", background: "#f3f4f6", color: "#374151",
                  border: "none", borderRadius: 8, fontSize: 14, cursor: "pointer" }}>
                Clear
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Print Styles */}
      <style>{`
        @media print {
          body * { visibility: hidden; }
          #bill-print, #bill-print * { visibility: visible; }
          #bill-print { position: absolute; left: 0; top: 0; width: 100%; }
        }
      `}</style>
    </div>
  );
}