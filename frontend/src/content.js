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
  { name: "MTN", logo: "/images/clients/mtn-yellow.svg", h: 50 },
  { name: "Telecel", logo: "/images/clients/telecel.png", h: 44 },
  { name: "Coca-Cola", logo: "/images/clients/cocacola.svg", h: 40 },
  { name: "Fan Milk", color: "#0B4EA2" }, // no logo file yet: send the official one to replace this text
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

// Placeholder photos (openly licensed, from Wikimedia Commons). Replace them with
// Twitchouse Africa's own campaign photos when available, and update PHOTO_CREDITS.
export const SERVICE_IMAGES = {
  "experiential-sales-activation": "/images/services/experiential-sales-activation.jpg",
  "campus-marketing": "/images/services/campus-marketing.jpg",
  "brand-activation-management": "/images/services/brand-activation-management.jpg",
  "trade-merchandising": "/images/services/trade-merchandising.jpg",
  "digital-marketing": "/images/services/digital-marketing.jpg",
  "strategy-creative": "/images/hero_team.jpg",
};

export const CASE_IMAGES = {
  "indomie-u13-football-league": "/images/work/indomie-u13-football-league.jpg",
  "momo-15-stakeholder-dinner-awards": "/images/work/momo-15-stakeholder-dinner-awards.jpg",
  "gse-commercial-paper-launch": "/images/work/gse-commercial-paper-launch.jpg",
};

// Shown on the Privacy page, as the photo licences require.
export const PHOTO_CREDITS = [
  { file: "/images/services/experiential-sales-activation.jpg", title: "Chale Wote Street Art Festival 5.jpg", author: "Fquasie", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Chale_Wote_Street_Art_Festival_5.jpg" },
  { file: "/images/services/campus-marketing.jpg", title: "AfroCuration Ghana 2023 on KNUST Campus Students and Lecturers.jpg", author: "Jemima2019", license: "CC0", source: "https://commons.wikimedia.org/wiki/File:AfroCuration_Ghana_2023_on_KNUST_Campus_Students_and_Lecturers.jpg" },
  { file: "/images/services/brand-activation-management.jpg", title: "Accra Mall (Interior).jpg", author: "jbdodane", license: "CC BY 2.0", source: "https://commons.wikimedia.org/wiki/File:Accra_Mall_(Interior).jpg" },
  { file: "/images/services/trade-merchandising.jpg", title: "Accra Mall Supermarket 1.jpg", author: "jbdodane", license: "CC BY 2.0", source: "https://commons.wikimedia.org/wiki/File:Accra_Mall_Supermarket_1.jpg" },
  { file: "/images/services/digital-marketing.jpg", title: "Selfie with phone.jpg", author: "Fquasie", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Selfie_with_phone.jpg" },
  { file: "/images/work/indomie-u13-football-league.jpg", title: "Children playing football with their barefoot in northern Ghana.jpg", author: "Tahiru Rajab", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Children_playing_football_with_their_barefoot_in_northern_Ghana.jpg" },
  { file: "/images/work/momo-15-stakeholder-dinner-awards.jpg", title: "American Spaces Creative Currency Event.jpg", author: "U.S. Embassy Ghana", license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:American_Spaces_Creative_Currency_Event.jpg" },
  { file: "/images/work/gse-commercial-paper-launch.jpg", title: "Accra Skyline.jpg", author: "Synth85", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Accra_Skyline.jpg" },
];
