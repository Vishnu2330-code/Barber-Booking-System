import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

function ScrollProgress() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const currentProgress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(Math.min(100, Math.max(0, currentProgress)));
      }

      if (window.scrollY > 280) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Circumference for 44px circle with r=18
  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (scrollProgress / 100) * circumference;

  return (
    <>
      {/* Top Laser Progress Bar */}
      <div
        className="scroll-progress-bar-container"
        aria-hidden="true"
      >
        <div
          className="scroll-progress-bar-fill"
          style={{ width: `${scrollProgress}%` }}
        >
          <div className="scroll-progress-glow-head"></div>
        </div>
      </div>

      {/* Floating Bottom-Right Action Cluster */}
      <div
        className={`floating-scroll-controls ${
          showScrollTop ? "visible" : ""
        }`}
      >
        {/* Quick Fast-Book Pill */}
        {location.pathname !== "/booking" && (
          <Link
            to="/booking"
            className="floating-fast-book-btn"
            title="Book an appointment instantly"
          >
            <span className="fast-book-icon">⚡</span>
            <span className="fast-book-text">Book Now</span>
          </Link>
        )}

        {/* Circular Back-To-Top Gauge */}
        <button
          type="button"
          className="floating-back-to-top"
          onClick={scrollToTop}
          title={`Scroll to top (${Math.round(scrollProgress)}%)`}
          aria-label="Scroll to top"
        >
          <svg className="progress-ring" width="46" height="46">
            <circle
              className="progress-ring-track"
              stroke="rgba(255, 255, 255, 0.15)"
              strokeWidth="3.2"
              fill="transparent"
              r={radius}
              cx="23"
              cy="23"
            />
            <circle
              className="progress-ring-indicator"
              stroke="#d4af37"
              strokeWidth="3.2"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              fill="transparent"
              r={radius}
              cx="23"
              cy="23"
            />
          </svg>
          <span className="back-to-top-arrow">↑</span>
        </button>
      </div>
    </>
  );
}

export default ScrollProgress;
