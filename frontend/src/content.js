// Fallback content, shown when the API is not running.
// The live content is managed in the admin dashboard.

export const CONTACT = {
  email: "info@twitchouse.com",
  phone: "+233 531 100 149",
  phoneHref: "+233531100149",
  address: "Accra, Ghana",
};

// Replace "#" with the real profile links before launch.
export const SOCIALS = [
  { name: "LinkedIn", icon: "linkedin", url: "#" },
  { name: "Instagram", icon: "instagram", url: "#" },
  { name: "Facebook", icon: "facebook", url: "#" },
];

export const STATS = [
  { value: "20+", label: "tertiary institutions" },
  { value: "5,000+", label: "students in our network" },
  { value: "10+", label: "years in business" },
];

export const SERVICES = [
  { title: "Experiential & Sales Activation", slug: "experiential-sales-activation", icon: "bolt", summary: "Immersive consumer experiences that turn touchpoints into memorable moments and browsers into buyers." },
  { title: "Campus Marketing", slug: "campus-marketing", icon: "campus", summary: "Activations run by our organised student groups in 20+ tertiary institutions, where young audiences live and learn." },
  { title: "Brand Activation & Management", slug: "brand-activation-management", icon: "megaphone", summary: "End-to-end activations that put your product in the hands of the youth, with strategy, execution and results reporting." },
  { title: "Trade Merchandising", slug: "trade-merchandising", icon: "bag", summary: "In-store and on-campus merchandising that keeps your brand visible at the point of purchase." },
  { title: "Digital Marketing", slug: "digital-marketing", icon: "phone", summary: "Social-first campaigns built for Africa's mobile-first youth, from content strategy to paid media." },
  { title: "Strategy & Creative", slug: "strategy-creative", icon: "pen", summary: "Insight-led strategy, creative design and production that give every campaign a sharp idea and a strong look." },
];

export const CASE_STUDIES = [
  { title: "Indomie U13 Football League", slug: "indomie-u13-football-league", client: "Indomie", category: "Sports activation", result: "" },
  { title: "MoMo@15 National Stakeholder Dinner & Awards", slug: "momo-15-stakeholder-dinner-awards", client: "MTN Mobile Money", category: "Corporate event", result: "" },
  { title: "Ghana Stock Exchange Commercial Paper Launch", slug: "gse-commercial-paper-launch", client: "Ghana Stock Exchange", category: "Launch event", result: "" },
];

// Client logos in public/images/clients/. Confirm permission with each brand before launch.
// Brands without a logo file yet are shown as text; add the file and a "logo" path to switch.
export const CLIENTS = [
  { name: "MTN", logo: "/images/clients/mtn.svg", h: 44 },
  { name: "Telecel" },
  { name: "Coca-Cola", logo: "/images/clients/cocacola.svg", h: 40 },
  { name: "Fan Milk" },
  { name: "Guinness", logo: "/images/clients/guinness.svg", h: 52 },
  { name: "Airtel", logo: "/images/clients/airtel.png", h: 52 },
  { name: "Unilever", logo: "/images/clients/unilever.svg", h: 34 },
  { name: "Nestlé", logo: "/images/clients/nestle.svg", h: 36 },
];

// Extra detail for the services slideshow, matched to services by slug.
export const SERVICE_POINTS = {
  "experiential-sales-activation": ["Product sampling and trials", "Roadshows and pop-up experiences", "Sales drives with trained brand ambassadors"],
  "campus-marketing": ["Student teams on campuses across Ghana", "Hall, faculty and campus-wide events", "Student ambassador programmes"],
  "brand-activation-management": ["Activation planning and logistics", "Staffing, training and supervision", "Reporting on reach and results"],
  "trade-merchandising": ["Point-of-sale materials and displays", "Store and outlet audits", "Shelf visibility and stock checks"],
  "digital-marketing": ["Social media content and management", "Influencer and creator campaigns", "Paid social and performance reporting"],
  "strategy-creative": ["Campaign strategy and planning", "Concepts, design and copywriting", "Photo and video production"],
};

export const REASONS = [
  { icon: "layers", title: "Integrated solutions", text: "Strategy, creative, digital, experiential, events and production under one roof." },
  { icon: "pulse", title: "Proven brand impact", text: "Campaigns with leading local and international brands that drive awareness, engagement and results." },
  { icon: "check", title: "End-to-end execution", text: "From concept to completion, one team manages every stage for seamless delivery." },
];
