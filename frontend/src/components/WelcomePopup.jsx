import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Icon from "./Icon.jsx";

const STORAGE_KEY = "th_welcome_seen";
const DELAY_MS = 2500;

function seen() {
  try { return localStorage.getItem(STORAGE_KEY) === "1"; } catch { return false; }
}
function markSeen() {
  try { localStorage.setItem(STORAGE_KEY, "1"); } catch { /* private mode: show again next time */ }
}

/** Welcome message shown once per visitor, a few seconds after their first page load. */
export default function WelcomePopup() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const dialogRef = useRef(null);
  const lastFocus = useRef(null);

  // Not on pages where the visitor is already filling in a form.
  const skip = pathname.startsWith("/contact") || pathname.startsWith("/campus-network") || pathname.startsWith("/privacy");

  useEffect(() => {
    if (seen() || skip) return;
    const t = setTimeout(() => {
      lastFocus.current = document.activeElement;
      setOpen(true);
    }, DELAY_MS);
    return () => clearTimeout(t);
  }, [skip]);

  const close = () => {
    markSeen();
    setOpen(false);
    lastFocus.current?.focus?.();
  };

  useEffect(() => {
    if (!open) return;
    dialogRef.current?.querySelector("button")?.focus();
    const onKey = (e) => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  if (!open) return null;

  return (
    <div className="welcome-backdrop" onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <div className="welcome" role="dialog" aria-modal="true" aria-labelledby="welcome-title" ref={dialogRef}>
        <button className="welcome-close" onClick={close} aria-label="Close"><Icon name="close" size={22} /></button>
        <div className="welcome-images">
          <img src="/images/hero_team.jpg" alt="" />
          <img src="/images/services/campus-marketing.jpg" alt="" />
        </div>
        <div className="welcome-body">
          <p className="welcome-eyebrow">Welcome to Twitchouse Africa</p>
          <h2 id="welcome-title">How can we help you today?</h2>
          <p className="welcome-text">Tell us what brings you here and we'll point you the right way.</p>
          <div className="welcome-actions">
            <Link to="/contact" className="btn btn-navy welcome-btn" onClick={close}>
              <Icon name="megaphone" size={18} /> For brands: Request a proposal
            </Link>
            <Link to="/campus-network#join" className="btn btn-primary welcome-btn" onClick={close}>
              <Icon name="campus" size={18} /> For students: Join the network
            </Link>
          </div>
          <button className="welcome-skip" onClick={close}>No thanks, just browsing</button>
        </div>
      </div>
    </div>
  );
}
