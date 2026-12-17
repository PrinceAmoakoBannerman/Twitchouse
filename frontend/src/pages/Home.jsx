import { Link } from "react-router-dom";
import { useApi } from "../api.js";
import { CASE_STUDIES, CONTACT, REASONS, SERVICES, STATS } from "../content.js";
import { useSeo } from "../seo.js";
import Icon from "../components/Icon.jsx";
import { CaseCard, Eyebrow, JoinBanner, SectionHead } from "../components/Blocks.jsx";
import { EnquiryForm } from "../components/Forms.jsx";
import { ClientMarquee, ServiceCarousel, ServiceSlider } from "../components/Slider.jsx";
import Hero, { CountUp } from "../components/Hero.jsx";

const PROCESS = [
  ["target", "Brief & insight", "We learn about your brand, your audience and what success looks like."],
  ["pen", "Strategy & creative", "We plan the campaign and create the idea, materials and content."],
  ["bolt", "Activation", "Our teams deliver it on campus, in store, at events and online."],
  ["pulse", "Reporting", "You get a clear report on reach, engagement and results."],
];

export default function Home() {
  useSeo(null, "Twitchouse Africa helps brands connect, engage and grow across Africa through experiential, campus and digital marketing.");
  const { data: stats } = useApi("stats/", STATS);
  const { data: services } = useApi("services/", SERVICES);
  const { data: work } = useApi("case-studies/?featured=1", CASE_STUDIES);

  return (
    <>
      <Hero stats={stats} />

      {/* TRUSTED BY */}
      <section className="trusted" aria-label="Clients">
        <p className="trusted-label">Trusted by leading brands</p>
        <ClientMarquee />
      </section>

      {/* SERVICES */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="What we do" title="Our services" link={["/services", "View all services"]} />
          <ServiceSlider services={services} />
          <ServiceCarousel services={services} />
        </div>
      </section>

      {/* PROCESS */}
      <section className="section section-soft">
        <div className="container">
          <SectionHead eyebrow="How we work" title="From brief to results" text="A clear, four-step process, with one team accountable from start to finish." />
          <ol className="process">
            {PROCESS.map(([icon, title, text], i) => (
              <li key={title} className="process-step">
                <span className="process-icon"><Icon name={icon} size={24} /><span className="process-num">{i + 1}</span></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* WHY TWITCHOUSE */}
      <section className="band">
        <div className="container">
          <div className="band-head">
            <div>
              <Eyebrow light>Why Twitchouse Africa</Eyebrow>
              <h2>Bold conversations. Measurable impact.</h2>
            </div>
            <p>Good campaigns need insight, creativity, a clear strategy and careful execution. We bring all four to every project.</p>
          </div>
          <div className="grid-3 reasons">
            {REASONS.map((r, i) => (
              <div key={r.title} className="reason">
                <span className="reason-num">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{r.title}</h3>
                  <p>{r.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="band-stats">
            {stats.slice(0, 3).map((s) => (
              <div key={s.label}><p className="stat-value"><CountUp value={s.value} /></p><p className="stat-label">{s.label}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* CAMPUS NETWORK */}
      <section className="section">
        <div className="container split">
          <div className="facets campus-panel">
            {stats.slice(0, 2).map((s) => (
              <div key={s.label} className="campus-stat"><p className="stat-value">{s.value}</p><p className="stat-label">{s.label}</p></div>
            ))}
          </div>
          <div className="stack">
            <Eyebrow>Campus network</Eyebrow>
            <h2>Reach students where they live and learn</h2>
            <p className="lead">Our organised student groups run sampling, launches, contests and events on campuses across Ghana. Your brand gets in front of students through people they already know and trust.</p>
            <ul className="check-list">
              <li><Icon name="check" size={18} />Student teams in more than 20 tertiary institutions</li>
              <li><Icon name="check" size={18} />On-the-ground activations, sampling and events</li>
              <li><Icon name="check" size={18} />Reporting on reach and results after every campaign</li>
            </ul>
            <div className="btn-row">
              <Link to="/campus-network" className="btn btn-navy">Learn more</Link>
              <Link to="/campus-network#join" className="text-link">Join as a student <Icon name="arrow" size={16} /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* SELECTED WORK */}
      <section className="section section-soft">
        <div className="container">
          <SectionHead eyebrow="Our work" title="Recent projects" link={["/our-work", "View all work"]} />
          <div className="grid-3">{work.slice(0, 3).map((c) => <CaseCard key={c.slug} item={c} />)}</div>
        </div>
      </section>

      <JoinBanner />

      {/* CONTACT */}
      <section className="section section-soft">
        <div className="container split split-top">
          <div className="stack">
            <Eyebrow>Contact us</Eyebrow>
            <h2>Planning a campaign? Let's talk.</h2>
            <p className="lead">Tell us about your brand, your audience and what you want to achieve. We'll get back to you as soon as possible.</p>
            <ul className="contact-list">
              <li><span className="contact-icon"><Icon name="mail" size={20} /></span><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
              <li><span className="contact-icon"><Icon name="call" size={20} /></span><a href={`tel:${CONTACT.phoneHref}`}>{CONTACT.phone}</a></li>
              <li><span className="contact-icon"><Icon name="pin" size={20} /></span>{CONTACT.address}</li>
            </ul>
          </div>
          <div className="form-card"><h3 className="form-title">Request a proposal</h3><EnquiryForm /></div>
        </div>
      </section>
    </>
  );
}
