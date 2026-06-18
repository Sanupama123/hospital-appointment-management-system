import { useNavigate } from "react-router-dom";

export default function MedicarCenter() {
  const navigate = useNavigate();

  return (
    <div style={{ fontFamily: "sans-serif", minHeight: "100vh",
        background: "#f8fafc", color: "#111827" }}>

      {/* Hero Section */}
      <div style={{
        background: "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1600&q=80') center/cover no-repeat",
        minHeight: "100vh", display: "flex", flexDirection: "column"
      }}>

        {/* Navbar */}
        <div style={{ display: "flex", justifyContent: "space-between",
            alignItems: "center", padding: "1.2rem 3rem",
            background: "rgba(255,255,255,0.08)", backdropFilter: "blur(12px)",
            borderBottom: "1px solid rgba(255,255,255,0.15)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 40, height: 40, background: "#2563eb", borderRadius: 10,
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>🏥</div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 20, color: "white" }}>MediCare Center</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.6)" }}>Your Health, Our Priority</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={() => navigate("/")}
              style={{ padding: "8px 20px", background: "rgba(255,255,255,0.15)", color: "white",
                border: "1px solid rgba(255,255,255,0.3)", borderRadius: 8,
                fontSize: 14, cursor: "pointer" }}>
              Home
            </button>
            <button onClick={() => navigate("/login")}
              style={{ padding: "8px 20px", background: "#2563eb", color: "white",
                border: "none", borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: "pointer" }}>
              Sign In
            </button>
          </div>
        </div>

        {/* Hero Content */}
        <div style={{ flex: 1, display: "flex", alignItems: "center",
            justifyContent: "center", textAlign: "center", padding: "2rem" }}>
          <div>
            <div style={{ fontSize: 14, color: "#60a5fa", fontWeight: 600,
                letterSpacing: 3, marginBottom: 16, textTransform: "uppercase" }}>
              Welcome to MediCare Center
            </div>
            <h1 style={{ fontSize: 60, fontWeight: 900, color: "white",
                lineHeight: 1.1, marginBottom: 20, letterSpacing: "-2px" }}>
              Caring for Lives,<br />
              <span style={{ color: "#60a5fa" }}>Every Single Day</span>
            </h1>
            <p style={{ fontSize: 18, color: "rgba(255,255,255,0.8)",
                maxWidth: 600, margin: "0 auto 36px", lineHeight: 1.7 }}>
              MediCare Center is a leading healthcare facility dedicated to providing
              compassionate, world-class medical care to every patient we serve.
            </p>
            <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
              <button onClick={() => navigate("/login")}
                style={{ padding: "14px 40px", background: "#2563eb", color: "white",
                  border: "none", borderRadius: 10, fontSize: 16, fontWeight: 700,
                  cursor: "pointer", boxShadow: "0 4px 20px rgba(37,99,235,0.5)" }}>
                Book Appointment →
              </button>
              <button onClick={() => document.getElementById('about').scrollIntoView({behavior:'smooth'})}
                style={{ padding: "14px 40px", background: "rgba(255,255,255,0.12)",
                  color: "white", border: "1px solid rgba(255,255,255,0.3)",
                  borderRadius: 10, fontSize: 16, cursor: "pointer" }}>
                Learn More ↓
              </button>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div style={{ background: "rgba(37,99,235,0.9)", backdropFilter: "blur(12px)",
            padding: "1.5rem 3rem", display: "flex", justifyContent: "space-around" }}>
          {[
            { icon: "👨‍⚕️", value: "50+",  label: "Expert Doctors"      },
            { icon: "🏥", value: "200+", label: "Appointments Daily"   },
            { icon: "😊", value: "10K+", label: "Happy Patients"       },
            { icon: "⭐", value: "15+",  label: "Years of Excellence"  },
            { icon: "🏆", value: "25+",  label: "Awards Won"           },
          ].map((s, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 24, marginBottom: 4 }}>{s.icon}</div>
              <div style={{ fontSize: 24, fontWeight: 800, color: "white" }}>{s.value}</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.75)" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* About Section */}
      <div id="about" style={{ padding: "5rem 3rem", background: "white" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid",
            gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 13, color: "#2563eb", fontWeight: 700,
                letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>
              About Us
            </div>
            <h2 style={{ fontSize: 38, fontWeight: 800, lineHeight: 1.2,
                marginBottom: 20, color: "#111827" }}>
              Sri Lanka's Most Trusted<br />Healthcare Provider
            </h2>
            <p style={{ fontSize: 16, color: "#6b7280", lineHeight: 1.8, marginBottom: 16 }}>
              Founded in 2010, MediCare Center has been at the forefront of healthcare
              innovation in Sri Lanka. Our state-of-the-art facility is equipped with
              the latest medical technology and staffed by highly qualified professionals.
            </p>
            <p style={{ fontSize: 16, color: "#6b7280", lineHeight: 1.8, marginBottom: 28 }}>
              We believe that quality healthcare should be accessible to all.
              Our multidisciplinary team works tirelessly to ensure every patient
              receives personalized, compassionate care.
            </p>
            <button onClick={() => navigate("/login")}
              style={{ padding: "12px 32px", background: "#2563eb", color: "white",
                border: "none", borderRadius: 8, fontSize: 15, fontWeight: 600, cursor: "pointer" }}>
              Get Started Today →
            </button>
          </div>
          <div>
            <img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=80"
              alt="Hospital" style={{ width: "100%", borderRadius: 16,
                boxShadow: "0 20px 60px rgba(0,0,0,0.15)" }} />
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div style={{ padding: "5rem 3rem", background: "#f8fafc" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div style={{ fontSize: 13, color: "#2563eb", fontWeight: 700,
                letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>
              Our Services
            </div>
            <h2 style={{ fontSize: 36, fontWeight: 800, color: "#111827" }}>
              Comprehensive Healthcare Services
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}>
            {[
              { icon: "🫀", title: "Cardiology",         desc: "Advanced heart care with cutting-edge diagnostic and treatment options for all cardiac conditions." },
              { icon: "🧠", title: "Neurology",          desc: "Expert neurological care for brain, spine, and nervous system disorders with modern treatment." },
              { icon: "🦷", title: "Dental Care",        desc: "Complete dental services from routine checkups to advanced cosmetic and restorative dentistry." },
              { icon: "👶", title: "Pediatrics",         desc: "Specialized healthcare for children from newborns to adolescents in a child-friendly environment." },
              { icon: "🦴", title: "Orthopedics",        desc: "Expert care for bone, joint, and muscle conditions including sports injuries and joint replacement." },
              { icon: "👁️", title: "Ophthalmology",     desc: "Comprehensive eye care services including vision correction, cataract surgery, and eye disease treatment." },
              { icon: "🫁", title: "Pulmonology",        desc: "Specialized care for respiratory conditions including asthma, COPD, and sleep disorders." },
              { icon: "🧬", title: "Oncology",           desc: "Compassionate cancer care with the latest treatments, chemotherapy, and support services." },
              { icon: "🏥", title: "Emergency Care",     desc: "24/7 emergency services with rapid response teams and state-of-the-art trauma facilities." },
            ].map((s, i) => (
              <div key={i} style={{ background: "white", borderRadius: 16, padding: "1.75rem",
                  border: "1px solid #e5e7eb", transition: "transform 0.2s",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
                <div style={{ fontSize: 36, marginBottom: 16 }}>{s.icon}</div>
                <div style={{ fontWeight: 700, fontSize: 17, marginBottom: 10, color: "#111827" }}>
                  {s.title}
                </div>
                <p style={{ fontSize: 14, color: "#6b7280", lineHeight: 1.7 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div style={{ padding: "5rem 3rem", background: "white" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div style={{ fontSize: 13, color: "#2563eb", fontWeight: 700,
                letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>
              Why Choose Us
            </div>
            <h2 style={{ fontSize: 36, fontWeight: 800, color: "#111827" }}>
              What Makes Us Different
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24 }}>
            {[
              { icon: "🏆", title: "Award Winning",    desc: "Recognized by multiple healthcare organizations for excellence in patient care." },
              { icon: "🔬", title: "Latest Technology", desc: "Equipped with state-of-the-art medical equipment and diagnostic tools." },
              { icon: "💊", title: "Expert Team",       desc: "Board-certified specialists with decades of combined experience." },
              { icon: "❤️", title: "Patient First",    desc: "Every decision we make is centered around patient wellbeing and comfort." },
            ].map((w, i) => (
              <div key={i} style={{ textAlign: "center", padding: "1.5rem",
                  background: "#f8fafc", borderRadius: 16, border: "1px solid #e5e7eb" }}>
                <div style={{ fontSize: 40, marginBottom: 16 }}>{w.icon}</div>
                <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 10, color: "#111827" }}>
                  {w.title}
                </div>
                <p style={{ fontSize: 13, color: "#6b7280", lineHeight: 1.7 }}>{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div style={{ padding: "5rem 3rem",
          background: "linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)" }}>
        <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: 38, fontWeight: 800, color: "white", marginBottom: 16 }}>
            Ready to Get Started?
          </h2>
          <p style={{ fontSize: 18, color: "rgba(255,255,255,0.8)", marginBottom: 36 }}>
            Book your appointment today and experience world-class healthcare
            at MediCare Center.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center",
              flexWrap: "wrap", marginBottom: "3rem" }}>
            <button onClick={() => navigate("/login")}
              style={{ padding: "14px 40px", background: "white", color: "#2563eb",
                border: "none", borderRadius: 10, fontSize: 16, fontWeight: 700,
                cursor: "pointer" }}>
              Book Appointment →
            </button>
            <a href="tel:+94112345678"
              style={{ padding: "14px 40px", background: "rgba(255,255,255,0.15)",
                color: "white", border: "1px solid rgba(255,255,255,0.3)",
                borderRadius: 10, fontSize: 16, textDecoration: "none",
                display: "flex", alignItems: "center" }}>
              📞 Call Us Now
            </a>
            <button onClick={() => navigate("/thankyou")}
              style={{ padding: "14px 40px", background: "rgba(255,255,255,0.15)",
                color: "white", border: "1px solid rgba(255,255,255,0.3)",
                borderRadius: 10, fontSize: 16, cursor: "pointer" }}>
                👋 Thank You
            </button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}>
            {[
              { icon: "📍", title: "Address",   value: "No. 123, Hospital Road,\nColombo 07, Sri Lanka" },
              { icon: "📞", title: "Phone",     value: "+94 11 234 5678\n+94 77 234 5678" },
              { icon: "🕐", title: "Hours",     value: "Mon-Fri: 8AM - 8PM\nSat-Sun: 9AM - 5PM" },
            ].map((c, i) => (
              <div key={i} style={{ background: "rgba(255,255,255,0.1)",
                  borderRadius: 12, padding: "1.25rem",
                  border: "1px solid rgba(255,255,255,0.2)" }}>
                <div style={{ fontSize: 24, marginBottom: 8 }}>{c.icon}</div>
                <div style={{ fontWeight: 600, color: "white", marginBottom: 8 }}>{c.title}</div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.75)", lineHeight: 1.6,
                    whiteSpace: "pre-line" }}>{c.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{ background: "#0f172a", padding: "1.5rem 3rem",
          display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, background: "#2563eb", borderRadius: 8,
              display: "flex", alignItems: "center", justifyContent: "center" }}>🏥</div>
          <span style={{ color: "white", fontWeight: 700 }}>MediCare Center</span>
        </div>
        <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 13 }}>
          © 2026 MediCare Center. All rights reserved.
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          {["Privacy Policy", "Terms of Service", "Contact"].map((l, i) => (
            <span key={i} style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, cursor: "pointer" }}>
              {l}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}