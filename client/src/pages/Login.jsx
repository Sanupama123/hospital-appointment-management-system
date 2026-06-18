import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        navigate("/dashboard");
      } else {
        setError(data.message || "Login failed.");
      }
    } catch {
      setError("Server error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center",
        justifyContent: "center", background: "#f0f4ff", fontFamily: "sans-serif" }}>
      <div style={{ background: "white", borderRadius: 16, padding: "2.5rem",
          width: "100%", maxWidth: 400, boxShadow: "0 4px 24px rgba(0,0,0,0.08)" }}>
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div style={{ width: 56, height: 56, background: "#2563eb", borderRadius: 14,
              display: "flex", alignItems: "center", justifyContent: "center",
              margin: "0 auto 12px", fontSize: 28 }}>🏥</div>
          <h2 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>MediCare Hospital</h2>
          <p style={{ fontSize: 13, color: "#6b7280", marginTop: 4 }}>Sign in to your account</p>
        </div>

        {error && (
          <div style={{ background: "#fee2e2", color: "#991b1b", fontSize: 13,
              padding: "10px 14px", borderRadius: 8, marginBottom: "1rem" }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "1rem" }}>
            <label style={{ display: "block", fontSize: 13, fontWeight: 500,
                color: "#374151", marginBottom: 6 }}>Email</label>
            <input type="email" name="email" placeholder="doctor@medicare.com"
              value={formData.email} onChange={handleChange} required
              style={{ width: "100%", padding: "10px 14px", fontSize: 14,
                border: "1px solid #d1d5db", borderRadius: 8, outline: "none",
                boxSizing: "border-box" }} />
          </div>

          <div style={{ marginBottom: "1.5rem" }}>
            <label style={{ display: "block", fontSize: 13, fontWeight: 500,
                color: "#374151", marginBottom: 6 }}>Password</label>
            <input type="password" name="password" placeholder="••••••••"
              value={formData.password} onChange={handleChange} required
              style={{ width: "100%", padding: "10px 14px", fontSize: 14,
                border: "1px solid #d1d5db", borderRadius: 8, outline: "none",
                boxSizing: "border-box" }} />
          </div>

          <button type="submit" disabled={loading}
            style={{ width: "100%", padding: 11, fontSize: 14, fontWeight: 600,
              background: loading ? "#93c5fd" : "#2563eb", color: "white",
              border: "none", borderRadius: 8, cursor: "pointer" }}>
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}