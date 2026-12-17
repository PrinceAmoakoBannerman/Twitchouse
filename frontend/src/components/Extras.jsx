import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Icon from "./Icon.jsx";

/** Back-to-top button that appears after scrolling. (A WhatsApp button can be added here later.) */
export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="float-actions">
      <button className={showTop ? "to-top show" : "to-top"} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top" tabIndex={showTop ? 0 : -1}>
        <Icon name="chevronDown" size={20} className="to-top-icon" />
      </button>
    </div>
  );
}

const REVEAL_SELECTOR = [
  ".section-head", ".slider", ".svc-carousel", ".process-step", ".reason", ".band-stats", ".split > *", ".case-card",
  ".numbered", ".benefit-list li", ".join-panel", ".photo-stat", ".mv-item", ".service-detail", ".join-row", ".form-card",
].join(",");

/** Fades sections up as they scroll into view. Skipped when the visitor prefers reduced motion. */
export function useScrollReveal() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("revealed"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    const scan = () => document.querySelectorAll(REVEAL_SELECTOR).forEach((el) => {
      if (el.classList.contains("reveal")) return;
      el.classList.add("reveal");
      io.observe(el);
    });
    const t = setTimeout(scan, 30);
    // Content loaded later (from the API) is picked up too.
    const mo = new MutationObserver(scan);
    mo.observe(document.getElementById("main"), { childList: true, subtree: true });
    return () => { clearTimeout(t); mo.disconnect(); io.disconnect(); };
  }, [pathname]);
}
