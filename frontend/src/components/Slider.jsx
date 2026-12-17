import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Icon from "./Icon.jsx";
import { CLIENTS, SERVICE_IMAGES, SERVICE_POINTS } from "../content.js";

const AUTOPLAY_MS = 7000;

/** Services slideshow: service tabs on the left (desktop), one large slide per service. */
export function ServiceSlider({ services }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef(null);
  const count = services.length;

  const go = useCallback((i) => setIndex((i + count) % count), [count]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || reduce || count < 2) return;
    const t = setTimeout(() => go(index + 1), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [index, paused, go, count]);

  if (!count) return null;

  const onTouchStart = (e) => { touchX.current = e.touches[0].clientX; setPaused(true); };
  const onTouchEnd = (e) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
    touchX.current = null;
  };

  return (
    <div className="slider" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel" aria-label="Our services">
      <ol className="slider-tabs" role="tablist">
        {services.map((s, i) => (
          <li key={s.slug}>
            <button role="tab" aria-selected={i === index} className={i === index ? "slider-tab active" : "slider-tab"} onClick={() => { setIndex(i); setPaused(true); }}>
              <span className="slider-tab-num">{String(i + 1).padStart(2, "0")}</span>
              <span>{s.title}</span>
              {i === index && !paused && <span className="slider-progress" style={{ animationDuration: `${AUTOPLAY_MS}ms` }} />}
            </button>
          </li>
        ))}
      </ol>

      <div className="slider-stage" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        {services.map((s, i) => {
          const points = s.points || SERVICE_POINTS[s.slug] || [];
          const image = s.image || SERVICE_IMAGES[s.slug];
          return (
            <article key={s.slug} className={i === index ? "slide active" : "slide"} aria-hidden={i !== index}
              role="tabpanel" aria-roledescription="slide" aria-label={`${i + 1} of ${count}`}>
              <div className="slide-visual facets">
                {image && <img src={image} alt={s.title} loading={i === 0 ? "eager" : "lazy"} />}
                <span className="slide-icon"><Icon name={s.icon} size={28} strokeWidth={1.8} /></span>
                <span className="slide-count">{String(i + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}</span>
              </div>
              <div className="slide-body">
                <h3>{s.title}</h3>
                <p>{s.summary}</p>
                {points.length > 0 && (
                  <ul className="check-list">
                    {points.map((p) => <li key={p}><Icon name="check" size={18} />{p}</li>)}
                  </ul>
                )}
                <Link to={`/services#${s.slug}`} className="text-link" tabIndex={i === index ? 0 : -1}>Learn more <Icon name="arrow" size={16} /></Link>
              </div>
            </article>
          );
        })}
        <div className="slider-controls">
          <button className="slider-btn" onClick={() => { go(index - 1); setPaused(true); }} aria-label="Previous service"><Icon name="chevronLeft" size={20} /></button>
          <div className="slider-dots">
            {services.map((s, i) => (
              <button key={s.slug} className={i === index ? "dot active" : "dot"} aria-label={`Show ${s.title}`} onClick={() => { setIndex(i); setPaused(true); }} />
            ))}
          </div>
          <button className="slider-btn" onClick={() => { go(index + 1); setPaused(true); }} aria-label="Next service"><Icon name="chevronRight" size={20} /></button>
        </div>
      </div>
    </div>
  );
}

/** Phones: a row of service cards you swipe through, with the next card peeking in. */
export function ServiceCarousel({ services }) {
  const track = useRef(null);
  const [active, setActive] = useState(0);

  const onScroll = () => {
    const el = track.current;
    if (!el || !el.children.length) return;
    const step = el.children[0].getBoundingClientRect().width + 14;
    setActive(Math.min(services.length - 1, Math.round(el.scrollLeft / step)));
  };
  const goTo = (i) => {
    const el = track.current;
    const card = el?.children[Math.max(0, Math.min(services.length - 1, i))];
    if (card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: "smooth" });
  };

  return (
    <div className="svc-carousel">
      <div className="svc-track" ref={track} onScroll={onScroll}>
        {services.map((s, i) => {
          const image = s.image || SERVICE_IMAGES[s.slug];
          const points = s.points || SERVICE_POINTS[s.slug] || [];
          return (
            <article key={s.slug} className="svc-card">
              <Link to={`/services#${s.slug}`} className="svc-media" tabIndex={-1} aria-hidden="true">
                {image ? <img src={image} alt="" loading="lazy" /> : <span className="facets" />}
                <span className="svc-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="svc-icon"><Icon name={s.icon} size={20} /></span>
              </Link>
              <div className="svc-body">
                <h3><Link to={`/services#${s.slug}`}>{s.title}</Link></h3>
                <p>{s.summary}</p>
                {points.length > 0 && (
                  <ul className="svc-tags">{points.map((p) => <li key={p}>{p}</li>)}</ul>
                )}
              </div>
            </article>
          );
        })}
      </div>
      <div className="svc-nav">
        <span className="svc-count"><strong>{String(active + 1).padStart(2, "0")}</strong> / {String(services.length).padStart(2, "0")}</span>
        <span className="svc-bar"><span style={{ width: `${((active + 1) / services.length) * 100}%` }} /></span>
        <button className="slider-btn" onClick={() => goTo(active - 1)} aria-label="Previous service" disabled={active === 0}><Icon name="chevronLeft" size={18} /></button>
        <button className="slider-btn" onClick={() => goTo(active + 1)} aria-label="Next service" disabled={active === services.length - 1}><Icon name="chevronRight" size={18} /></button>
      </div>
    </div>
  );
}

function ClientItem({ c }) {
  return c.logo
    ? <img src={c.logo} alt={c.name} style={{ height: c.h || 40 }} loading="lazy" />
    : <span className="client-word">{c.name}</span>;
}

/** Client logos scrolling slowly in a loop. The list is doubled so the loop is seamless. */
export function ClientMarquee() {
  return (
    <div className="marquee" aria-label="Brands we have worked with">
      <ul className="marquee-track">
        {[...CLIENTS, ...CLIENTS].map((c, i) => (
          <li key={i} aria-hidden={i >= CLIENTS.length}><ClientItem c={c} /></li>
        ))}
      </ul>
    </div>
  );
}
