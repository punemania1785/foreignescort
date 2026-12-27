import model1 from "@/assets/models/1.jpg";
import model2 from "@/assets/models/2.jpg";
import model3 from "@/assets/models/3.jpg";
import about3 from "@/assets/about/12.jpg";
import model4 from "@/assets/models/4.jpg";
import model5 from "@/assets/models/5.jpg";
import model6 from "@/assets/models/6.jpg";
import model7 from "@/assets/models/7.jpg";
import model8 from "@/assets/models/8.jpg";
import modelC1 from "@/assets/models/c1.jpg";
import modelM1 from "@/assets/models/m1.jpeg";
import modelNud from "@/assets/models/nud.jpg";
import modelP1 from "@/assets/models/p1.jpg";
import dinnerDatesImg from "@/assets/dinner dates.jpeg";
import night from "@/assets/nights.jpeg";
import vip from "@/assets/vip.jpeg";
import outcall from "@/assets/outcall.jpeg";
import newModel1 from "@/assets/new/1.jpeg";
import newModel2 from "@/assets/new/2.jpeg";
import newModel3 from "@/assets/new/3.jpeg";
import profile01 from "@/assets/profiles/1.webp";
import profile02 from "@/assets/profiles/2.webp";
import profile06 from "@/assets/profiles/6.webp";
import profile09 from "@/assets/profiles/9.webp";
import profile15 from "@/assets/profiles/15.webp";
import aboutImg1 from "@/assets/about/1.jpg";
import aboutImg4 from "@/assets/about/4.jpg";
import aboutImg6 from "@/assets/about/6.jpg";
import korImg1 from "@/assets/kor/1.png";
import korImg2 from "@/assets/kor/2.png";
import korImg3 from "@/assets/kor/3.png";
import whitefield1 from "@/assets/white-filed/1.jpeg";
import whitefield2 from "@/assets/white-filed/2.jpeg";
import whitefield3 from "@/assets/white-filed/3.jpeg";

export const MODELS_SECTION = {
  eyebrow: "Our Escorts",
  title: "How to choose the right foreign escort in Chennai",
  subtitle: "Twelve verified international companions — browse the roster, then WhatsApp the desk.",
};

export const BRAND = { name: "FOREIGN ESCORTS", city: "Chennai" };

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "/about" },
  { label: "Why Us", href: "/why-choose-us" },
  { label: "Models", href: "#portfolio" },
  { label: "Locations", href: "#locations" },
  { label: "Hotels", href: "#hotels" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const HERO = {
  headline: "Chennai's Exclusive Foreign Escorts Experience",
  subheadline:
    "Discover our handpicked selection of premium foreign escorts in Chennai — Russian, European, Latin and Asian companions for VIP dates, private events and discreet outcall services.",
  primaryCta: "View Escorts",
  secondaryCta: "Book Now",
  tag: "Premium  |  Discreet  |  Professional",
};

export const STATS = [
  { value: "100%", label: "Verified Escorts" },
  { value: "24/7", label: "Confidential Booking" },
  { value: "50+", label: "International Companions" },
];

export const ABOUT = {
  eyebrow: "About Us",
  title: "What makes our Russian escorts in Chennai stand out",
  body: [
    "Foreign Escorts keeps a short, verified roster of Russian and international companions in Chennai. Profiles are interviewed in person, photographs are current, and availability is confirmed for the city you are actually in.",
    "Discretion matters in Chennai. From the first WhatsApp or call, your details stay with the desk. We do not store client files, share personal information, or follow up uninvited. Outcall is coordinated so your companion arrives at the hotel or residence on time and professionally presented.",
  ],
  points: [
    "Handpicked international escorts",
    "24/7 discreet booking support",
    "Outcall across all Chennai areas",
  ],
  image: model7,
};

import { ESCORTS_PROFILE_ROSTER_14 } from "@/constants/escortsProfileRoster";

export const MODELS = ESCORTS_PROFILE_ROSTER_14.map((c) => ({
  name: c.name,
  flag: "",
  nationality: "",
  price: c.price,
  tags: c.tags,
  image: c.image,
}));

/** Homepage portfolio grid — verified companions (same roster site-wide). */
export const MODELS_PORTFOLIO = MODELS;

export const MODELS_CAROUSEL = {
  eyebrow: "Quick Browse",
  title: "Swipe Through Our Companions",
  subtitle: "Each escort, a unique card — scroll to explore our international roster.",
};

export const CATEGORIES = [
  { title: "VIP Escorts", desc: "Premium foreign companions for exclusive engagements.", image: vip },
  { title: "Dinner Dates", desc: "Elegant escorts for fine dining and social evenings.", image: dinnerDatesImg },
  { title: "Hotel Outcall", desc: "Discreet visits to your hotel anywhere in Chennai.", image: outcall },
    { title: "Evening Events", desc: "Companions for parties, dinners and corporate galas.", image: night },
];

export const SERVICES = [
  { title: "Verified Companions", description: "Authentic foreign escorts — personally interviewed, verified and available for immediate booking in Chennai." },
  { title: "Total Discretion", description: "Your privacy is paramount. Every booking is handled with complete confidentiality from enquiry to meeting." },
  { title: "Tailored Experiences", description: "Customised companionship — dinner dates, overnight stays, travel escorts and VIP outcall across Chennai." },
];

export const WHY_CHOOSE = [
  { n: "01", title: "Genuine Foreign Escorts", desc: "Real international companions from Russia, Europe, Latin America and Asia — not stock photos, not fake profiles." },
  { n: "02", title: "Fast & Discreet Booking", desc: "WhatsApp or call — your preferred escort confirmed within hours, with full coordination handled by our team." },
  { n: "03", title: "100% Confidential", desc: "No data shared, no names leaked. Every client and every escort is protected under strict privacy protocols." },
  { n: "04", title: "Premium Service Only", desc: "We maintain a limited, elite roster to ensure every foreign escorts experience in Chennai meets the highest standard." },
];

export const RUNWAY_SECTION = {
  eyebrow: "VIP Companionship",
  title: "Luxury escort service across Chennai",
  paragraphs: [
    "Chennai is a practical city for business travel, coastal weekends and private evenings. Our luxury escort service covers airport arrivals, ECR stays, Nungambakkam hotels and OMR residences with the same discreet concierge standard.",
    "The roster includes Russian, European, Latin and Asian companions selected for conversation, presentation and reliability. Dinner dates, hotel visits and overnight bookings are planned around your schedule rather than a one-size template.",
    "Every companion is verified before joining the list. If a profile is not in town, the desk says so. Rates and duration are discussed before confirmation so there are no surprises at the door.",
    "Bookings are handled on WhatsApp, seven days a week. Coverage includes Nungambakkam, the airport corridor, OMR and ECR. Privacy stays with the desk from the first message to the end of the evening.",
  ],
  learnMoreLabel: "Learn more",
  cta: "Book a VIP Escort",
  image: newModel1,
};

export const EVENTS_SECTION = {
  eyebrow: "Events & Social",
  title: "Companions for Every Occasion",
  body: "Corporate gatherings, private parties, gallery openings and weekend getaways — our foreign escorts in Chennai bring charm, conversation and unmistakable international elegance to any occasion. Full concierge coordination included.",
  cta: "Book for an Event",
  image: newModel2,
};

export const CAMPAIGN_SECTION = {
  eyebrow: "Outcall Services",
  title: "Discreet Hotel & Home Visits",
  body: "Need a foreign escort at your hotel in Chennai? Our outcall service covers all major hotels and residential areas — discreet arrival, verified companions and flexible booking durations from a few hours to overnight.",
  cta: "Request Outcall",
  image: newModel3,
};

export const PROCESS = [
  { n: "01", title: "Enquire", desc: "Contact us via WhatsApp or call — share your date, time and preferences." },
  { n: "02", title: "Select", desc: "We share available foreign escorts matching your requirements within hours." },
  { n: "03", title: "Confirm", desc: "Booking confirmed discreetly — location, duration and companion finalised." },
  { n: "04", title: "Meet", desc: "Your escort arrives on time, professionally presented and ready to impress." },
];

export const FAQ = [
  {
    q: "How quickly can I book a foreign escort in Chennai?",
    a: "Same-day bookings are often possible within 1–2 hours, depending on location and availability. Russian escorts in Chennai can be arranged for a short date, an evening, or overnight. WhatsApp the desk with your area and preferred time for a current confirmation.",
  },
  {
    q: "Are your escorts actually based in Chennai?",
    a: "Yes. Companions offered for Chennai bookings are confirmed as locally available. If someone is travelling, the desk will say so rather than send a substitute. Coverage includes T Nagar, Anna Nagar, OMR, ECR and other main neighbourhoods.",
  },
  {
    q: "Do you offer outcall to hotels?",
    a: "Yes. Outcall is available to major Chennai hotels such as ITC Grand Chola, The Leela Palace and Taj Coromandel, as well as private residences and serviced apartments. Please follow the hotel's visitor policy.",
  },
  {
    q: "Is my booking completely confidential?",
    a: "Yes. Enquiries stay with the booking desk. We do not store client files, share personal details, or contact you unsolicited. Companions arrive and leave discreetly.",
  },
  {
    q: "What services do your foreign escorts offer?",
    a: "Typical bookings include dinner dates, hotel outcall, social events, overnight stays and travel companionship. Share the occasion, duration and preferred style of evening, and the desk will suggest suitable profiles.",
  },
];

export const TESTIMONIALS = [
  {
    quote: "The companion matched the photographs, arrived on time, and the desk kept every detail private. Useful for a short business stay in Chennai.",
    author: "Rahul K., Business Traveller, Chennai",
  },
  {
    quote: "Booking took one WhatsApp conversation. Availability was clear, the rate was confirmed upfront, and there was no pressure to pay in advance.",
    author: "Vikram S., Client, T Nagar",
  },
  {
    quote: "I needed a companion for a corporate dinner in Anna Nagar. She was well presented, easy to talk to, and the coordination stayed discreet.",
    author: "Aarav M., Client, Anna Nagar",
  },
  {
    quote: "I was staying in Nungambakkam and the companion reached the hotel within about ninety minutes. The process was straightforward from enquiry to arrival.",
    author: "David W., International Traveller",
  },
  {
    quote: "I have booked more than once. Profiles stay consistent, communication is direct, and the desk does not follow up unless I ask.",
    author: "Suresh K., Regular Client, Adyar",
  },
];

/** Split hero–style companion quote (homepage featured block) */
export const FEATURED_COMPANION_SAYS = {
  eyebrow: "From the roster",
  title: "What Our Companions Say",
  quote:
    "Working with this desk changed how I think about the job. Every client is briefed, every hotel is confirmed, and I am never sent somewhere I have not agreed to. The team treats us like professionals — not products. When the evening is a five-star dinner or a quiet suite in Nungambakkam, I arrive prepared, and I leave with the same discretion I was promised on day one.",
  author: "Elena, Russian Escort · Chennai",
  cta: "VIEW THE ROSTER",
  ctaHref: "/#portfolio",
  image: about3,
  imageAlt: "Russian escorts in Chennai — Foreign Escorts companion",
};

export const CTA_BANNER = {
  headline: "Book Your Foreign Escort in Chennai",
  subtext: "Contact our booking team now — available 24/7.",
  button: "Get in Touch",
};

export const MID_BANNER = {
  headline: "New Foreign Escorts Available Now",
  subtext: "Limited slots this week. Book your preferred companion today.",
  button: "Book Now",
};

export const QUIET_BANNER = {
  headline: "Looking for a Foreign Escort in Chennai?",
  subtext: "Tell us your date, time and preferences — we'll reply within the hour.",
  button: "Start a Conversation",
};

export const FOOTER = {
  tagline: "Chennai's most trusted foreign escorts agency — premium international companions, discreet outcall and VIP concierge since 2020.",
  quickLinks: [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "/about" },
    { label: "Why Us", href: "/why-choose-us" },
    { label: "Our Escorts", href: "#portfolio" },
    { label: "Services", href: "#services" },
    { label: "Book Now", href: "/contact" },
    { label: "Contact", href: "/contact" },
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],
  services: [
    { label: "VIP Escorts", href: "#services" },
    { label: "Dinner Dates", href: "#services" },
    { label: "Hotel Outcall", href: "#services" },
    { label: "Private Events", href: "#services" },
    { label: "Overnight Booking", href: "/contact" },
  ],
  contact: {
    email: "",
    telegram: "https://telegram.me/MrX1406",
    phone: "+91 73300 04111",
    whatsapp: "+91 73300 04111",
    whatsappLink:
      "https://wa.me/917330004111?text=Hi%2C%20I%20would%20like%20to%20enquire%20about%20booking%20a%20companion",
    whatsappPrefillMessage:
      "Hi, I would like to enquire about booking a companion",
    phoneLink: "tel:+917330004111",
    hours: "24/7 — Every Day",
    location: "Chennai, Tamil Nadu, India",
  },
  badges: ["100% Verified", "Fully Discreet", "Same-Day Booking"],
  disclaimer: "All companions are independent adults. Services are companionship-based. Bookings subject to availability.",
  copyright: "© 2026 Foreign Escorts Chennai. All rights reserved.",
};

export const COVERAGE_AREAS = {
  eyebrow: "Service Areas",
  title: "Foreign Escorts Across Chennai",
  subtitle: "Discreet outcall to every major neighbourhood — your companion arrives wherever you are.",
  areas: [
    { name: "T Nagar", desc: "Central Chennai — hotels & residences" },
    { name: "Anna Nagar", desc: "North Chennai premium outcall" },
    { name: "OMR / IT Corridor", desc: "Tech parks & business hotels" },
    { name: "ECR", desc: "Beach resorts & luxury villas" },
    { name: "Adyar", desc: "South Chennai upscale areas" },
    { name: "Nungambakkam", desc: "Five-star hotels & fine dining" },
  ],
};

export const RATES_PACKAGES = {
  eyebrow: "Rates & Packages",
  title: "Transparent rates and flexible packages",
  subtitle: "Short dates, evening bookings and overnight packages are confirmed before the meeting. Rates stay clear from the first message.",
  packages: [
    { duration: "1 Hour", label: "Short Date", price: "₹15,000", features: ["Dinner or drinks", "Hotel outcall", "One companion"], featured: false },
    { duration: "3 Hours", label: "Evening Package", price: "₹30,000", features: ["Extended companionship", "Event attendance", "Priority selection"], featured: true },
    { duration: "Overnight", label: "Full Night", price: "₹40,000", features: ["12-hour booking", "Travel companion", "VIP concierge"], featured: false },
  ],
};

export const NATIONALITIES = {
  eyebrow: "International Roster",
  title: "Companions From Around the World",
  subtitle: "Our foreign escorts in Chennai represent the finest international beauty and sophistication.",
  regions: [
    { flag: "🇷🇺", region: "Russian & Eastern European", count: "15+", desc: "Striking Slavic beauty with poise and elegance" },
    { flag: "🇪🇺", region: "European", count: "12+", desc: "Spanish, Italian, French and German companions" },
    { flag: "🇧🇷", region: "Latin American", count: "10+", desc: "Brazilian and Colombian warmth and charm" },
    { flag: "🇯🇵", region: "Asian", count: "8+", desc: "Japanese, Korean and Southeast Asian grace" },
  ],
};

export const SAFETY = {
  eyebrow: "Your Privacy",
  title: "Safe, Verified & Completely Discreet",
  subtitle: "Every foreign escorts booking in Chennai is handled with the highest standards of trust and confidentiality.",
  pillars: [
    { title: "Verified Profiles", desc: "Every escort is personally interviewed and identity-verified before joining our roster." },
    { title: "Encrypted Booking", desc: "All enquiries via WhatsApp or call — no data stored, no third-party sharing." },
    { title: "24/7 Support", desc: "Our concierge team is available around the clock for bookings and coordination." },
    { title: "No Advance Risk", desc: "Transparent terms discussed upfront — pay only when your companion arrives." },
  ],
};

export const GLOBAL_CONCIERGE_BOOKING = {
  eyebrow: "International Concierge",
  headline: "VIP international packages for travel companionship",
  subtext: "Some clients want companionship beyond a single evening. Travel packages can be arranged for Bangalore, Pondicherry or longer trips when a companion is available and willing to travel. Share dates, cities and duration for a custom quote.",

  whatsapp: "WhatsApp Booking",
  call: "Call Concierge",
};

export const FOREIGN_ARRIVAL_BOOKING = {
  stamp: "CHENNAI · ARRIVAL",
  headline: "She Flies In. You Check In.",
  subtext: "Russian, European and Latin companions — personally coordinated from abroad and delivered discreetly to your hotel in Chennai tonight.",
  cta: "Reserve Tonight",
  tags: ["First Class", "Discreet", "Same Night"],
  departures: [
    { city: "Moscow", time: "22:40", status: "Available" },
    { city: "Paris", time: "23:15", status: "Available" },
    { city: "Madrid", time: "21:50", status: "Limited" },
    { city: "Tokyo", time: "00:30", status: "Available" },
  ],
};

export const PASSPORT_BOOKING = {
  ref: "FE-CHE-2026",
  headline: "Your booking, confirmed with the desk",
  subtext: "Name your preferred nationality — Russian, European, Latin or Asian — and the concierge confirms availability within the hour.",
  cta: "Confirm Booking",
  stamps: ["VERIFIED", "DISCREET", "24/7"],
};

export const TEXT_INTRO = {
  eyebrow: "Our Promise",
  quote: "Genuine international companions, clear rates, and complete discretion.",
  paragraphs: [
    "When you search for foreign escorts in Chennai, you deserve more than a random listing. The desk keeps verified international companions, transparent rates and round-the-clock coordination. Russian, European, Latin and Asian profiles are selected for presentation, conversation and reliability.",
    "Every profile is real, every photograph is current, and every enquiry stays confidential. The desk does not upsell after confirmation. The aim is a well-organised evening that matches what was agreed.",
  ],
};

export const TEXT_EXPERIENCE = {
  eyebrow: "The Experience",
  title: "What to Expect When You Book",
  columns: [
    {
      heading: "Before Your Date",
      body: "Share your preferences — nationality, duration, location and occasion. Our team responds within the hour with available companions matching your brief. No awkward back-and-forth, no hidden fees.",
    },
    {
      heading: "During Your Evening",
      body: "Your escort arrives on time, professionally dressed and ready to impress. Whether it's a dinner at a five-star hotel in Nungambakkam or a private evening at your residence in Adyar, every detail is handled with grace.",
    },
    {
      heading: "After Your Booking",
      body: "Your privacy remains intact. We never contact you unsolicited or share your details. Many of our clients return weekly — because consistency, discretion and genuine quality are what we deliver every single time.",
    },
  ],
};

export const TEXT_PHILOSOPHY = {
  eyebrow: "Our Philosophy",
  title: "Companionship Without Compromise",
  lead: "We believe foreign escorts in Chennai should feel effortless — like calling a trusted concierge, not navigating a marketplace.",
  points: [
    "Every profile on our site represents a real, verified companion — never stock imagery, never bait-and-switch.",
    "Rates are discussed upfront: ₹15,000 for short dates, ₹30,000 for evening packages, ₹40,000 for overnight — no surprises at the door.",
    "We serve business travellers, Chennai locals and visiting executives who value their time, reputation and privacy equally.",
  ],
  closing: "This is not just an agency. It is a standard — and we hold every booking to it.",
};

export const RUSSIAN_ESCORTS_GUIDE = {
  eyebrow: "Russian Escorts · Chennai",
  title: "How to book Russian escorts in Chennai",
  subtitle: "Russian escorts in Chennai",
  paragraphs: [
    "Start with a WhatsApp message that includes your area, preferred time and duration. The desk replies with companions who are actually available in Chennai, not a recycled gallery from another city.",
    "Review the profiles, confirm the rate, and share the hotel or residence details only when you are ready. A good booking is built on clear communication, realistic timing and mutual respect.",
  ],
  cta: "Book a Russian Escort",
  image: modelM1,
};

export const HIGH_PROFILE_RUSSIAN = {
  eyebrow: "High Profile · Chennai",
  title: "High-profile Russian escorts in Chennai",
  paragraphs: [
    "Foreign Escorts keeps a small list of high-profile Russian companions in Chennai. They are selected for presentation, conversation and reliability, and they are used to hotel, dinner and private-residence bookings.",
    "Many clients book in advance around travel dates. Share the occasion and timing early if you want a specific profile. Courtesy and clear expectations make the evening easier for everyone.",
  ],
  cta: "Book High Profile Escorts",
  image: model8,
};

export const CURVACEOUS_RUSSIAN = {
  eyebrow: "Featured Companion",
  title: "Featured Russian companions in Chennai",
  subtitle: "Browse current profiles, then call or WhatsApp the desk.",
  profile: {
    name: "Anastasia",
    profession: "Dinner and hotel companion",
    age: "30 years",
  },
  paragraphs: [
    "Featured companions are chosen for presentation, conversation and the kind of evening they suit best. Some clients want a dinner date; others want a quieter hotel visit after a long day.",
    "Ask the desk which profiles are free tonight. Availability changes, and the team will only offer companions who can actually attend.",
  ],
  cta: "Call to Book Now",
  image: modelNud,
};

export const RUSSIAN_DREAM_PLACE = {
  eyebrow: "Dream Experience",
  title: "Russian escorts in Chennai for a well-planned evening",
  paragraphs: [
    "The Chennai roster includes different looks and personalities. Tell the desk whether you prefer a dinner companion, a social date or a private hotel visit, and they will suggest profiles that fit.",
    "Companions are briefed on timing, dress and location before they travel. The evening works best when expectations are clear and both people are comfortable with the plan.",
  ],
  highlights: ["Poised", "Discreet", "Verified"],
  cta: "Book Your Dream Date",
  image: modelP1,
};
