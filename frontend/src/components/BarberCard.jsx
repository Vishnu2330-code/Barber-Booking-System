import { Link } from "react-router-dom";

function BarberCard({ barber }) {
  // Generate consistent initial avatars if image not present
  const initials = barber.name
    ? barber.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
    : "BB";

  return (
    <div className="luxury-barber-card reveal-up">
      <div className="barber-card-glow-layer"></div>

      {/* Top Media & Live Badge */}
      <div className="barber-avatar-stage">
        {barber.image ? (
          <img
            src={barber.image}
            alt={barber.name}
            className="barber-avatar-photo"
          />
        ) : (
          <div className="barber-avatar-initials">
            <span className="initials-text">{initials}</span>
            <span className="avatar-crest-icon">✂️</span>
          </div>
        )}

        <div className="barber-availability-badge" title="Accepting Bookings Today">
          <span className="online-green-dot"></span>
          <span>Available Today</span>
        </div>
      </div>

      {/* Barber Info */}
      <div className="barber-details-body">
        <h3 className="barber-card-name">{barber.name}</h3>
        <p className="barber-card-title">{barber.specialization}</p>

        {/* Stats Grid */}
        <div className="barber-metric-chips">
          <div className="metric-chip">
            <span className="chip-icon">⭐</span>
            <strong>{barber.rating || "4.8"}</strong>
            <span>Rating</span>
          </div>
          <div className="metric-chip">
            <span className="chip-icon">✂️</span>
            <strong>{barber.experience || "5"}+ Yrs</strong>
            <span>Experience</span>
          </div>
          <div className="metric-chip">
            <span className="chip-icon">📍</span>
            <strong>{barber.location || "Madurai"}</strong>
            <span>Lounge</span>
          </div>
        </div>

        {/* Signature Craft Tags */}
        <div className="barber-specialties-tags">
          <span className="spec-tag">Razor Fade</span>
          <span className="spec-tag">Beard Sculpt</span>
          <span className="spec-tag">Classic Shears</span>
        </div>
      </div>

      {/* Book Action */}
      <div className="barber-card-action">
        <Link
          to={`/booking?barber=${encodeURIComponent(barber.name)}`}
          className="barber-book-btn"
          title={`Book with ${barber.name}`}
        >
          <span>Reserve Chair with {barber.name.split(" ")[0]}</span>
          <span className="btn-arrow">⟶</span>
        </Link>
      </div>
    </div>
  );
}

export default BarberCard;
