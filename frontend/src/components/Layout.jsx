import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import Icon from "./Icon.jsx";
import WelcomePopup from "./WelcomePopup.jsx";
import { FloatingActions, useScrollReveal } from "./Extras.jsx";
import { CONTACT, SERVICES, SOCIALS } from "../content.js";
import { trackPage } from "../seo.js";

const NAV = [
  ["/", "Home"],
  ["/about", "About Us"],
  ["/services", "Services"],
  ["/campus-network", "Campus Network"],
  ["/our-work", "Our Work"],
  ["/blog", "Blog"],
  ["/contact", "Contact"],
];

function Socials() {
  return (
    <div className="socials">
      {SOCIALS.map((s) => (
        <a key={s.name} href={s.url} aria-label={s.name} {...(s.url.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          <Icon name={s.icon} size={16} />
        </a>
      ))}
    </div>
  );
}

function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar-row">
        <div className="topbar-contact">
          <a href={`mailto:${CONTACT.email}`}><Icon name="mail" size={15} />{CONTACT.email}</a>
          <a href={`tel:${CONTACT.phoneHref}`}><Icon name="call" size={15} />{CONTACT.phone}</a>
          <span><Icon name="pin" size={15} />{CONTACT.address}</span>
        </div>
        <Socials />
      </div>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const overHero = pathname === "/";
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-locked", open);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const light = (overHero && !scrolled) || open; // white logo and links

  // On the home page already: close the menu and scroll back to the top.
  const goHome = () => {
    setOpen(false);
    if (pathname === "/") window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const cls = ["site-header", overHero ? "over-hero" : "", scrolled ? "scrolled" : "", open ? "menu-open" : ""].join(" ").trim();

  return (
    <header className={cls}>
      <div className="container header-row">
        <Link to="/" className="logo" aria-label="Twitchouse Africa home" onClick={goHome}>
          <img src={light ? "/images/logo_h_rev.png" : "/images/logo_h.png"} alt="Twitchouse Africa" width="150" height="51" />
        </Link>
        <button className="menu-toggle" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
          <Icon name={open ? "close" : "menu"} label={open ? "Close menu" : "Open menu"} />
        </button>
        <nav id="main-nav" aria-label="Main" className={open ? "nav open" : "nav"}>
          {NAV.map(([to, label], i) => (
            <NavLink key={to} to={to} end={to === "/"} style={{ "--i": i }}>{label}</NavLink>
          ))}
          <Link to="/contact" className="btn btn-primary nav-cta">Let's Talk</Link>
          <div className="nav-contact">
            <a href={`mailto:${CONTACT.email}`}><Icon name="mail" size={16} />{CONTACT.email}</a>
            <a href={`tel:${CONTACT.phoneHref}`}><Icon name="call" size={16} />{CONTACT.phone}</a>
            <Socials />
          </div>
        </nav>
      </div>
    </header>
  );
}

function FooterCol({ title, children, defaultOpen }) {
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <div className={open ? "footer-col open" : "footer-col"}>
      <button type="button" className="footer-col-head" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span>{title}</span>
        <Icon name="chevronDown" size={16} className="footer-chevron" />
      </button>
      <div className="footer-col-body">{children}</div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-cta">
          <div>
            <h2>Ready to grow your brand?</h2>
            <p>Let's start a conversation about your next campaign.</p>
          </div>
          <Link to="/contact" className="btn btn-primary btn-lg">Let's Talk <Icon name="arrow" size={18} /></Link>
        </div>

        <div className="footer-brand">
          <Link to="/" aria-label="Twitchouse Africa home" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <img src="/images/logo_h_rev.png" alt="Twitchouse Africa" width="180" height="61" />
          </Link>
          <p>Experiential and campus marketing for brands that want to reach young people in Ghana and across Africa.</p>
          <Socials />
        </div>

        <div className="footer-cols">
          <FooterCol title="Company" defaultOpen>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/our-work">Our Work</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/privacy">Privacy Notice</Link></li>
            </ul>
          </FooterCol>
          <FooterCol title="Services">
            <ul>{SERVICES.map((s) => <li key={s.slug}><Link to={`/services#${s.slug}`}>{s.title}</Link></li>)}</ul>
          </FooterCol>
          <FooterCol title="Get in touch">
            <ul>
              <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
              <li><a href={`tel:${CONTACT.phoneHref}`}>{CONTACT.phone}</a></li>
              <li>{CONTACT.address}</li>
            </ul>
          </FooterCol>
          <FooterCol title="For students">
            <p>Join our campus network and work on real brand campaigns while you study.</p>
            <Link to="/campus-network#join" className="btn btn-outline-light">Join the network</Link>
          </FooterCol>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Twitchouse Africa. All rights reserved.</p>
          <p>Accra, Ghana</p>
        </div>
      </div>
    </footer>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  useScrollReveal();
  useEffect(() => {
    window.scrollTo(0, 0);
    trackPage(pathname);
  }, [pathname]);

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <TopBar />
      <Header />
      <main id="main"><Outlet /></main>
      <Footer />
      <FloatingActions />
      <WelcomePopup />
    </>
  );
}
