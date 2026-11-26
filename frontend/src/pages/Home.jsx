import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

// Smooth Counter Component that counts up on scroll
function StatCounter({ end, duration = 1800, suffix = "", prefix = "" }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let startTime = null;
          const step = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            // Ease out expo curve
            const easedProgress =
              progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            setCount(Math.floor(easedProgress * end));
            if (progress < 1) {
              window.requestAnimationFrame(step);
            } else {
              setCount(end);
            }
          };
          window.requestAnimationFrame(step);
        }
      },
      { threshold: 0.2 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [end, duration, hasAnimated]);

  return (
    <span ref={elementRef} className="stat-number">
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

const servicesData = [
  {
    id: 1,
    name: "Hair Cut",
    category: "haircuts",
    badge: "POPULAR",
    description: "Tailored haircut with precision fading, edging & styling.",
    price: 200,
    duration: 30,
    icon: "✂️",
  },
  {
    id: 2,
    name: "Beard Trim",
    category: "beard",
    badge: "ESSENTIAL",
    description: "Sharp contouring, clipper detailing & organic beard oil treatment.",
    price: 100,
    duration: 20,
    icon: "🧔",
  },
  {
    id: 3,
    name: "Hair & Beard Combo",
    category: "combo",
    badge: "BEST VALUE",
    description: "Complete grooming package with hair styling and beard sculpting.",
    price: 250,
    duration: 45,
    icon: "💇",
  },
  {
    id: 4,
    name: "Hair Styling",
    category: "haircuts",
    badge: "MODERN",
    description: "Blow-dry, texture sculpting, and premium matte finish.",
    price: 300,
    duration: 40,
    icon: "💈",
  },
  {
    id: 5,
    name: "Charcoal Facial Spa",
    category: "spa",
    badge: "PREMIUM",
    description: "Pore cleansing, steam exfoliation & revitalizing face mask.",
    price: 500,
    duration: 45,
    icon: "✨",
  },
  {
    id: 6,
    name: "Royal Head Massage",
    category: "spa",
    badge: "RELAX",
    description: "Deep pressure point acupressure massage with cooling herbal oils.",
    price: 250,
    duration: 30,
    icon: "💆",
  },
];

const groomingSteps = [
  {
    num: "01",
    title: "Style Consultation",
    badge: "Step One",
    desc: "We analyze your hair density, growth direction, and facial architecture to recommend the most flattering cut.",
    icon: "🔍",
  },
  {
    num: "02",
    title: "Precision Architecture",
    badge: "Step Two",
    desc: "Master shear craftsmanship and seamless clipper taper fades executed with razor-sharp symmetry.",
    icon: "✂️",
  },
  {
    num: "03",
    title: "Hot Towel Therapy",
    badge: "Step Three",
    desc: "Steamed eucalyptus towel wrap to soothe the skin and soften follicles before straight-razor detailing.",
    icon: "🧖",
  },
  {
    num: "04",
    title: "Signature Finish",
    badge: "Step Four",
    desc: "Reinvigorating scalp tonic, natural matte clay sculpting, and a splash of artisan aftershave cologne.",
    icon: "✨",
  },
];

const testimonials = [
  {
    name: "Vignesh Sundaram",
    role: "Regular Client",
    review: "Best fade in Madurai hands down. The booking was seamless, arrived on time, no waiting, and the barber took his time to get every angle right.",
    rating: 5,
    avatar: "VS",
  },
  {
    name: "Aravind Murugan",
    role: "Client since 2024",
    review: "The hot towel beard sculpt is on another level. Extremely professional atmosphere, top-tier hygienic tools, and great background music.",
    rating: 5,
    avatar: "AM",
  },
  {
    name: "Praveen Kumar",
    role: "Business Executive",
    review: "I book my appointment before every major presentation. BarberBook guarantees I look sharp without wasting 2 hours in a crowded waiting queue.",
    rating: 5,
    avatar: "PK",
  },
];

function Home() {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [activeStep, setActiveStep] = useState(0);

  const filteredServices =
    selectedFilter === "all"
      ? servicesData
      : servicesData.filter((s) => s.category === selectedFilter);

  return (
    <main className="home-wrapper">

      {/* ================= HERO SECTION (3D HOLOGRAM STAGE) ================= */}
      <section className="hero-enhanced">
        <div className="hero-ambient-glow glow-top-left"></div>
        <div className="hero-ambient-glow glow-bottom-right"></div>

        <div className="hero-container-enhanced">
          {/* Left Text Block */}
          <div className="hero-content-enhanced reveal-up">
            <div className="hero-vip-badge">
              <span className="pulsing-radar-dot"></span>
              <span>MADURAI'S PREMIER ARTISAN BARBERSHOP</span>
            </div>

            <h1 className="hero-headline">
              Your <span className="gold-text-shimmer">Style.</span>
              <br />
              Your <span className="gold-text-shimmer">Barber.</span>
              <br />
              Your <span className="gold-text-shimmer">Time.</span>
            </h1>

            <p className="hero-lead">
              Experience master craftsmanship, razor-sharp skin fades, and
              traditional hot-towel grooming in an upscale, zero-waiting salon
              experience.
            </p>

            <div className="hero-cta-group">
              <Link to="/booking" className="btn btn-luxury-gold">
                <span>Book Appointment</span>
                <span className="btn-arrow">⟶</span>
              </Link>

              <Link to="/services" className="btn btn-glass-outline">
                <span>Explore Services</span>
                <span>✂️</span>
              </Link>
            </div>

            {/* Trust Micro-Metrics */}
            <div className="hero-trust-bar">
              <div className="trust-pill">
                <span className="trust-icon">⭐</span>
                <div>
                  <strong>4.9 / 5.0</strong>
                  <span>2,800+ Verified Reviews</span>
                </div>
              </div>

              <div className="trust-divider"></div>

              <div className="trust-pill">
                <span className="trust-icon">✂️</span>
                <div>
                  <strong>15,000+</strong>
                  <span>Precision Cuts Delivered</span>
                </div>
              </div>

              <div className="trust-divider"></div>

              <div className="trust-pill">
                <span className="trust-icon">⏱️</span>
                <div>
                  <strong>Zero-Wait</strong>
                  <span>Priority Booking System</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Hologram 3D Stage */}
          <div className="hero-stage-wrapper reveal-scale">
            <div className="hero-3d-card-stage">
              <div className="stage-halo-ring"></div>

              {/* Realistic 3D Rotating Barber Pole */}
              <div className="barber-pole-cylinder">
                <div className="pole-cap pole-top"></div>
                <div className="pole-glass-body">
                  <div className="pole-spiral-stripes"></div>
                </div>
                <div className="pole-cap pole-bottom"></div>
              </div>

              {/* Orbiting Floating Cards */}
              <div className="floating-card-widget widget-top-right">
                <span className="widget-icon">🔥</span>
                <div>
                  <strong>Trending Now</strong>
                  <p>Skin Fade + Hot Towel</p>
                </div>
              </div>

              <div className="floating-card-widget widget-bottom-left">
                <span className="live-status-dot"></span>
                <div>
                  <strong>Master Barbers Available</strong>
                  <p>Instant Confirmation</p>
                </div>
              </div>

              <div className="stage-central-crest">
                <div className="crest-logo-symbol">💈</div>
                <h3>BarberBook Lounge</h3>
                <p>Authentic Craftsmanship • Since 2018</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Discovery Indicator */}
        <div className="scroll-indicator-wrap">
          <a href="#impact-stats" className="scroll-mouse-indicator" aria-label="Scroll down">
            <div className="mouse-shell">
              <div className="mouse-wheel-dot"></div>
            </div>
            <span className="scroll-hint-text">SCROLL TO EXPLORE</span>
            <span className="scroll-chevron">↓</span>
          </a>
        </div>
      </section>

      {/* ================= LUXURY MARQUEE RIBBON ================= */}
      <section className="luxury-marquee-section">
        <div className="marquee-track">
          <div className="marquee-content">
            <span>★ PRECISION SKIN FADES</span>
            <span>• ROYAL BEARD SCULPTING</span>
            <span>• ARTISAN HOT TOWEL SHAVE</span>
            <span>• REVITALIZING SCALP MASSAGE</span>
            <span>• CHARCOAL DETOX FACIAL</span>
            <span>• MASTER STYLISTS ON DUTY</span>
            <span>• COMPLIMENTARY ESPRESSO BAR ★</span>
          </div>
          <div className="marquee-content" aria-hidden="true">
            <span>★ PRECISION SKIN FADES</span>
            <span>• ROYAL BEARD SCULPTING</span>
            <span>• ARTISAN HOT TOWEL SHAVE</span>
            <span>• REVITALIZING SCALP MASSAGE</span>
            <span>• CHARCOAL DETOX FACIAL</span>
            <span>• MASTER STYLISTS ON DUTY</span>
            <span>• COMPLIMENTARY ESPRESSO BAR ★</span>
          </div>
        </div>
      </section>

      {/* ================= DYNAMIC IMPACT COUNTERS ================= */}
      <section id="impact-stats" className="impact-stats-section">
        <div className="container">
          <div className="stats-grid reveal-stagger">
            <div className="stat-card">
              <div className="stat-icon-wrapper">✂️</div>
              <StatCounter end={15000} suffix="+" />
              <p className="stat-label">Cuts & Styles Crafted</p>
              <span className="stat-highlight">100% Master Precision</span>
            </div>

            <div className="stat-card">
              <div className="stat-icon-wrapper">👑</div>
              <StatCounter end={25} suffix="+" />
              <p className="stat-label">Expert Barbers & Stylists</p>
              <span className="stat-highlight">Certified Artisans</span>
            </div>

            <div className="stat-card">
              <div className="stat-icon-wrapper">⭐</div>
              <StatCounter end={5} prefix="4." suffix=" / 5.0" />
              <p className="stat-label">Average Client Rating</p>
              <span className="stat-highlight">2,800+ Verified Reviews</span>
            </div>

            <div className="stat-card">
              <div className="stat-icon-wrapper">🛡️</div>
              <StatCounter end={100} suffix="%" />
              <p className="stat-label">Satisfaction Guaranteed</p>
              <span className="stat-highlight">Zero Wait Guarantee</span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 4-STEP ARTISAN GROOMING JOURNEY ================= */}
      <section className="artisan-journey-section">
        <div className="container">
          <div className="section-heading-luxury reveal-up">
            <span className="luxury-eyebrow">THE CRAFTSMANSHIP</span>
            <h2>Our 4-Step Grooming Ritual</h2>
            <p>Every appointment is an artisan journey designed to rejuvenate your look and confidence.</p>
          </div>

          <div className="journey-interactive-layout reveal-up">
            {/* Steps Timeline Navigation */}
            <div className="journey-steps-nav">
              {groomingSteps.map((step, index) => (
                <div
                  key={step.num}
                  className={`journey-step-pill ${
                    activeStep === index ? "active" : ""
                  }`}
                  onClick={() => setActiveStep(index)}
                  role="button"
                  tabIndex={0}
                >
                  <div className="step-num-circle">{step.num}</div>
                  <div className="step-pill-content">
                    <span className="step-pill-badge">{step.badge}</span>
                    <strong className="step-pill-title">{step.title}</strong>
                  </div>
                  <span className="step-arrow-indicator">➔</span>
                </div>
              ))}
            </div>

            {/* Active Step Detailed Card */}
            <div className="journey-detail-card">
              <div className="journey-card-glow"></div>
              <div className="journey-card-header">
                <span className="journey-icon-display">
                  {groomingSteps[activeStep].icon}
                </span>
                <div className="journey-badge-tag">
                  {groomingSteps[activeStep].badge}
                </div>
              </div>

              <h3>{groomingSteps[activeStep].title}</h3>
              <p className="journey-desc-text">
                {groomingSteps[activeStep].desc}
              </p>

              <div className="journey-features-list">
                <div className="feature-item">
                  <span>✓</span> Customized to individual bone structure & hair density
                </div>
                <div className="feature-item">
                  <span>✓</span> Using sterilized surgical-grade German steel shears
                </div>
                <div className="feature-item">
                  <span>✓</span> Pure organic botanical tonics and skin balms
                </div>
              </div>

              <div className="journey-card-footer">
                <Link to="/booking" className="btn btn-luxury-gold btn-sm">
                  Experience This Ritual ⟶
                </Link>
                <div className="step-progress-indicator">
                  Step {activeStep + 1} of 4
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 3D PERSPECTIVE FEATURE CARDS ================= */}
      <section className="features-enhanced">
        <div className="container">
          <div className="section-heading-luxury reveal-up">
            <span className="luxury-eyebrow">THE BARBERBOOK STANDARD</span>
            <h2>Why Gentlemen Choose Us</h2>
            <p>We blend old-world barbershop heritage with modern digital convenience.</p>
          </div>

          <div className="features-grid-3d reveal-stagger">
            <div className="feature-box-3d">
              <div className="feature-box-glow"></div>
              <div className="feature-icon-badge">👑</div>
              <h3>Master Craftsmen</h3>
              <p>
                Our barbers are rigorously selected professionals with minimum 5+
                years of classic scissor work, taper fading, and straight-razor mastery.
              </p>
              <div className="feature-metric">5+ Years Exp. Required</div>
            </div>

            <div className="feature-box-3d">
              <div className="feature-box-glow"></div>
              <div className="feature-icon-badge">⚡</div>
              <h3>Frictionless VIP Booking</h3>
              <p>
                Choose your favorite barber, service, and exact 30-minute slot in
                seconds with real-time slot synchronization and automated reminders.
              </p>
              <div className="feature-metric">Instant Confirmation</div>
            </div>

            <div className="feature-box-3d">
              <div className="feature-box-glow"></div>
              <div className="feature-icon-badge">☕</div>
              <h3>Artisan Lounge Ambience</h3>
              <p>
                Relax in authentic imported leather hydraulic chairs, complimentary
                fresh espresso, curated jazz beats, and an atmosphere designed to unwind.
              </p>
              <div className="feature-metric">Zero Waiting Queue</div>
            </div>

            <div className="feature-box-3d">
              <div className="feature-box-glow"></div>
              <div className="feature-icon-badge">🌿</div>
              <h3>100% Organic Formulations</h3>
              <p>
                We exclusively use sulphate-free, paraben-free pomades, cold-pressed
                jojoba beard oils, and soothing aloe post-shave tonics for peak scalp health.
              </p>
              <div className="feature-metric">Hypoallergenic & Pure</div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= POPULAR SERVICES SHOWCASE (WITH TABS) ================= */}
      <section className="home-services-enhanced">
        <div className="container">
          <div className="section-heading-luxury reveal-up">
            <span className="luxury-eyebrow">SIGNATURE SERVICES</span>
            <h2>Crafted For The Modern Gentleman</h2>
            <p>Select your service and book your appointment with your preferred stylist.</p>
          </div>

          {/* Category Filter Pills */}
          <div className="services-filter-pills reveal-up">
            <button
              type="button"
              className={`filter-pill ${selectedFilter === "all" ? "active" : ""}`}
              onClick={() => setSelectedFilter("all")}
            >
              All Services
            </button>
            <button
              type="button"
              className={`filter-pill ${selectedFilter === "haircuts" ? "active" : ""}`}
              onClick={() => setSelectedFilter("haircuts")}
            >
              Haircuts
            </button>
            <button
              type="button"
              className={`filter-pill ${selectedFilter === "beard" ? "active" : ""}`}
              onClick={() => setSelectedFilter("beard")}
            >
              Beard Care
            </button>
            <button
              type="button"
              className={`filter-pill ${selectedFilter === "combo" ? "active" : ""}`}
              onClick={() => setSelectedFilter("combo")}
            >
              Signature Combos
            </button>
            <button
              type="button"
              className={`filter-pill ${selectedFilter === "spa" ? "active" : ""}`}
              onClick={() => setSelectedFilter("spa")}
            >
              Facial & Spa
            </button>
          </div>

          {/* Filtered Services Grid */}
          <div className="services-card-grid reveal-stagger">
            {filteredServices.map((service) => (
              <div key={service.id} className="service-card-enhanced">
                <div className="service-badge-tag">{service.badge}</div>
                <div className="service-icon-wrap">{service.icon}</div>

                <div className="service-card-body">
                  <div className="service-duration-badge">
                    ⏱ {service.duration} mins
                  </div>
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                </div>

                <div className="service-card-bottom">
                  <div className="service-price-block">
                    <span className="price-currency">₹</span>
                    <span className="price-figure">{service.price}</span>
                  </div>

                  <Link
                    to={`/booking?service=${encodeURIComponent(service.name)}`}
                    className="service-book-action"
                    title={`Book ${service.name}`}
                  >
                    <span>Book</span>
                    <span className="action-arrow">⟶</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="services-footer-cta reveal-up">
            <Link to="/services" className="btn btn-luxury-outline">
              View Complete Services Menu ⟶
            </Link>
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS / WALL OF FAME ================= */}
      <section className="testimonials-section">
        <div className="container">
          <div className="section-heading-luxury reveal-up">
            <span className="luxury-eyebrow">REPUTATION & INTEGRITY</span>
            <h2>What Our Clients Say</h2>
            <p>Read unfiltered feedback from our discerning clientele in Madurai.</p>
          </div>

          <div className="testimonials-grid reveal-stagger">
            {testimonials.map((t, idx) => (
              <div key={idx} className="testimonial-card">
                <div className="stars-row">
                  {"★".repeat(t.rating)}
                </div>
                <p className="testimonial-quote">"{t.review}"</p>
                <div className="testimonial-author">
                  <div className="author-avatar">{t.avatar}</div>
                  <div className="author-info">
                    <strong>{t.name}</strong>
                    <span>{t.role} • Madurai, TN</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= VIP CTA BANNER ================= */}
      <section className="home-cta-enhanced reveal-scale">
        <div className="container">
          <div className="vip-cta-card">
            <div className="cta-ambient-glow"></div>
            <div className="cta-badge">👑 RESERVED FOR DISCERNING GENTLEMEN</div>

            <h2>Ready for Your Signature Look?</h2>

            <p>
              Skip the queue. Book your chair in under 30 seconds and experience
              master artisan barbershop care tailored to you.
            </p>

            <div className="cta-action-buttons">
              <Link to="/booking" className="btn btn-luxury-gold btn-lg">
                <span>Book Your Chair Now</span>
                <span className="btn-arrow">⟶</span>
              </Link>
              <Link to="/barbers" className="btn btn-glass-outline btn-lg">
                <span>Meet Our Stylists</span>
                <span>💈</span>
              </Link>
            </div>

            <div className="cta-footnote">
              <span>✓ Instant Confirmation</span>
              <span>•</span>
              <span>✓ Flexible Rescheduling</span>
              <span>•</span>
              <span>✓ Top-Rated Sanitization</span>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}

export default Home;
