import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Icon from "./Icon.jsx";

const SLIDES = [
  { src: "/images/hero_team.jpg", label: "Strategy & creative" },
  { src: "/images/services/campus-marketing.jpg", label: "Campus marketing" },
  { src: "/images/services/experiential-sales-activation.jpg", label: "Experiential activation" },
  { src: "/images/services/trade-merchandising.jpg", label: "Trade merchandising" },
];
const WORDS = ["connect", "engage", "grow"];
const SLIDE_MS = 6000;
const WORD_MS = 2600;

const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Counts from 0 up to the number in `value` ("5,000+" → 5000, keeps the "+") once it scrolls into view. */
export function CountUp({ value, duration = 1600 }) {
  const ref = useRef(null);
  const match = String(value).match(/^([^\d]*)([\d,.]+)(.*)$/);
  const target = match ? Number(match[2].replace(/,/g, "")) : null;
  const [n, setN] = useState(target === null || reducedMotion() ? target : 0);

  useEffect(() => {
    if (target === null || reducedMotion()) return;
    const el = ref.current;
    let raf;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t) => {
        const p = Math.min(1, (t - start) / duration);
        setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [target, duration]);

  if (!match) return <span>{value}</span>;
  return <span ref={ref}>{match[1]}{n.toLocaleString("en-US")}{match[3]}</span>;
}

export default function Hero({ stats }) {
  const [slide, setSlide] = useState(0);
  const [word, setWord] = useState(0);

  useEffect(() => {
    if (reducedMotion()) return;
    const s = setInterval(() => setSlide((i) => (i + 1) % SLIDES.length), SLIDE_MS);
    const w = setInterval(() => setWord((i) => (i + 1) % WORDS.length), WORD_MS);
    return () => { clearInterval(s); clearInterval(w); };
  }, []);

  return (
    <section className="hero">
      <div className="hero-slides" aria-hidden="true">
        {SLIDES.map((s, i) => (
          <img key={s.src} src={s.src} alt="" className={i === slide ? "active" : ""} fetchpriority={i === 0 ? "high" : "low"} />
        ))}
      </div>
      <div className="hero-shade" aria-hidden="true" />

      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="hero-tag"><span className="hero-pulse" />Experiential &amp; campus marketing · Accra, Ghana</p>
          <h1>
            We help brands{" "}
            <span className="hero-word" aria-live="polite">
              {WORDS.map((w, i) => <span key={w} className={i === word ? "on" : ""} aria-hidden={i !== word}>{w}</span>)}
            </span>
            <br />across Africa.
          </h1>
          <p className="hero-lead">Campus activations, events, merchandising and digital campaigns for brands that want to reach Africa's young people.</p>
          <div className="hero-actions">
            <Link to="/contact" className="btn btn-primary btn-lg">Start a project <Icon name="arrow" size={18} /></Link>
            <Link to="/our-work" className="btn btn-glass btn-lg">See our work</Link>
          </div>
        </div>
      </div>

      <div className="container hero-bottom">
        <dl className="hero-stats">
          {stats.slice(0, 3).map((s) => (
            <div key={s.label}><dt><CountUp value={s.value} /></dt><dd>{s.label}</dd></div>
          ))}
        </dl>
        <div className="hero-dots" role="group" aria-label="Background photos">
          {SLIDES.map((s, i) => (
            <button key={s.src} className={i === slide ? "on" : ""} onClick={() => setSlide(i)} aria-label={`Show photo: ${s.label}`} aria-pressed={i === slide} />
          ))}
          <span className="hero-caption">{SLIDES[slide].label}</span>
        </div>
      </div>
    </section>
  );
}
