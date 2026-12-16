import { Link } from "react-router-dom";
import Icon from "./Icon.jsx";
import { mediaUrl } from "../api.js";
import { CASE_IMAGES } from "../content.js";

/** The case study cover: uploaded photo first, then the bundled placeholder photo. */
export function caseImage(item) {
  return item.cover_image ? mediaUrl(item.cover_image) : CASE_IMAGES[item.slug] || "";
}

export function Eyebrow({ children, light }) {
  return <p className={light ? "eyebrow eyebrow-light" : "eyebrow"}>{children}</p>;
}

export function SectionHead({ eyebrow, title, text, link }) {
  return (
    <div className="section-head">
      <div>
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h2>{title}</h2>
        {text && <p className="lead">{text}</p>}
      </div>
      {link && <Link to={link[0]} className="text-link">{link[1]} <Icon name="arrow" size={16} /></Link>}
    </div>
  );
}

export function PageHero({ title, text, crumb }) {
  return (
    <section className="page-hero">
      <div className="container">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link><span aria-hidden="true">/</span><span>{crumb || title}</span>
        </nav>
        <h1>{title}</h1>
        {text && <p className="lead">{text}</p>}
      </div>
    </section>
  );
}

export function ServiceCard({ service }) {
  return (
    <article className="card service-card">
      <div className="icon-tile"><Icon name={service.icon} size={26} /></div>
      <h3>{service.title}</h3>
      <p>{service.summary}</p>
      <Link to={`/services#${service.slug}`} className="text-link">Learn more <Icon name="arrow" size={16} /></Link>
    </article>
  );
}

export function CaseCard({ item }) {
  return (
    <article className="case-card">
      <Link to={`/our-work/${item.slug}`} className="case-img-link" tabIndex={-1} aria-hidden="true">
        {caseImage(item) ? (
          <img src={caseImage(item)} alt="" loading="lazy" className="case-img" />
        ) : (
          <div className="case-img case-img-empty facets"><span>{item.client}</span></div>
        )}
      </Link>
      <div className="case-body">
        <p className="case-meta">{item.category}</p>
        <h3><Link to={`/our-work/${item.slug}`}>{item.title}</Link></h3>
        <p className="muted">{item.client}</p>
      </div>
    </article>
  );
}

export function StatRow({ stats }) {
  return (
    <div className="stats">
      {stats.map((s) => (
        <div key={s.label} className="stat">
          <p className="stat-value">{s.value}</p>
          <p className="stat-label">{s.label}</p>
        </div>
      ))}
    </div>
  );
}

export function JoinBanner() {
  return (
    <section className="join-banner">
      <div className="container join-row">
        <div>
          <h2>Are you a student?</h2>
          <p>Join the Twitchouse campus network. Work on real brand campaigns, build your CV and earn while you study.</p>
        </div>
        <Link to="/campus-network#join" className="btn btn-white btn-lg">Join the network</Link>
      </div>
    </section>
  );
}

export function CtaPanel({ title, text, button = "Request a proposal" }) {
  return (
    <section className="cta-band">
      <div className="container join-row">
        <div>
          <h2>{title}</h2>
          {text && <p>{text}</p>}
        </div>
        <Link to="/contact" className="btn btn-primary btn-lg">{button}</Link>
      </div>
    </section>
  );
}
