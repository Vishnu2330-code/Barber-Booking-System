import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export function useScrollAnimation() {
  const location = useLocation();

  useEffect(() => {
    // Scroll to top smoothly on route change
    window.scrollTo({ top: 0, behavior: "instant" });

    const observerCallback = (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          // Optional: keep observing or unobserve if one-time
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      root: null,
      rootMargin: "0px 0px -60px 0px",
      threshold: 0.12,
    });

    const elements = document.querySelectorAll(
      ".reveal, .reveal-up, .reveal-scale, .reveal-left, .reveal-right, .reveal-stagger"
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
      observer.disconnect();
    };
  }, [location.pathname]);
}

export default useScrollAnimation;
