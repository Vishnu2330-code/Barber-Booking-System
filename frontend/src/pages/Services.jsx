import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import ServiceCard from "../components/ServiceCard";
import { getServices } from "../services/api";

const defaultServices = [
  {
    id: 1,
    name: "Hair Cut",
    category: "haircuts",
    description: "Bespoke scissor cut & clipper fade customized to your face profile.",
    price: 200,
    duration: 30,
    icon: "✂️",
  },
  {
    id: 2,
    name: "Beard Trim",
    category: "beard",
    description: "Sharp straight-razor contouring, clipper detailing & jojoba beard balm.",
    price: 100,
    duration: 20,
    icon: "🧔",
  },
  {
    id: 3,
    name: "Hair & Beard Combo",
    category: "combo",
    description: "Complete signature grooming experience with haircut, beard styling & splash.",
    price: 250,
    duration: 45,
    icon: "💇",
  },
  {
    id: 4,
    name: "Hair Styling",
    category: "haircuts",
    description: "Blow-dry architecture, volume sculpting & long-hold matte clay finish.",
    price: 300,
    duration: 40,
    icon: "💈",
  },
  {
    id: 5,
    name: "Charcoal Facial Spa",
    category: "spa",
    description: "Deep pore steam exfoliation, blackhead detox & refreshing clay mask.",
    price: 500,
    duration: 45,
    icon: "✨",
  },
  {
    id: 6,
    name: "Royal Head Massage",
    category: "spa",
    description: "Acupressure stress-relief massage with cooling herbal brahmi oils.",
    price: 250,
    duration: 30,
    icon: "💆",
  },
];

function Services() {
  const [services, setServices] = useState(defaultServices);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [sortOption, setSortOption] = useState("default");

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await getServices();
        const data = Array.isArray(res.data) ? res.data : res.data.services;
        if (data && data.length > 0) {
          setServices(data);
        }
      } catch (error) {
        console.log("Using cached services list");
      }
    };

    fetchServices();
  }, []);

  // Filter & Search Logic
  const filteredServices = useMemo(() => {
    let result = services.filter((s) => {
      const matchesSearch =
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (s.description &&
          s.description.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesCat =
        activeCategory === "all" ||
        (s.category && s.category === activeCategory) ||
        (activeCategory === "haircuts" &&
          (s.name.toLowerCase().includes("hair") ||
            s.name.toLowerCase().includes("cut"))) ||
        (activeCategory === "beard" &&
          s.name.toLowerCase().includes("beard")) ||
        (activeCategory === "combo" &&
          (s.name.toLowerCase().includes("&") ||
            s.name.toLowerCase().includes("combo"))) ||
        (activeCategory === "spa" &&
          (s.name.toLowerCase().includes("facial") ||
            s.name.toLowerCase().includes("massage")));

      return matchesSearch && matchesCat;
    });

    if (sortOption === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOption === "price-high") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [services, searchQuery, activeCategory, sortOption]);

  return (
    <main className="services-page-wrapper">
      {/* Services Hero Banner */}
      <section className="services-hero-banner">
        <div className="services-hero-glow"></div>
        <div className="container">
          <div className="services-hero-content reveal-up">
            <span className="services-eyebrow">ARTISAN GROOMING MENU</span>
            <h1>Tailored Services For The Modern Gentleman</h1>
            <p>
              Every treatment is performed by master craftsmen using surgical-grade
              tools and premium organic formulas.
            </p>

            {/* Quick Metrics Bar */}
            <div className="services-stats-ribbon">
              <div className="ribbon-metric">
                <strong>100%</strong>
                <span>Sterilized Tools</span>
              </div>
              <div className="ribbon-sep">•</div>
              <div className="ribbon-metric">
                <strong>Zero Wait</strong>
                <span>Priority Timing</span>
              </div>
              <div className="ribbon-sep">•</div>
              <div className="ribbon-metric">
                <strong>6+</strong>
                <span>Artisan Services</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="services-content-section">
        <div className="container">
          {/* Interactive Search & Filter Controls */}
          <div className="services-controls-card reveal-up">
            <div className="search-input-wrapper">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Search haircuts, beard trimming, facial..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="services-search-input"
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

            {/* Category Pills */}
            <div className="category-pills-row">
              <button
                type="button"
                className={`category-pill ${activeCategory === "all" ? "active" : ""}`}
                onClick={() => setActiveCategory("all")}
              >
                All Services ({services.length})
              </button>
              <button
                type="button"
                className={`category-pill ${activeCategory === "haircuts" ? "active" : ""}`}
                onClick={() => setActiveCategory("haircuts")}
              >
                ✂️ Haircuts
              </button>
              <button
                type="button"
                className={`category-pill ${activeCategory === "beard" ? "active" : ""}`}
                onClick={() => setActiveCategory("beard")}
              >
                🧔 Beard Sculpting
              </button>
              <button
                type="button"
                className={`category-pill ${activeCategory === "combo" ? "active" : ""}`}
                onClick={() => setActiveCategory("combo")}
              >
                💇 Combos
              </button>
              <button
                type="button"
                className={`category-pill ${activeCategory === "spa" ? "active" : ""}`}
                onClick={() => setActiveCategory("spa")}
              >
                ✨ Facial & Spa
              </button>
            </div>

            {/* Sort Selector */}
            <div className="sort-selector-wrap">
              <label htmlFor="sort-services">Sort By:</label>
              <select
                id="sort-services"
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                className="sort-dropdown"
              >
                <option value="default">Featured / Default</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Featured VIP Combo Banner */}
          <div className="vip-combo-featured-banner reveal-scale">
            <div className="combo-banner-left">
              <span className="combo-vip-tag">👑 SIGNATURE ALL-IN-ONE PACKAGE</span>
              <h2>The Executive Full Royal Experience</h2>
              <p>
                Complete Master Scissor Haircut + Precision Beard Sculpt + Steamed
                Eucalyptus Hot Towel Wrap + Charcoal Purifying Face Scrub + Cooling Scalp Tonic.
              </p>
              <div className="combo-perks-row">
                <span>⏱ 75 Minutes</span>
                <span>•</span>
                <span>☕ Free Italian Espresso</span>
                <span>•</span>
                <span>🌿 Organic Balms Included</span>
              </div>
            </div>

            <div className="combo-banner-right">
              <div className="combo-pricing">
                <span className="old-price">₹850</span>
                <span className="new-price">₹650</span>
                <span className="savings-badge">SAVE ₹200</span>
              </div>
              <Link
                to="/booking?service=Hair%20%26%20Beard"
                className="btn btn-luxury-gold btn-lg"
              >
                Reserve Royal Package ⟶
              </Link>
            </div>
          </div>

          {/* Services Grid */}
          {filteredServices.length > 0 ? (
            <div className="services-grid-luxury reveal-stagger">
              {filteredServices.map((service) => (
                <ServiceCard
                  key={service._id || service.id}
                  service={service}
                />
              ))}
            </div>
          ) : (
            <div className="no-services-found reveal-up">
              <span className="no-match-icon">🔍</span>
              <h3>No matching services found</h3>
              <p>Try searching for a different keyword or view all categories.</p>
              <button
                type="button"
                className="btn btn-luxury-outline"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("all");
                }}
              >
                Reset Filters
              </button>
            </div>
          )}

          {/* Studio Standards & Assurance Banner */}
          <div className="studio-standards-grid reveal-up">
            <div className="standard-item">
              <span className="standard-icon">🧼</span>
              <div>
                <strong>UV Sterilization</strong>
                <p>All straight-razors, clippers & shears autoclaved before each client.</p>
              </div>
            </div>

            <div className="standard-item">
              <span className="standard-icon">💈</span>
              <div>
                <strong>Certified Artisans</strong>
                <p>Every stylist has minimum 5+ years of craft & continuous training.</p>
              </div>
            </div>

            <div className="standard-item">
              <span className="standard-icon">⏱️</span>
              <div>
                <strong>On-Time Guarantee</strong>
                <p>Zero waiting lines. Your booked chair is prepared the moment you walk in.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Services;
