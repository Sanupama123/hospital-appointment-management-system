import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

const medicines = [
  { id: 1,  name: "Paracetamol 500mg",   category: "Pain Relief",   price: 25,   stock: 150, image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&q=80" },
  { id: 2,  name: "Amoxicillin 250mg",   category: "Antibiotic",    price: 45,   stock: 80,  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&q=80" },
  { id: 3,  name: "Omeprazole 20mg",     category: "Gastric",       price: 35,   stock: 100, image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&q=80" },
  { id: 4,  name: "Metformin 500mg",     category: "Diabetes",      price: 30,   stock: 120, image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&q=80" },
  { id: 5,  name: "Amlodipine 5mg",      category: "Heart",         price: 55,   stock: 60,  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&q=80" },
  { id: 6,  name: "Cetirizine 10mg",     category: "Allergy",       price: 20,   stock: 200, image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&q=80" },
  { id: 7,  name: "Vitamin C 500mg",     category: "Vitamins",      price: 15,   stock: 300, image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&q=80" },
  { id: 8,  name: "Ibuprofen 400mg",     category: "Pain Relief",   price: 30,   stock: 90,  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&q=80" },
  { id: 9,  name: "Insulin Glargine",    category: "Diabetes",      price: 850,  stock: 30,  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&q=80" },
  { id: 10, name: "Atorvastatin 10mg",   category: "Heart",         price: 65,   stock: 75,  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&q=80" },
  { id: 11, name: "Salbutamol Inhaler",  category: "Respiratory",   price: 450,  stock: 40,  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&q=80" },
  { id: 12, name: "Zinc Supplement",     category: "Vitamins",      price: 20,   stock: 250, image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&q=80" },
];

const categories = ["All", "Pain Relief", "Antibiotic", "Gastric", "Diabetes", "Heart", "Allergy", "Vitamins", "Respiratory"];

export default function Pharmacy() {
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState("");
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/api/patients")
      .then(r => r.json()).then(d => setPatients(Array.isArray(d) ? d : []));
    setOrders(JSON.parse(localStorage.getItem("pharmacyOrders") || "[]"));
  }, []);

  const filtered = medicines.filter(m => {
    const matchCat = activeCategory === "All" || m.category === activeCategory;
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const addToCart = (item) => {
    setCart(prev => {
      const exists = prev.find(c => c.id === item.id);
      if (exists) return prev.map(c => c.id === item.id ? {...c, qty: c.qty + 1} : c);
      return [...prev, {...item, qty: 1}];
    });
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(c => c.id !== id));
  const total = cart.reduce((sum, c) => sum + c.price * c.qty, 0);

  const handleOrder = () => {
    if (!selectedPatient || cart.length === 0) return;
    const patient = patients.find(p => p._id === selectedPatient);
    const newOrder = {
      id: Date.now(),
      patient: patient?.name,
      items: cart,
      total,
      status: "Dispensed",
      time: new Date().toLocaleTimeString()
    };
    const updated = [...orders, newOrder];
    setOrders(updated);
    localStorage.setItem("pharmacyOrders", JSON.stringify(updated));
    setCart([]);
    setMessage("✅ Prescription dispensed successfully!");
    setTimeout(() => setMessage(""), 3000);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="bg-pharmacy" style={{ fontFamily: "sans-serif", minHeight: "100vh" }}>
      <Navbar onLogout={handleLogout} />
      <div style={{ padding: "1.5rem" }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: "1.5rem" }}>💊 Pharmacy</h2>

        {message && (
          <div style={{ background: "#dcfce7", color: "#166534", padding: "12px 16px",
              borderRadius: 8, marginBottom: "1rem", fontWeight: 500 }}>{message}</div>
        )}

        <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 16 }}>
          {/* Medicines */}
          <div>
            <div style={{ display: "flex", gap: 12, marginBottom: "1rem" }}>
              <input placeholder="🔍 Search medicine..." value={search}
                onChange={e => setSearch(e.target.value)}
                style={{ flex: 1, padding: "10px 14px", border: "1px solid #d1d5db",
                  borderRadius: 8, fontSize: 14 }} />
            </div>

            <div style={{ display: "flex", gap: 8, marginBottom: "1rem", flexWrap: "wrap" }}>
              {categories.map(c => (
                <button key={c} onClick={() => setActiveCategory(c)}
                  style={{ padding: "5px 14px", borderRadius: 999, fontSize: 12, cursor: "pointer",
                    border: "1px solid #d1d5db", fontWeight: 500,
                    background: activeCategory === c ? "#2563eb" : "white",
                    color: activeCategory === c ? "white" : "#374151" }}>
                  {c}
                </button>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12 }}>
              {filtered.map(med => (
                <div key={med.id} style={{ background: "white", borderRadius: 12,
                    border: "1px solid #e5e7eb", padding: "1rem" }}>
                  <div style={{ fontSize: 32, marginBottom: 8, textAlign: "center" }}>💊</div>
                  <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 4 }}>{med.name}</div>
                  <div style={{ fontSize: 11, color: "#6b7280", marginBottom: 4 }}>{med.category}</div>
                  <div style={{ fontSize: 11, color: med.stock > 50 ? "#16a34a" : "#dc2626",
                      marginBottom: 8 }}>Stock: {med.stock}</div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 14, fontWeight: 700, color: "#2563eb" }}>
                      Rs. {med.price}
                    </span>
                    <button onClick={() => addToCart(med)}
                      style={{ padding: "4px 12px", background: "#2563eb", color: "white",
                        border: "none", borderRadius: 6, fontSize: 12, cursor: "pointer" }}>
                      + Add
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Cart */}
          <div style={{ background: "white", borderRadius: 12, border: "1px solid #e5e7eb",
              padding: "1rem", height: "fit-content" }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: "1rem" }}>🧾 Prescription</h3>

            <select value={selectedPatient} onChange={e => setSelectedPatient(e.target.value)}
              style={{ width: "100%", padding: "8px 12px", border: "1px solid #d1d5db",
                borderRadius: 8, fontSize: 13, marginBottom: 12 }}>
              <option value="">Select Patient</option>
              {patients.map(p => <option key={p._id} value={p._id}>{p.name}</option>)}
            </select>

            {cart.length === 0 ? (
              <p style={{ color: "#9ca3af", fontSize: 13, textAlign: "center", padding: "1rem" }}>
                No medicines added
              </p>
            ) : (
              <>
                {cart.map(c => (
                  <div key={c.id} style={{ display: "flex", justifyContent: "space-between",
                      alignItems: "center", padding: "8px 0", borderBottom: "1px solid #f3f4f6" }}>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 500 }}>{c.name}</div>
                      <div style={{ fontSize: 11, color: "#6b7280" }}>x{c.qty} × Rs.{c.price}</div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ fontSize: 13, fontWeight: 600 }}>Rs.{c.price * c.qty}</span>
                      <button onClick={() => removeFromCart(c.id)}
                        style={{ background: "#fee2e2", color: "#991b1b", border: "none",
                          borderRadius: 4, padding: "2px 8px", cursor: "pointer" }}>×</button>
                    </div>
                  </div>
                ))}
                <div style={{ display: "flex", justifyContent: "space-between",
                    padding: "12px 0", fontWeight: 700 }}>
                  <span>Total</span>
                  <span style={{ color: "#2563eb" }}>Rs. {total}</span>
                </div>
                <button onClick={handleOrder}
                  style={{ width: "100%", padding: "10px", background: "#059669", color: "white",
                    border: "none", borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: "pointer" }}>
                  Dispense Medicines
                </button>
              </>
            )}
          </div>
        </div>

        {/* Order History */}
        {orders.length > 0 && (
          <div style={{ background: "white", border: "1px solid #e5e7eb", borderRadius: 12,
              overflow: "hidden", marginTop: "2rem" }}>
            <div style={{ padding: "1rem 1.25rem", fontWeight: 600, fontSize: 14,
                borderBottom: "1px solid #e5e7eb" }}>Dispensing History</div>
            {orders.map((o, i) => (
              <div key={i} style={{ padding: "1rem 1.25rem", borderBottom: "1px solid #f3f4f6",
                  display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 13 }}>{o.patient}</div>
                  <div style={{ fontSize: 12, color: "#6b7280" }}>
                    {o.items.map(i => i.name).join(", ")}
                  </div>
                  <div style={{ fontSize: 11, color: "#9ca3af" }}>{o.time}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontWeight: 700, color: "#2563eb" }}>Rs. {o.total}</div>
                  <span style={{ fontSize: 11, padding: "2px 10px", borderRadius: 999,
                      background: "#dcfce7", color: "#166534", fontWeight: 600 }}>
                    {o.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}