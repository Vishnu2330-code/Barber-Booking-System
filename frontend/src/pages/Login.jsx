import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { loginUser } from "../services/api";
import { useAuth } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [loginData, setLoginData] = useState({
    email: location.state?.email || "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(location.state?.successMessage || "");

  useEffect(() => {
    if (location.state?.email) {
      setLoginData((prev) => ({
        ...prev,
        email: location.state.email,
      }));
    }
    if (location.state?.successMessage) {
      setSuccess(location.state.successMessage);
    }
  }, [location.state]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLoginData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (error) setError("");
  };

  const handleFillDemoClient = () => {
    setLoginData({
      email: "client@example.com",
      password: "password123",
    });
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const response = await loginUser(loginData);
      const { user, token } = response.data;

      // Ensure admin cannot log in via user login
      if (user.role === "admin") {
        setError("Invalid email or password.");
        setLoading(false);
        return;
      }

      login(user, token);
      navigate("/profile");
    } catch (err) {
      console.error("Login Error:", err);
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError("Invalid email or password.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="luxury-auth-page">
      <div className="auth-ambient-glow auth-glow-1"></div>
      <div className="auth-ambient-glow auth-glow-2"></div>

      <div className="luxury-auth-container reveal-scale">
        {/* Left: Atmospheric Lounge Branding */}
        <div className="auth-showcase-panel">
          <div className="showcase-content">
            <div className="showcase-brand-badge">
              <span>✂️</span>
              <span>BARBERBOOK LOUNGE</span>
            </div>

            <h2>Welcome Back, Gentleman</h2>
            <p className="showcase-quote">
              "A well-groomed gentleman commands respect before uttering a single word."
            </p>

            <div className="showcase-perks-list">
              <div className="showcase-perk-item">
                <span className="perk-bullet">⚡</span>
                <div>
                  <strong>Instant Reservation</strong>
                  <p>Book your favorite chair in under 30 seconds.</p>
                </div>
              </div>

              <div className="showcase-perk-item">
                <span className="perk-bullet">🔄</span>
                <div>
                  <strong>Flexible Rescheduling</strong>
                  <p>Modify or adjust your booking anytime from your profile.</p>
                </div>
              </div>

              <div className="showcase-perk-item">
                <span className="perk-bullet">👑</span>
                <div>
                  <strong>Zero-Wait Priority</strong>
                  <p>Your chair is reserved and sanitized the moment you arrive.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Frosted Login Card */}
        <div className="auth-form-panel">
          <div className="auth-card-top">
            <span className="auth-eyebrow">CLIENT LOGIN</span>
            <h1>Access Your Lounge</h1>
            <p className="auth-subtitle">
              Sign in to manage your appointments and stylist preferences.
            </p>
          </div>

          {/* Success Message */}
          {success && (
            <div className="auth-alert-box success">
              <span>✅</span>
              <span>{success}</span>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="auth-alert-box error">
              <span>⚠️</span>
              <span>{error}</span>
            </div>
          )}

          {/* Form */}
          <form className="luxury-form-element" onSubmit={handleSubmit}>
            {/* Email Field */}
            <div className="luxury-input-group">
              <label htmlFor="email">Email Address</label>
              <div className="input-field-wrapper">
                <span className="field-icon">✉️</span>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={loginData.email}
                  onChange={handleChange}
                  placeholder="e.g. client@example.com"
                  required
                  autoComplete="email"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="luxury-input-group">
              <label htmlFor="password">Password</label>
              <div className="input-field-wrapper">
                <span className="field-icon">🔒</span>
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={loginData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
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
              {loading ? "Signing in..." : "Sign In to Lounge ⟶"}
            </button>
          </form>

          {/* Card Footer */}
          <div className="auth-card-bottom-links">
            <p>
              New to BarberBook?{" "}
              <Link to="/register" className="auth-highlight-link">
                Create Account
              </Link>
            </p>
            <Link to="/" className="auth-return-home-link">
              ← Return to Website
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Login;
