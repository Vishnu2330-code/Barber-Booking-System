import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/api";

function Register() {
  const navigate = useNavigate();

  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setRegisterData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (registerData.password !== registerData.confirmPassword) {
      setError("Passwords do not match. Please verify.");
      return;
    }

    if (registerData.password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    setLoading(true);

    try {
      await registerUser({
        name: registerData.name,
        email: registerData.email,
        phone: registerData.phone,
        password: registerData.password,
      });

      setSuccess("Account created successfully! Redirecting to login...");

      setTimeout(() => {
        navigate("/login", {
          state: {
            successMessage: "Account created successfully! Please sign in with your email and password.",
            email: registerData.email,
          },
        });
      }, 1200);
    } catch (err) {
      console.error("Registration Error:", err);
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError("Unable to register account. Please try again.");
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
        {/* Left: Club Membership Perks */}
        <div className="auth-showcase-panel">
          <div className="showcase-content">
            <div className="showcase-brand-badge">
              <span>👑</span>
              <span>BARBERBOOK SOCIETY</span>
            </div>

            <h2>Join The Gentlemen's Grooming Society</h2>
            <p className="showcase-quote">
              "Invest in your hair and grooming — it is the crown you never take off."
            </p>

            <div className="showcase-perks-list">
              <div className="showcase-perk-item">
                <span className="perk-bullet">⭐</span>
                <div>
                  <strong>Exclusive VIP Benefits</strong>
                  <p>Priority access to weekend slots and prime festive appointments.</p>
                </div>
              </div>

              <div className="showcase-perk-item">
                <span className="perk-bullet">📱</span>
                <div>
                  <strong>Automated Appointment Alerts</strong>
                  <p>Get instant booking receipts and polite calendar notifications.</p>
                </div>
              </div>

              <div className="showcase-perk-item">
                <span className="perk-bullet">💈</span>
                <div>
                  <strong>Preferred Stylist Memory</strong>
                  <p>Your favorite cuts and barber notes saved to your client card.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Registration Form */}
        <div className="auth-form-panel">
          <div className="auth-card-top">
            <span className="auth-eyebrow">NEW MEMBERSHIP</span>
            <h1>Create Account</h1>
            <p className="auth-subtitle">
              Join thousands of well-groomed gentlemen in Madurai.
            </p>
          </div>

          {/* Success Alert */}
          {success && (
            <div className="auth-alert-box success">
              <span>✅</span>
              <span>{success}</span>
            </div>
          )}

          {/* Error Alert */}
          {error && (
            <div className="auth-alert-box error">
              <span>⚠️</span>
              <span>{error}</span>
            </div>
          )}

          {/* Register Form */}
          <form className="luxury-form-element" onSubmit={handleSubmit}>
            {/* Full Name */}
            <div className="luxury-input-group">
              <label htmlFor="name">Full Name</label>
              <div className="input-field-wrapper">
                <span className="field-icon">👤</span>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={registerData.name}
                  onChange={handleChange}
                  placeholder="e.g. Vignesh Sundaram"
                  required
                />
              </div>
            </div>

            {/* Email Address */}
            <div className="luxury-input-group">
              <label htmlFor="email">Email Address</label>
              <div className="input-field-wrapper">
                <span className="field-icon">✉️</span>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={registerData.email}
                  onChange={handleChange}
                  placeholder="e.g. vignesh@example.com"
                  required
                  autoComplete="email"
                />
              </div>
            </div>

            {/* Phone */}
            <div className="luxury-input-group">
              <label htmlFor="phone">Phone Number</label>
              <div className="input-field-wrapper">
                <span className="field-icon">📞</span>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={registerData.phone}
                  onChange={handleChange}
                  placeholder="e.g. 9876543210"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="luxury-input-group">
              <label htmlFor="password">Password (min. 6 characters)</label>
              <div className="input-field-wrapper">
                <span className="field-icon">🔒</span>
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={registerData.password}
                  onChange={handleChange}
                  placeholder="Create a secure password"
                  required
                  minLength={6}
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

            {/* Confirm Password */}
            <div className="luxury-input-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <div className="input-field-wrapper">
                <span className="field-icon">🔒</span>
                <input
                  type={showPassword ? "text" : "password"}
                  id="confirmPassword"
                  name="confirmPassword"
                  value={registerData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  required
                  minLength={6}
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="btn btn-luxury-gold btn-full-width"
              disabled={loading || Boolean(success)}
            >
              {loading
                ? "Creating Your Account..."
                : success
                ? "Redirecting to Login..."
                : "Complete Registration ⟶"}
            </button>
          </form>

          {/* Footer Navigation */}
          <div className="auth-card-bottom-links">
            <p>
              Already a society member?{" "}
              <Link to="/login" className="auth-highlight-link">
                Sign In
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

export default Register;
