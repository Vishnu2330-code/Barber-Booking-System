import { useState, useEffect, useMemo } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { createBooking, getServices, getBarbers } from "../services/api";

const timeSlots = [
  { period: "Morning", slots: ["09:00 AM", "10:00 AM", "11:00 AM"] },
  { period: "Afternoon", slots: ["12:00 PM", "02:00 PM", "03:00 PM", "04:00 PM"] },
  { period: "Evening", slots: ["05:00 PM", "06:00 PM", "07:00 PM"] },
];

function Booking() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, token } = useAuth();

  const [bookingData, setBookingData] = useState({
    barber: "",
    service: "",
    date: new Date().toISOString().split("T")[0],
    time: "",
    notes: "",
  });

  const [servicesList, setServicesList] = useState([
    { name: "Hair Cut", price: 200, duration: 30, icon: "✂️" },
    { name: "Beard Trim", price: 100, duration: 20, icon: "🧔" },
    { name: "Hair & Beard", price: 250, duration: 45, icon: "💇" },
    { name: "Hair Styling", price: 300, duration: 40, icon: "💈" },
    { name: "Charcoal Facial Spa", price: 500, duration: 45, icon: "✨" },
    { name: "Royal Head Massage", price: 250, duration: 30, icon: "💆" },
  ]);

  const [barbersList, setBarbersList] = useState([
    { name: "Arun Kumar", role: "Senior Hair Architect", rating: "4.9" },
    { name: "Karthik Raj", role: "Beard Specialist", rating: "4.8" },
    { name: "Vijay Kumar", role: "Modern Stylist", rating: "4.9" },
    { name: "Surya Prakash", role: "Beard & Scalp Expert", rating: "4.7" },
    { name: "Rahul Kumar", role: "Executive Grooming", rating: "4.9" },
    { name: "Ajay Raj", role: "Trend Stylist", rating: "4.8" },
  ]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Preselect from URL parameters
  useEffect(() => {
    const query = new URLSearchParams(location.search);
    const preService = query.get("service");
    const preBarber = query.get("barber");

    if (preService || preBarber) {
      setBookingData((prev) => ({
        ...prev,
        ...(preService ? { service: preService } : {}),
        ...(preBarber ? { barber: preBarber } : {}),
      }));
    }
  }, [location.search]);

  // Load from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [servicesRes, barbersRes] = await Promise.all([
          getServices(),
          getBarbers(),
        ]);

        if (Array.isArray(servicesRes.data) && servicesRes.data.length > 0) {
          setServicesList(servicesRes.data);
        }
        if (Array.isArray(barbersRes.data) && barbersRes.data.length > 0) {
          setBarbersList(
            barbersRes.data.map((b) => ({
              name: b.name,
              role: b.specialization || "Stylist",
              rating: b.rating || "4.8",
            }))
          );
        }
      } catch (err) {
        console.log("Using default services & barbers list for booking");
      }
    };

    fetchData();
  }, []);

  const selectedServiceObj = useMemo(() => {
    return servicesList.find((s) => s.name === bookingData.service);
  }, [servicesList, bookingData.service]);

  const selectedBarberObj = useMemo(() => {
    return barbersList.find((b) => b.name === bookingData.barber);
  }, [barbersList, bookingData.barber]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBookingData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (error) setError("");
  };

  const handleSelectTime = (slot) => {
    setBookingData((prev) => ({ ...prev, time: slot }));
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!token) {
      setError("Please sign in or create an account to confirm your appointment.");
      return;
    }

    if (!bookingData.service) {
      setError("Please choose a service for your appointment.");
      return;
    }

    if (!bookingData.barber) {
      setError("Please select a barber.");
      return;
    }

    if (!bookingData.time) {
      setError("Please pick an appointment time slot.");
      return;
    }

    setLoading(true);

    try {
      await createBooking(bookingData, token);
      setSuccess("Your appointment is confirmed! Redirecting to your appointments...");
      setTimeout(() => {
        navigate("/profile");
      }, 1400);
    } catch (err) {
      console.error("Booking Error:", err);
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError("Unable to complete booking. Please verify your details.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="booking-page-wrapper">
      {/* Header */}
      <section className="booking-hero-header">
        <div className="booking-glow-orb"></div>
        <div className="container">
          <div className="booking-header-content reveal-up">
            <span className="booking-eyebrow">PRIORITY RESERVATIONS</span>
            <h1>Book Your Grooming Chair</h1>
            <p>
              Select your master artisan, preferred service, date and time for a
              frictionless salon experience with zero wait.
            </p>
          </div>
        </div>
      </section>

      {/* Main Suite */}
      <section className="booking-suite-section">
        <div className="container">
          {/* Guest Notice if not logged in */}
          {!user && (
            <div className="booking-guest-callout reveal-up">
              <div className="callout-left">
                <span className="callout-icon">🔐</span>
                <div>
                  <strong>Customer Login Required For Confirmation</strong>
                  <p>You can customize your appointment below, but you will need an account to save it.</p>
                </div>
              </div>
              <Link to="/login" className="btn btn-luxury-outline btn-sm">
                Sign In First ⟶
              </Link>
            </div>
          )}

          <div className="booking-layout-grid">
            {/* Left: Interactive Form */}
            <div className="booking-form-card reveal-up">
              <form onSubmit={handleSubmit}>
                {/* Error Banner */}
                {error && (
                  <div className="booking-alert-error">
                    <span>⚠️</span>
                    <span>{error}</span>
                  </div>
                )}

                {/* Success Banner */}
                {success && (
                  <div className="booking-alert-success">
                    <span>✅</span>
                    <span>{success}</span>
                  </div>
                )}

                {/* Step 1: Select Service */}
                <div className="booking-section-block">
                  <div className="block-step-title">
                    <span className="step-circle">1</span>
                    <h3>Select Signature Service</h3>
                  </div>

                  <div className="service-selection-chips">
                    {servicesList.map((srv) => {
                      const isSelected = bookingData.service === srv.name;
                      return (
                        <div
                          key={srv.name}
                          className={`service-chip ${isSelected ? "selected" : ""}`}
                          onClick={() =>
                            setBookingData((p) => ({ ...p, service: srv.name }))
                          }
                          role="button"
                          tabIndex={0}
                        >
                          <span className="chip-icon">{srv.icon || "✂️"}</span>
                          <div className="chip-info">
                            <strong>{srv.name}</strong>
                            <span>{srv.duration || 30} mins</span>
                          </div>
                          <span className="chip-price">₹{srv.price}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Select Barber */}
                <div className="booking-section-block">
                  <div className="block-step-title">
                    <span className="step-circle">2</span>
                    <h3>Select Master Stylist</h3>
                  </div>

                  <div className="barber-selection-chips">
                    {barbersList.map((barber) => {
                      const isSelected = bookingData.barber === barber.name;
                      return (
                        <div
                          key={barber.name}
                          className={`barber-chip ${isSelected ? "selected" : ""}`}
                          onClick={() =>
                            setBookingData((p) => ({ ...p, barber: barber.name }))
                          }
                          role="button"
                          tabIndex={0}
                        >
                          <div className="barber-chip-avatar">
                            {barber.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </div>
                          <div className="barber-chip-meta">
                            <strong>{barber.name}</strong>
                            <span>{barber.role}</span>
                          </div>
                          <span className="chip-rating">⭐ {barber.rating}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Step 3: Date & Time */}
                <div className="booking-section-block">
                  <div className="block-step-title">
                    <span className="step-circle">3</span>
                    <h3>Choose Date & Time Slot</h3>
                  </div>

                  {/* Date Input */}
                  <div className="form-group-custom">
                    <label htmlFor="date">Appointment Date</label>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      value={bookingData.date}
                      onChange={handleChange}
                      min={new Date().toISOString().split("T")[0]}
                      required
                      className="custom-date-field"
                    />
                  </div>

                  {/* Interactive Time Slots */}
                  <div className="time-slots-container">
                    <label className="slots-label">Select Preferred Time Slot</label>
                    {timeSlots.map((periodObj) => (
                      <div key={periodObj.period} className="period-group">
                        <span className="period-title">{periodObj.period}</span>
                        <div className="period-slots-row">
                          {periodObj.slots.map((slot) => {
                            const isSelected = bookingData.time === slot;
                            return (
                              <button
                                key={slot}
                                type="button"
                                className={`slot-btn ${isSelected ? "selected" : ""}`}
                                onClick={() => handleSelectTime(slot)}
                              >
                                {slot}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Step 4: Notes */}
                <div className="booking-section-block">
                  <div className="block-step-title">
                    <span className="step-circle">4</span>
                    <h3>Special Requests (Optional)</h3>
                  </div>

                  <textarea
                    id="notes"
                    name="notes"
                    value={bookingData.notes}
                    onChange={handleChange}
                    placeholder="E.g., Low skin fade on sides, extra hot towel, beard shaping preference..."
                    rows="3"
                    className="custom-notes-field"
                  />
                </div>

                {/* Confirm Action Button */}
                <button
                  type="submit"
                  className="btn btn-luxury-gold btn-full-width"
                  disabled={loading}
                >
                  {loading ? (
                    <span>Securing Your Chair...</span>
                  ) : (
                    <span>Confirm Appointment Reservation ⟶</span>
                  )}
                </button>
              </form>
            </div>

            {/* Right: Live Ticket Voucher Summary */}
            <div className="booking-summary-sidebar reveal-scale">
              <div className="voucher-ticket-card">
                <div className="ticket-header">
                  <span className="ticket-brand">BARBER<span>BOOK</span></span>
                  <span className="ticket-badge">VIP RESERVATION</span>
                </div>

                <div className="ticket-divider-punched"></div>

                <div className="ticket-body">
                  <div className="ticket-row">
                    <span className="ticket-label">Selected Service</span>
                    <strong className="ticket-value">
                      {selectedServiceObj ? selectedServiceObj.name : "Not selected yet"}
                    </strong>
                  </div>

                  <div className="ticket-row">
                    <span className="ticket-label">Master Stylist</span>
                    <strong className="ticket-value">
                      {selectedBarberObj ? selectedBarberObj.name : "Not selected yet"}
                    </strong>
                  </div>

                  <div className="ticket-row">
                    <span className="ticket-label">Date & Time</span>
                    <strong className="ticket-value">
                      {bookingData.date} {bookingData.time ? `• ${bookingData.time}` : ""}
                    </strong>
                  </div>

                  <div className="ticket-row">
                    <span className="ticket-label">Estimated Duration</span>
                    <strong className="ticket-value">
                      {selectedServiceObj ? `⏱ ${selectedServiceObj.duration} mins` : "—"}
                    </strong>
                  </div>

                  <div className="ticket-subtotal-block">
                    <div className="subtotal-line">
                      <span>Service Fee</span>
                      <span>₹{selectedServiceObj ? selectedServiceObj.price : 0}</span>
                    </div>
                    <div className="subtotal-line">
                      <span>Facility & Taxes</span>
                      <span className="text-free">FREE (₹0)</span>
                    </div>
                    <div className="subtotal-line total-highlight">
                      <span>Total Due At Studio</span>
                      <span className="total-gold-price">
                        ₹{selectedServiceObj ? selectedServiceObj.price : 0}
                      </span>
                    </div>
                  </div>

                  <div className="ticket-payment-note">
                    <span className="note-check">✓</span>
                    <span>Pay in cash or UPI at the studio after your haircut.</span>
                  </div>
                </div>

                {/* Studio Guarantees */}
                <div className="voucher-perks-box">
                  <div className="perk-line">
                    <span>☕</span> Complimentary Italian espresso or cold beverage
                  </div>
                  <div className="perk-line">
                    <span>⏱️</span> Zero wait time guarantee on arrival
                  </div>
                  <div className="perk-line">
                    <span>🔄</span> 100% Free rescheduling via your profile
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Booking;
