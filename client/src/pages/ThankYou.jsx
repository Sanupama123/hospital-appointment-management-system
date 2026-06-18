import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function ThankYou() {
  const navigate = useNavigate();
  const [count, setCount] = useState(10);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          navigate("/");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{
      minHeight: "100vh", fontFamily: "sans-serif",
      background: "linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.65)), url('https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1600&q=80') center/cover no-repeat fixed",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      textAlign: "center", padding: "2rem"
    }}>

      {/* Card */}
      <div style={{
        background: "rgba(255,255,255,0.1)", backdropFilter: "blur(20px)",
        border: "1px solid rgba(255,255,255,0.2)", borderRadius: 24,
        padding: "4rem 5rem", maxWidth: 650
      }}>

        {/* Icon */}
        <div style={{ fontSize: 80, marginBottom: 24 }}>🏥</div>

        {/* Title */}
        <h1 style={{ fontSize: 48, fontWeight: 900, color: "white",
            marginBottom: 16, letterSpacing: "-1px" }}>
          Thank You!
        </h1>

        <div style={{ width: 60, height: 4, background: "#60a5fa",
            borderRadius: 2, margin: "0 auto 24px" }} />

        <p style={{ fontSize: 20, color: "rgba(255,255,255,0.9)",
            lineHeight: 1.7, marginBottom: 12 }}>
          Thank you for choosing <strong style={{ color: "#60a5fa" }}>MediCare Center</strong>.
        </p>

        <p style={{ fontSize: 16, color: "rgba(255,255,255,0.75)",
            lineHeight: 1.8, marginBottom: 32, maxWidth: 480, margin: "0 auto 32px" }}>
          Your health is our highest priority. We are committed to providing
          you with the best medical care and support throughout your journey
          to recovery.
        </p>

        {/* Features */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 36 }}>
          {[
            { icon: "❤️", text: "Compassionate Care"      },
            { icon: "🔬", text: "Advanced Treatment"      },
            { icon: "👨‍⚕️", text: "Expert Doctors"        },
            { icon: "🕐", text: "24/7 Support"            },
          ].map((f, i) => (
            <div key={i} style={{
              background: "rgba(255,255,255,0.1)",
              border: "1px solid rgba(255,255,255,0.2)",
              borderRadius: 10, padding: "10px 16px",
              display: "flex", alignItems: "center", gap: 10
            }}>
              <span style={{ fontSize: 20 }}>{f.icon}</span>
              <span style={{ fontSize: 14, color: "white", fontWeight: 500 }}>{f.text}</span>
            </div>
          ))}
        </div>

        {/* Quote */}
        <div style={{
          background: "rgba(37,99,235,0.3)", border: "1px solid rgba(96,165,250,0.4)",
          borderRadius: 12, padding: "1rem 1.5rem", marginBottom: 32
        }}>
          <p style={{ fontSize: 15, color: "rgba(255,255,255,0.9)",
              fontStyle: "italic", lineHeight: 1.7, margin: 0 }}>
            "The greatest medicine of all is teaching people how not to need it."
          </p>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", marginTop: 8 }}>
            — Hippocrates
          </p>
        </div>

        {/* Countdown */}
        <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", marginBottom: 20 }}>
          Redirecting to home in <span style={{ color: "#60a5fa", fontWeight: 700 }}>{count}</span> seconds...
        </p>

        {/* Buttons */}
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={() => navigate("/")}
            style={{ padding: "12px 32px", background: "#2563eb", color: "white",
              border: "none", borderRadius: 10, fontSize: 15, fontWeight: 700,
              cursor: "pointer" }}>
            🏠 Go to Home
          </button>
          <button onClick={() => navigate("/center")}
            style={{ padding: "12px 32px", background: "rgba(255,255,255,0.15)",
              color: "white", border: "1px solid rgba(255,255,255,0.3)",
              borderRadius: 10, fontSize: 15, cursor: "pointer" }}>
            🏥 MediCare Center
          </button>
          <button onClick={() => navigate("/dashboard")}
            style={{ padding: "12px 32px", background: "rgba(255,255,255,0.15)",
              color: "white", border: "1px solid rgba(255,255,255,0.3)",
              borderRadius: 10, fontSize: 15, cursor: "pointer" }}>
            📊 Dashboard
          </button>
        </div>
      </div>

      {/* Footer */}
      <p style={{ marginTop: 32, fontSize: 13, color: "rgba(255,255,255,0.4)" }}>
        © 2026 MediCare Center — Your Health, Our Priority
      </p>
    </div>
  );
}