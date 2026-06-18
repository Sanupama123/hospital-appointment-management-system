import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div style={{
      minHeight: "100vh", fontFamily: "sans-serif",
      background: "linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url('https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1600&q=80') center/cover no-repeat fixed",
      display: "flex", flexDirection: "column"
    }}>

      {/* Navbar */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "1rem 2.5rem", background: "rgba(255,255,255,0.08)",
        backdropFilter: "blur(10px)", borderBottom: "1px solid rgba(255,255,255,0.15)"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 36, height: 36, background: "#2563eb", borderRadius: 10,
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🏥</div>
          <span style={{ fontWeight: 800, fontSize: 20, color: "white" }}>MediCare</span>
        </div>
        <button onClick={() => navigate("/login")}
          style={{ padding: "8px 24px", background: "#2563eb", color: "white",
            border: "none", borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: "pointer" }}>
          Sign In
        </button>
      </div>

      {/* Hero */}
      <div style={{
        flex: 1, display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        textAlign: "center", padding: "2rem"
      }}>
        <div style={{ background: "rgba(37,99,235,0.15)", backdropFilter: "blur(8px)",
            border: "1px solid rgba(255,255,255,0.2)", borderRadius: 16,
            padding: "3rem 4rem", maxWidth: 700 }}>

          <div style={{ fontSize: 48, marginBottom: 16 }}>🏥</div>

          <h1 style={{ fontSize: 52, fontWeight: 800, color: "white",
              lineHeight: 1.15, marginBottom: 16, letterSpacing: "-1px" }}>
            Welcome to<br />
            <span style={{ color: "#60a5fa" }}>MediCare</span>
          </h1>

          <p style={{ fontSize: 18, color: "rgba(255,255,255,0.85)",
              marginBottom: 32, lineHeight: 1.6, maxWidth: 500, margin: "0 auto 32px" }}>
            Your trusted Hospital Appointment Management System.
            Book appointments, manage doctors & patients with ease.
          </p>

          <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
            <button onClick={() => navigate("/login")}
              style={{ padding: "14px 36px", background: "#2563eb", color: "white",
                border: "none", borderRadius: 10, fontSize: 16, fontWeight: 700,
                cursor: "pointer" }}>
              Get Started →
            </button>
            <button onClick={() => navigate("/login")}
              style={{ padding: "14px 36px", background: "rgba(255,255,255,0.15)",
                color: "white", border: "1px solid rgba(255,255,255,0.3)",
                borderRadius: 10, fontSize: 16, fontWeight: 600, cursor: "pointer" }}>
              Sign In
            </button>
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: "flex", gap: 24, marginTop: 40, flexWrap: "wrap", justifyContent: "center" }}>
          {[
            { icon: "👨‍⚕️", label: "Expert Doctors",    value: "50+"  },
            { icon: "🏥", label: "Appointments Daily", value: "200+" },
            { icon: "😊", label: "Happy Patients",     value: "10K+" },
            { icon: "⭐", label: "Years of Service",   value: "15+"  },
          ].map((s, i) => (
            <div key={i} style={{
              background: "rgba(255,255,255,0.1)", backdropFilter: "blur(8px)",
              border: "1px solid rgba(255,255,255,0.2)", borderRadius: 12,
              padding: "1rem 1.5rem", textAlign: "center", minWidth: 130
            }}>
              <div style={{ fontSize: 28, marginBottom: 4 }}>{s.icon}</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: "white" }}>{s.value}</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.7)" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
      {/* Stats section එක අවසන් වන </div> එකට පහළින් */}
      <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
        <span onClick={() => navigate("/center")} style={{ color: "rgba(255,255,255,0.6)",
          cursor: "pointer", textDecoration: "underline" }}>
          About MediCare Center
        </span>
      </div>
      



      {/* Footer */}
      <div style={{ textAlign: "center", padding: "1rem",
          color: "rgba(255,255,255,0.5)", fontSize: 13 }}>
        © 2026 MediCare Hospital Management System
      </div>
    </div>
  );
}