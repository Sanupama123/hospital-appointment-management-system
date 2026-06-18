import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

const menu = [
  { id: 1, name: "Rice & Curry",      category: "Meals",    price: 350,  image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300&q=80" },
  { id: 2, name: "Chicken Soup",      category: "Soups",    price: 250,  image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=300&q=80" },
  { id: 3, name: "Fruit Salad",       category: "Healthy",  price: 200,  image: "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=300&q=80" },
  { id: 4, name: "Vegetable Soup",    category: "Soups",    price: 200,  image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=300&q=80" },
  { id: 5, name: "Bread & Butter",    category: "Light",    price: 150,  image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=300&q=80" },
  { id: 6, name: "Milk Porridge",     category: "Light",    price: 180,  image: "https://images.unsplash.com/photo-1517093157656-b9eccef91cb1?w=300&q=80" },
  { id: 7, name: "Grilled Chicken",   category: "Meals",    price: 450,  image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300&q=80" },
  { id: 8, name: "Fresh Juice",       category: "Drinks",   price: 150,  image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=300&q=80" },
  { id: 9, name: "Green Tea",         category: "Drinks",   price: 100,  image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=300&q=80" },
];

const categories = ["All", "Meals", "Soups", "Healthy", "Light", "Drinks"];

export default function FoodOrders() {
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState("");
  const [selectedRoom, setSelectedRoom] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/api/patients")
      .then(r => r.json()).then(d => setPatients(Array.isArray(d) ? d : []));
    setOrders(JSON.parse(localStorage.getItem("foodOrders") || "[]"));
  }, []);

  const filtered = activeCategory === "All" ? menu : menu.filter(m => m.category === activeCategory);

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
    if (!selectedPatient || !selectedRoom || cart.length === 0) return;
    const patient = patients.find(p => p._id === selectedPatient);
    const newOrder = {
      id: Date.now(),
      patient: patient?.name,
      room: selectedRoom,
      items: cart,
      total,
      status: "Preparing",
      time: new Date().toLocaleTimeString()
    };
    const updated = [...orders, newOrder];
    setOrders(updated);
    localStorage.setItem("foodOrders", JSON.stringify(updated));
    setCart([]);
    setMessage("✅ Order placed successfully!");
    setTimeout(() => setMessage(""), 3000);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="bg-food" style={{ fontFamily: "sans-serif", minHeight: "100vh" }}>
      <Navbar onLogout={handleLogout} />
      <div style={{ padding: "1.5rem" }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: "1.5rem" }}>🍽️ Food Orders</h2>

        {message && (
          <div style={{ background: "#dcfce7", color: "#166534", padding: "12px 16px",
              borderRadius: 8, marginBottom: "1rem", fontWeight: 500 }}>{message}</div>
        )}

        <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 16 }}>
          {/* Menu */}
          <div>
            {/* Categories */}
            <div style={{ display: "flex", gap: 8, marginBottom: "1rem", flexWrap: "wrap" }}>
              {categories.map(c => (
                <button key={c} onClick={() => setActiveCategory(c)}
                  style={{ padding: "6px 16px", borderRadius: 999, fontSize: 13, cursor: "pointer",
                    border: "1px solid #d1d5db", fontWeight: 500,
                    background: activeCategory === c ? "#2563eb" : "white",
                    color: activeCategory === c ? "white" : "#374151" }}>
                  {c}
                </button>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12 }}>
              {filtered.map(item => (
                <div key={item.id} style={{ background: "white", borderRadius: 12,
                    border: "1px solid #e5e7eb", overflow: "hidden" }}>
                  <img src={item.image} alt={item.name}
                    style={{ width: "100%", height: 120, objectFit: "cover" }} />
                  <div style={{ padding: "0.75rem" }}>
                    <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 4 }}>{item.name}</div>
                    <div style={{ fontSize: 11, color: "#6b7280", marginBottom: 8 }}>{item.category}</div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 14, fontWeight: 700, color: "#2563eb" }}>
                        Rs. {item.price}
                      </span>
                      <button onClick={() => addToCart(item)}
                        style={{ padding: "4px 12px", background: "#2563eb", color: "white",
                          border: "none", borderRadius: 6, fontSize: 12, cursor: "pointer" }}>
                        + Add
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Cart */}
          <div style={{ background: "white", borderRadius: 12, border: "1px solid #e5e7eb",
              padding: "1rem", height: "fit-content" }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: "1rem" }}>🛒 Order Summary</h3>

            <select value={selectedPatient} onChange={e => setSelectedPatient(e.target.value)}
              style={{ width: "100%", padding: "8px 12px", border: "1px solid #d1d5db",
                borderRadius: 8, fontSize: 13, marginBottom: 8 }}>
              <option value="">Select Patient</option>
              {patients.map(p => <option key={p._id} value={p._id}>{p.name}</option>)}
            </select>

            <input placeholder="Room Number (e.g. Room 101)" value={selectedRoom}
              onChange={e => setSelectedRoom(e.target.value)}
              style={{ width: "100%", padding: "8px 12px", border: "1px solid #d1d5db",
                borderRadius: 8, fontSize: 13, marginBottom: 12, boxSizing: "border-box" }} />

            {cart.length === 0 ? (
              <p style={{ color: "#9ca3af", fontSize: 13, textAlign: "center", padding: "1rem" }}>
                No items added
              </p>
            ) : (
              <>
                {cart.map(c => (
                  <div key={c.id} style={{ display: "flex", justifyContent: "space-between",
                      alignItems: "center", padding: "8px 0", borderBottom: "1px solid #f3f4f6" }}>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 500 }}>{c.name}</div>
                      <div style={{ fontSize: 11, color: "#6b7280" }}>x{c.qty} × Rs.{c.price}</div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ fontSize: 13, fontWeight: 600 }}>Rs.{c.price * c.qty}</span>
                      <button onClick={() => removeFromCart(c.id)}
                        style={{ background: "#fee2e2", color: "#991b1b", border: "none",
                          borderRadius: 4, padding: "2px 8px", cursor: "pointer", fontSize: 12 }}>×</button>
                    </div>
                  </div>
                ))}
                <div style={{ display: "flex", justifyContent: "space-between",
                    padding: "12px 0", fontWeight: 700 }}>
                  <span>Total</span>
                  <span style={{ color: "#2563eb" }}>Rs. {total}</span>
                </div>
                <button onClick={handleOrder}
                  style={{ width: "100%", padding: "10px", background: "#2563eb", color: "white",
                    border: "none", borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: "pointer" }}>
                  Place Order
                </button>
              </>
            )}
          </div>
        </div>

        {/* Orders History */}
        {orders.length > 0 && (
          <div style={{ background: "white", border: "1px solid #e5e7eb", borderRadius: 12,
              overflow: "hidden", marginTop: "2rem" }}>
            <div style={{ padding: "1rem 1.25rem", fontWeight: 600, fontSize: 14,
                borderBottom: "1px solid #e5e7eb" }}>Order History</div>
            {orders.map((o, i) => (
              <div key={i} style={{ padding: "1rem 1.25rem", borderBottom: "1px solid #f3f4f6",
                  display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 13 }}>{o.patient} — {o.room}</div>
                  <div style={{ fontSize: 12, color: "#6b7280" }}>
                    {o.items.map(i => i.name).join(", ")}
                  </div>
                  <div style={{ fontSize: 11, color: "#9ca3af" }}>{o.time}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontWeight: 700, color: "#2563eb" }}>Rs. {o.total}</div>
                  <span style={{ fontSize: 11, padding: "2px 10px", borderRadius: 999,
                      background: "#fef9c3", color: "#854d0e", fontWeight: 600 }}>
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