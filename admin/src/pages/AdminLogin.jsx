import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { adminLogin } from "../services/api";
import { useAuth } from "../context/AuthContext";

function AdminLogin() {
  const navigate = useNavigate();
  const { user, token, login, logout } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [infoNotice, setInfoNotice] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (error) setError("");
  };

  const handleFillDemo = () => {
    setFormData({
      email: "admin@barberbook.com",
      password: "adminpassword123",
    });
    setInfoNotice("Demo admin credentials loaded!");
    setError("");
    setTimeout(() => setInfoNotice(""), 3500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setInfoNotice("");
    setLoading(true);

    try {
      const response = await adminLogin(formData);
      const { user: loggedInUser, token: authToken } = response.data;

      // Strict role verification for admin portal
      if (loggedInUser.role !== "admin") {
        setError("Invalid administrative credentials.");
        setLoading(false);
        return;
      }

      // Successful admin login
      login(loggedInUser, authToken);
      window.location.replace("/");
    } catch (err) {
      console.error("Admin Login Error:", err);
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else if (err.response?.status === 401 || err.response?.status === 403) {
        setError("Invalid administrative email or password.");
      } else {
        setError("Unable to connect to the authentication server.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="admin-login-wrapper">
      <div className="admin-login-backdrop">
        <div className="admin-glow-circle circle-1"></div>
        <div className="admin-glow-circle circle-2"></div>
      </div>

      <div className="admin-gateway-split-card">
        {/* Left Side: System Telemetry & Security Clearance */}
        <div className="admin-telemetry-panel">
          <div className="telemetry-inner">
            <div className="admin-badge-container">
              <span className="admin-badge-dot"></span>
              <span className="admin-badge-text">RESTRICTED EXECUTIVE CLEARANCE</span>
            </div>

            <div className="admin-portal-icon-box">
              <svg
                width="44"
                height="44"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#d4af37"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <circle cx="12" cy="11" r="2" />
                <path d="M12 13v3" />
              </svg>
            </div>

            <h2>BarberBook Command Center</h2>
            <p className="telemetry-subtitle">
              Centralized salon management, barber scheduling, service catalog
              and live appointment dispatch terminal.
            </p>

            {/* Live Operational Metrics */}
            <div className="telemetry-metrics-list">
              <div className="telemetry-metric-item">
                <span className="metric-status-led online"></span>
                <div>
                  <strong>Authentication Gateway</strong>
                  <p>Encrypted 256-Bit SSL Pipeline Active</p>
                </div>
              </div>

              <div className="telemetry-metric-item">
                <span className="metric-status-led online"></span>
                <div>
                  <strong>Database Synchronization</strong>
                  <p>Real-Time MongoDB Document Engine</p>
                </div>
              </div>

              <div className="telemetry-metric-item">
                <span className="metric-status-led online"></span>
                <div>
                  <strong>Automated Dispatcher</strong>
                  <p>Nodemailer Notification Daemon Online</p>
                </div>
              </div>
            </div>

            <div className="telemetry-security-seal">
              <span>🛡️</span>
              <span>Authorized personnel only. All access attempts are logged.</span>
            </div>
          </div>
        </div>

        {/* Right Side: Authentication Console */}
        <div className="admin-auth-panel">
          {/* Active Admin Session Status */}
          {token && user?.role === "admin" && (
            <div
              style={{
                background: "#f0fdf4",
                border: "1px solid #bbf7d0",
                borderRadius: "10px",
                padding: "14px 16px",
                marginBottom: "1.2rem",
                fontSize: "0.9rem",
                color: "#166534",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
                <span>
                  ✅ Signed in as <strong>{user.name || user.email}</strong> ({user.email})
                </span>
                <div style={{ display: "flex", gap: "8px" }}>
                  <button
                    type="button"
                    onClick={() => navigate("/")}
                    style={{
                      background: "#16a34a",
                      color: "#fff",
                      border: "none",
                      padding: "5px 12px",
                      borderRadius: "6px",
                      fontWeight: "700",
                      fontSize: "0.8rem",
                      cursor: "pointer",
                    }}
                  >
                    Go to Dashboard ⟶
                  </button>
                  <button
                    type="button"
                    onClick={logout}
                    style={{
                      background: "#f3f4f6",
                      color: "#374151",
                      border: "1px solid #d1d5db",
                      padding: "5px 10px",
                      borderRadius: "6px",
                      fontWeight: "600",
                      fontSize: "0.8rem",
                      cursor: "pointer",
                    }}
                  >
                    Log Out
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="admin-form-header">
            <div className="admin-badge-pill">ADMIN TERMINAL</div>
            <h1>Executive Sign In</h1>
            <p>Enter your administrative credentials to unlock system operations.</p>
          </div>

          {/* Quick Demo Credentials Pill */}
          <div className="admin-quick-fill-box">
            <div className="fill-info">
              <span className="fill-tag">Demo Admin Account</span>
              <code>admin@barberbook.com</code>
            </div>
            <button
              type="button"
              className="fill-action-btn"
              onClick={handleFillDemo}
              title="Click to fill form with demo admin credentials"
            >
              Fill Demo
            </button>
          </div>

          {/* Toast / Notice Banner */}
          {infoNotice && (
            <div className="admin-notice-banner">
              <span>ℹ️</span>
              <span>{infoNotice}</span>
            </div>
          )}

          {/* Error Banner */}
          {error && (
            <div className="admin-error-banner">
              <span>⚠️</span>
              <span>{error}</span>
            </div>
          )}

          {/* Admin Login Form */}
          <form className="admin-form-element" onSubmit={handleSubmit}>
            {/* Email Field */}
            <div className="admin-input-group">
              <label htmlFor="admin-email">Admin Email Address</label>
              <div className="admin-field-wrapper">
                <span className="field-svg-icon">✉️</span>
                <input
                  id="admin-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. admin@barberbook.com"
                  required
                  autoComplete="email"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="admin-input-group">
              <label htmlFor="admin-password">Administrative Password</label>
              <div className="admin-field-wrapper">
                <span className="field-svg-icon">🔒</span>
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter administrator password"
                  required
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="password-peek-btn"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "👁️" : "👁️‍🗨️"}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="btn btn-luxury-gold btn-full-width"
              disabled={loading}
            >
              {loading ? (
                <span>Verifying Security Clearance...</span>
              ) : (
                <span>Authenticate & Unlock Terminal ⟶</span>
              )}
            </button>
          </form>

          {/* Footer Back Link */}
          <div className="admin-auth-footer">
            <a href="http://localhost:5173" className="admin-return-link">
              ← Return to Customer Website (Port 5173)
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}

export default AdminLogin;
