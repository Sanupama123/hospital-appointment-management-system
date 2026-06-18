import { useNavigate } from "react-router-dom";

export default function Navbar({ onLogout }) {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  return (
    <div style={{
      background: "white", borderBottom: "1px solid #e5e7eb",
      padding: "0 1.5rem", height: 56, display: "flex",
      alignItems: "center", justifyContent: "space-between",
      boxShadow: "0 1px 4px rgba(0,0,0,0.06)"
    }}>

      {/* Left — Logo + Nav Links */}
      <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, background: "#2563eb", borderRadius: 8,
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "white", fontSize: 16 }}>🏥</div>
          <span style={{ fontWeight: 700, fontSize: 16, color: "#111827" }}>MediCare</span>
        </div>

        <div style={{ display: "flex", gap: 4 }}>
          {[
            { label: "Dashboard",    path: "/dashboard" },
            { label: "Appointments", path: "/appointments" },
            { label: "Doctors",      path: "/doctors" },
            { label: "Patients",     path: "/patients" },
            { label: "Rooms", path: "/rooms" },
            { label: "Food",     path: "/food"     },
            { label: "Pharmacy", path: "/pharmacy" },
            
            { label: "Reviews",  path: "/reviews"  },
            { label: "Bill", path: "/bill" },
          ].map((item, i) => {
            const isActive = window.location.pathname === item.path;
            return (
              <span key={i} onClick={() => navigate(item.path)}
                style={{
                  fontSize: 14, cursor: "pointer", padding: "6px 14px",
                  borderRadius: 8, fontWeight: isActive ? 600 : 400,
                  color: isActive ? "#2563eb" : "#374151",
                  background: isActive ? "#eff6ff" : "transparent",
                  transition: "all 0.15s"
                }}>
                {item.label}
              </span>
            );
          })}
        </div>
      </div>

      {/* Right — User + Logout */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 30, height: 30, borderRadius: "50%", background: "#dbeafe",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 11, fontWeight: 700, color: "#1d4ed8" }}>
            {user.name?.slice(0, 2).toUpperCase() || "AD"}
          </div>
          <span style={{ fontSize: 13, color: "#374151", fontWeight: 500 }}>
            {user.name || "Admin"}
          </span>
        </div>
        <button onClick={onLogout}
          style={{ fontSize: 13, padding: "6px 14px", background: "#fee2e2",
            color: "#991b1b", border: "none", borderRadius: 6, cursor: "pointer",
            fontWeight: 500 }}>
          Logout
        </button>
      </div>
    </div>
  );
}