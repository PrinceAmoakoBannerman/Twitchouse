// About, Services, Campus Network, Contact, Privacy and Not Found pages.
import { Link } from "react-router-dom";
import { useApi } from "../api.js";
import { CONTACT, PHOTO_CREDITS, REASONS, SERVICE_IMAGES, SERVICES, STATS } from "../content.js";
import { useSeo } from "../seo.js";
import Icon from "../components/Icon.jsx";
import { CtaPanel, Eyebrow, PageHero, SectionHead, StatRow } from "../components/Blocks.jsx";
import { EnquiryForm, StudentSignupForm } from "../components/Forms.jsx";

export function About() {
  useSeo("About Us", "Twitchouse Africa is an experiential marketing agency with organised student groups in 20+ tertiary institutions.");
  const { data: stats } = useApi("stats/", STATS);
  return (
    <>
      <PageHero title="About Us"
        text="An experiential marketing agency based in Accra, with student groups in more than 20 tertiary institutions." />
      <section className="section">
        <div className="container split split-top">
          <div className="stack">
            <Eyebrow>Who we are</Eyebrow>
            <h2>Marketing that reaches young Africans</h2>
            {/* Replace or extend with the company story supplied by Twitchouse Africa */}
            <p className="lead">Twitchouse Africa plans and runs experiential, campus and digital marketing for local and international brands.</p>
            <p>Our organised student groups give brands direct access to young people on campus, and our team handles everything around them: strategy, creative, events, merchandising and reporting.</p>
            <StatRow stats={stats} />
          </div>
          <img src="/images/hero_team.jpg" alt="The Twitchouse Africa team" className="about-img" />
        </div>
      </section>
      <section className="mv-band">
        <div className="container mv-grid">
          <div className="mv-item">
            <p className="eyebrow eyebrow-light">Our mission</p>
            <p className="mv-text">To deliver value-for-money promotional marketing solutions that exceed the expectations of our clients and best suit the youth.</p>
          </div>
          <div className="mv-item">
            <p className="eyebrow eyebrow-light">Our vision</p>
            <p className="mv-text">To become a major preferred marketing agency that strongly projects brands and businesses to the 15 to 40 age group in Ghana and the rest of Africa.</p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="How we work" title="What sets us apart" />
          <div className="numbered-grid">
            {REASONS.map((r, i) => (
              <div key={r.title} className="numbered">
                <span className="numbered-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaPanel title="Let's work together" text="Tell us about your next campaign." />
    </>
  );
}

export function Services() {
  useSeo("Services", "Experiential and campus marketing, brand activation, trade merchandising, digital marketing and strategy across Africa.");
  const { data: services } = useApi("services/", SERVICES);
  return (
    <>
      <PageHero title="Our Services"
        text="Experiential and campus marketing are at the centre of what we do. Around them, we plan, create and measure every part of the campaign." />
      <section className="section">
        <div className="container service-grid">
          {services.map((s, i) => (
            <article key={s.slug} id={s.slug} className="card service-detail">
              {(s.image || SERVICE_IMAGES[s.slug]) && <img src={s.image || SERVICE_IMAGES[s.slug]} alt={s.title} className="service-img" loading="lazy" />}
              <div className="stack-sm">
                <span className="service-index">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="h3">{s.title}</h2>
                <p>{s.summary}</p>
                {s.description && s.description.split(/\n\s*\n/).map((p, k) => <p key={k}>{p}</p>)}
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaPanel title="Have a campaign in mind?" text="We'll put together a proposal that fits your goals and budget." />
    </>
  );
}

const STEPS = [
  ["Sign up", "Fill in the form with your details and interests."],
  ["Hear from us", "Our team reviews sign-ups and contacts students for upcoming campaigns."],
  ["Get to work", "Take part in activations, events and content on your campus."],
];

const BENEFITS = [
  ["Real experience", "Work on campaigns for well-known brands."],
  ["Build your CV", "Gain skills in marketing, events and sales."],
  ["Earn while you study", "Paid opportunities that fit around lectures."],
];

export function CampusNetwork() {
  useSeo("Campus Network", "Twitchouse Africa's organised student groups span 20+ tertiary institutions. Brands reach students; students join the network.");
  const { data: stats } = useApi("stats/", STATS);
  const { data: institutions } = useApi("institutions/", []);
  return (
    <>
      <PageHero title="Campus Network"
        text="Organised student groups in more than 20 tertiary institutions across Ghana." />
      <section className="section">
        <div className="container split split-top">
          <div className="stack">
            <Eyebrow>For brands</Eyebrow>
            <h2>Reach students through students</h2>
            <p className="lead">Run sampling, product launches, contests and events through student teams who already have the trust of their peers.</p>
            <StatRow stats={stats.slice(0, 2)} />
            <Link to="/contact" className="btn btn-navy align-start">Reach students on campus</Link>
          </div>
          <div className="stack">
            {institutions.length > 0 ? (
              <>
                <h3>Institutions in the network</h3>
                <ul className="institution-list">{institutions.map((i) => <li key={i.id}>{i.name}{i.city && <span> · {i.city}</span>}</li>)}</ul>
              </>
            ) : (
              <div className="facets campus-panel">
                {stats.slice(0, 2).map((s) => (
                  <div key={s.label} className="campus-stat"><p className="stat-value">{s.value}</p><p className="stat-label">{s.label}</p></div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container split">
          <figure className="photo-stat">
            <img src="/images/services/campus-marketing.jpg" alt="Students at a campus event" loading="lazy" />
            {stats[1] && (
              <figcaption><strong>{stats[1].value}</strong><span>{stats[1].label}</span></figcaption>
            )}
          </figure>
          <div className="stack">
            <Eyebrow>For students</Eyebrow>
            <h2>Why join the network?</h2>
            <p className="lead">Get hands-on marketing experience with real brands while you study.</p>
            <ol className="benefit-list">
              {BENEFITS.map(([t, d], i) => (
                <li key={t}>
                  <span className="benefit-num">{String(i + 1).padStart(2, "0")}</span>
                  <div><strong>{t}</strong><p>{d}</p></div>
                </li>
              ))}
            </ol>
            <a href="#join" className="btn btn-primary align-start">Join the network <Icon name="arrow" size={18} /></a>
          </div>
        </div>
      </section>
      <section id="join" className="section">
        <div className="container">
          <div className="join-panel">
            <div className="join-steps">
              <Eyebrow light>Join us</Eyebrow>
              <h2>How it works</h2>
              <p>Three simple steps to get started.</p>
              <ol className="timeline">
                {STEPS.map(([t, d], i) => (
                  <li key={t}>
                    <span className="timeline-label">Step {i + 1}</span>
                    <strong>{t}</strong>
                    <p>{d}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="join-form">
              <h3 className="form-title">Join the Campus Network</h3>
              <StudentSignupForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function Contact() {
  useSeo("Contact", "Request a proposal from Twitchouse Africa or get in touch with our team in Accra.");
  return (
    <>
      <PageHero title="Contact Us" text="Tell us about your brand and what you want to achieve, and we'll get back to you." />
      <section className="section">
        <div className="container split split-top">
          <div className="stack">
            <h2>Get in touch</h2>
            <ul className="contact-list">
              <li><span className="contact-icon"><Icon name="mail" size={20} /></span><div><strong>Email</strong><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></div></li>
              <li><span className="contact-icon"><Icon name="call" size={20} /></span><div><strong>Phone</strong><a href={`tel:${CONTACT.phoneHref}`}>{CONTACT.phone}</a></div></li>
              <li><span className="contact-icon"><Icon name="pin" size={20} /></span><div><strong>Office</strong><span>{CONTACT.address}</span></div></li>
            </ul>
            <iframe
              title="Map of Accra, Ghana"
              className="map"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=Accra,Ghana&output=embed"
            />
          </div>
          <div className="form-card"><h3 className="form-title">Request a proposal</h3><EnquiryForm /></div>
        </div>
      </section>
    </>
  );
}

export function Privacy() {
  useSeo("Privacy Notice");
  return (
    <>
      <PageHero title="Privacy Notice" />
      <section className="section">
        <div className="container narrow prose">
          {/* Template text: have Twitchouse Africa review it before launch. */}
          <p>When you fill in a form on this website, Twitchouse Africa receives the details you enter, such as your name, email address, phone number and, for students, your institution and interests.</p>
          <p>We use these details only to respond to your enquiry or to consider you for the campus network. We do not sell them.</p>
          <p>Your details are stored securely and are only visible to authorised Twitchouse Africa staff. You can ask us to update or delete them at any time by emailing <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.</p>
          <p>This website may use analytics to count visits and see which pages are popular.</p>
          <h2>Photo credits</h2>
          <ul className="credits">
            {PHOTO_CREDITS.map((c) => (
              <li key={c.file}><a href={c.source} target="_blank" rel="noopener noreferrer">{c.title.replace(/\.(jpe?g|png)$/i, "")}</a> by {c.author}, {c.license}{c.license.startsWith("CC BY") && " (resized)"}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

export function NotFound() {
  useSeo("Page not found");
  return (
    <PageHero title="Page not found" crumb="404" text={<>The page you're looking for doesn't exist. Go back to the <Link to="/">homepage</Link>.</>} />
  );
}
