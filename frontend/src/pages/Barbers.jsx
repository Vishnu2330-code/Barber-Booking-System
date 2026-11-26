import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import BarberCard from "../components/BarberCard";
import { getBarbers } from "../services/api";

const defaultBarbers = [
  {
    id: 1,
    name: "Arun Kumar",
    specialization: "Senior Hair Architect & Fade Specialist",
    rating: 4.9,
    experience: 8,
    location: "Madurai Lounge",
    image: "",
    specialties: ["Razor Skin Fade", "Textured Crop", "Hot Towel"],
  },
  {
    id: 2,
    name: "Karthik Raj",
    specialization: "Master Beard Sculptor & Grooming Expert",
    rating: 4.8,
    experience: 6,
    location: "Madurai Lounge",
    image: "",
    specialties: ["Beard Geometry", "Straight-Razor", "Mustache Styling"],
  },
  {
    id: 3,
    name: "Vijay Kumar",
    specialization: "Modern Hair Stylist & Scissor Artisan",
    rating: 4.9,
    experience: 7,
    location: "Madurai Lounge",
    image: "",
    specialties: ["Classic Pompadour", "Taper Fade", "Blow-Dry Styling"],
  },
  {
    id: 4,
    name: "Surya Prakash",
    specialization: "Beard Specialist & Scalp Therapist",
    rating: 4.7,
    experience: 5,
    location: "Madurai Lounge",
    image: "",
    specialties: ["Herbal Head Massage", "Beard Balms", "Fade Work"],
  },
  {
    id: 5,
    name: "Rahul Kumar",
    specialization: "Executive Styling & Precision Cuts",
    rating: 4.9,
    experience: 9,
    location: "Madurai Lounge",
    image: "",
    specialties: ["Business Cuts", "Shear Over Comb", "Facial Care"],
  },
  {
    id: 6,
    name: "Ajay Raj",
    specialization: "Contemporary Grooming & Trend Stylist",
    rating: 4.8,
    experience: 6,
    location: "Madurai Lounge",
    image: "",
    specialties: ["Modern Mullet", "Burst Fade", "Hair Tattoos"],
  },
];

function Barbers() {
  const [barbers, setBarbers] = useState(defaultBarbers);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");

  useEffect(() => {
    const fetchBarbers = async () => {
      try {
        const res = await getBarbers();
        const data = Array.isArray(res.data) ? res.data : res.data.barbers;
        if (data && data.length > 0) {
          setBarbers(data);
        }
      } catch (error) {
        console.log("Using cached barbers list");
      }
    };

    fetchBarbers();
  }, []);

  const filteredBarbers = useMemo(() => {
    return barbers.filter((barber) => {
      const matchesSearch =
        barber.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (barber.specialization &&
          barber.specialization.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesFilter =
        selectedFilter === "all" ||
        (selectedFilter === "fade" &&
          (barber.specialization?.toLowerCase().includes("fade") ||
            barber.specialization?.toLowerCase().includes("hair"))) ||
        (selectedFilter === "beard" &&
          barber.specialization?.toLowerCase().includes("beard")) ||
        (selectedFilter === "senior" &&
          Number(barber.experience) >= 7);

      return matchesSearch && matchesFilter;
    });
  }, [barbers, searchQuery, selectedFilter]);

  return (
    <main className="barbers-page-wrapper">
      {/* Barbers Hero Header */}
      <section className="barbers-hero-banner">
        <div className="barbers-hero-glow"></div>
        <div className="container">
          <div className="barbers-hero-content reveal-up">
            <span className="barbers-eyebrow">RESIDENT ARTISANS & STYLISTS</span>
            <h1>Meet Our Master Barbers</h1>
            <p>
              Hand-selected craftsmen devoted to precision geometry, classic
              straight-razor artistry, and the timeless art of the gentleman's cut.
            </p>

            {/* Live On-Duty Status Pill */}
            <div className="barbers-duty-status">
              <span className="green-pulse-light"></span>
              <strong>{barbers.length} Master Barbers Available For Booking Today</strong>
              <span className="location-pill">📍 Madurai Salon Lounge</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Barbers Content */}
      <section className="barbers-content-section">
        <div className="container">
          {/* Controls Bar */}
          <div className="barbers-controls-card reveal-up">
            <div className="barber-search-input-wrap">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Search by barber name, fade, beard, or specialty..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="barber-search-field"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="clear-search-btn"
                  onClick={() => setSearchQuery("")}
                >
                  ✕
                </button>
              )}
            </div>

            <div className="barber-filter-tabs">
              <button
                type="button"
                className={`barber-tab ${selectedFilter === "all" ? "active" : ""}`}
                onClick={() => setSelectedFilter("all")}
              >
                All Barbers ({barbers.length})
              </button>
              <button
                type="button"
                className={`barber-tab ${selectedFilter === "fade" ? "active" : ""}`}
                onClick={() => setSelectedFilter("fade")}
              >
                ✂️ Hair & Fade Masters
              </button>
              <button
                type="button"
                className={`barber-tab ${selectedFilter === "beard" ? "active" : ""}`}
                onClick={() => setSelectedFilter("beard")}
              >
                🧔 Beard Specialists
              </button>
              <button
                type="button"
                className={`barber-tab ${selectedFilter === "senior" ? "active" : ""}`}
                onClick={() => setSelectedFilter("senior")}
              >
                👑 Senior Craftsmen (7+ Yrs)
              </button>
            </div>
          </div>

          {/* Barbers Grid */}
          {filteredBarbers.length > 0 ? (
            <div className="barbers-grid-luxury reveal-stagger">
              {filteredBarbers.map((barber) => (
                <BarberCard
                  key={barber._id || barber.id}
                  barber={barber}
                />
              ))}
            </div>
          ) : (
            <div className="no-barbers-found reveal-up">
              <span className="no-match-icon">💈</span>
              <h3>No Barbers Matching Your Search</h3>
              <p>Try searching for a different name or reset your filters.</p>
              <button
                type="button"
                className="btn btn-luxury-outline"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedFilter("all");
                }}
              >
                View All Barbers
              </button>
            </div>
          )}

          {/* Barber Guild Code of Honor */}
          <div className="barber-guild-banner reveal-scale">
            <div className="guild-content">
              <span className="guild-badge">THE BARBERSHOP CODE</span>
              <h2>Certified Master Craftsmen Guarantee</h2>
              <p>
                Every client in our chairs receives meticulous consultation, clean
                straight-razor neck shaves, hot steam towels, and expert product styling.
              </p>

              <div className="guild-points-grid">
                <div className="guild-point">
                  <span className="point-icon">🇩🇪</span>
                  <div>
                    <strong>German Solingen Steel</strong>
                    <p>Surgical grade shears for feather-soft precision cutting.</p>
                  </div>
                </div>
                <div className="guild-point">
                  <span className="point-icon">🧴</span>
                  <div>
                    <strong>Zero Harsh Chemicals</strong>
                    <p>Organic beard butters, natural waxes & soothing tea tree balms.</p>
                  </div>
                </div>
                <div className="guild-point">
                  <span className="point-icon">⏱️</span>
                  <div>
                    <strong>Dedicated Focus</strong>
                    <p>Never rushed. Dedicated 30-45 minute appointments per gentleman.</p>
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

export default Barbers;
