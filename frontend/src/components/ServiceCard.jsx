import { Link } from "react-router-dom";

function ServiceCard({ service }) {
  return (
    <div className="luxury-service-card reveal-up">
      <div className="service-card-glow-layer"></div>

      <div className="service-card-top-row">
        <div className="service-icon-circle">{service.icon || "✂️"}</div>
        <span className="service-duration-pill">
          ⏱ {service.duration || 30} mins
        </span>
      </div>

      <h3 className="service-title">{service.name}</h3>
      <p className="service-description">{service.description}</p>

      <div className="service-perks-list">
        <span className="perk-tag">✓ Precision Craft</span>
        <span className="perk-tag">✓ Organic Tonic</span>
      </div>

      <div className="service-card-bottom-row">
        <div className="service-price-tag">
          <span className="currency">₹</span>
          <span className="amount">{service.price}</span>
        </div>

        <Link
          to={`/booking?service=${encodeURIComponent(service.name)}`}
          className="service-book-btn"
          title={`Reserve ${service.name}`}
        >
          <span>Book Now</span>
          <span className="btn-arrow">⟶</span>
        </Link>
      </div>
    </div>
  );
}

export default ServiceCard;
