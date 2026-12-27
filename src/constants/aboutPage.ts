import {
  BadgeCheck,
  Clock,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import aboutHero from "@/assets/about/1.jpg";
import aboutDesk from "@/assets/about/2.jpg";
import aboutCompanions from "@/assets/about/4.jpg";
import aboutPromise from "@/assets/about/6.jpg";
import aboutRoster1 from "@/assets/about/7.jpg";
import aboutRoster2 from "@/assets/about/10.jpg";
import aboutRoster3 from "@/assets/about/12.jpg";
import aboutPhilosophy from "@/assets/about/14.png";
import aboutVip from "@/assets/about/12.jpg";
import aboutWhyChoose from "@/assets/about/10.jpg";
import aboutEvents from "@/assets/about/7.jpg";
import { CATEGORIES } from "@/constants/homepage";

const homepageCategoryImage = (title: string) =>
  CATEGORIES.find((category) => category.title === title)?.image ?? CATEGORIES[0].image;

export const ABOUT_IMAGES = {
  hero: aboutHero,
  standard: aboutDesk,
  roster: [aboutRoster1, aboutRoster2, aboutRoster3] as const,
  limited: aboutPromise,
  whyChoose: aboutWhyChoose,
  booking: aboutPromise,
  events: aboutEvents,
  categories: homepageCategoryImage("VIP Escorts"),
  locations: aboutRoster1,
  hotels: aboutRoster2,
  faq: aboutPhilosophy,
  philosophy: aboutPhilosophy,
  experience: aboutDesk,
  vip: aboutVip,
  desk: aboutDesk,
  companions: aboutCompanions,
  promise: aboutPromise,
};

export const ABOUT_DESK = {
  eyebrow: "The desk",
  title: "A Small Desk. A Short List. A Night You Won't Forget.",
  paragraphs: [
    "We're not a catalogue. We're not a call centre. We're a desk — small, deliberate, and built for gentlemen who know exactly what they want and refuse to settle for less.",
    "Every companion on our roster has been interviewed, verified, and confirmed for the city you're actually in. Chennai is home. Bangalore and Pune are arranged by the same team, with the same rule: if she's not in town, we say so. No fake profiles. No bait-and-switch. No girl at the door who looks nothing like the photo.",
    "From the first WhatsApp message to the final goodbye, everything stays between you and the desk. We don't store client files. We don't follow up uninvited. And your companion? She arrives dressed for the occasion — a five-star dinner, a corporate gala, or a night that never leaves the room.",
    "Share the evening you have in mind. The desk matches a verified companion, confirms the rate, and keeps the booking private.",
  ],
};

export const ABOUT_COMPANIONS = {
  eyebrow: "The companions",
  title: "Verified international companions, chosen with care.",
  paragraphs: [
    "The roster includes Russian, European, Latin and Asian companions selected for presentation, conversation and reliability. Photographs are current, and availability is confirmed for the city you are in.",
    "Companions are used to hotel dinners, social events and private evenings. They arrive professionally presented and briefed on timing and location.",
    "Every profile is verified before joining the list. If someone is travelling, the desk says so rather than sending a substitute.",
    "Whether you want a dinner date or a quieter hotel visit, share the brief and we will suggest who fits. Verified. Discreet. Available when confirmed.",
  ],
};

export const ABOUT_PROMISE = {
  eyebrow: "The promise",
  title: "Verified Companions. Zero Records. A Night That Stays Between Us.",
  paragraphs: [
    "We don't do chaos. We don't do drama. We do one thing — and we do it better than anyone else in Chennai, Bangalore, and Pune.",
    "Every booking is handled with absolute discretion. Your name is never stored. Your hotel is never called. Your companion arrives like a ghost — professionally dressed, quietly confident, and gone before anyone notices she was ever there.",
    "We discuss rates upfront: ₹15,000 for a short date, ₹40,000 for overnight. No hidden fees. No surprises at the door. No awkward negotiations in the dark. You pay only when she arrives — and only if she's everything we promised.",
    "Our clients come back weekly, not because we're cheap, but because we're consistent. Because the woman who shows up is the woman you chose. Because the night feels effortless — like calling a trusted concierge, not navigating a marketplace.",
    "That's the standard. That's the desk. That's Foreign Escorts.",
  ],
};

export const ABOUT_HERO = {
  eyebrow: "The house",
  title: "Discretion, presence, and a roster we stand behind.",
  paragraphs: [
    "Foreign Escorts is not a catalogue — it's a curated desk. We arrange verified international companions for private evenings, hotel outcall, and social occasions across Chennai, Bangalore, and Pune. Every companion on our roster is personally interviewed, confirmed for the city you're actually in, and matched to the shape of your evening — whether that's a quiet dinner in Nungambakkam, a hotel suite in Koramangala, or a private residence in Koregaon Park.",
    "The work stays quiet on purpose: a short list, a direct desk, and no record of who you are once the night is set. We don't store client files, we don't follow up uninvited, and your companion arrives dressed for the occasion — a five-star dinner, a corporate gala, or a night that never leaves the room.",
    "From the first WhatsApp message to the final goodbye, everything stays between you and the desk. That's the standard. That's the house.",
  ],
  badges: [
    "Handpicked international escorts",
    "24/7 discreet booking support",
    "Chennai · Bangalore · Pune",
  ],
};

export const ABOUT_STANDARD = {
  eyebrow: "The standard",
  title: "A small desk, not a catalogue.",
  lead: "Most agencies promise a city-wide folder. We keep the list short enough to stand behind every photograph.",
  paragraphs: [
    "Every companion is interviewed and confirmed for the city you are actually in — Chennai is the home desk, while Bangalore and Pune are arranged by the same people, with the same rule: if she is not in town, we say so.",
    "From the first message, the booking stays between you and the desk. We do not store a client file, we do not follow up uninvited, and the companion arrives dressed for a hotel suite, a dinner, or a private residence.",
    "Why the list stays limited? Because a long roster looks impressive and then fails at the hotel door. We would rather confirm one companion who matches the evening than send a gallery you will not meet. That is the whole method: verify, match, arrive on time.",
  ],
};

export const ABOUT_ROSTER = {
  eyebrow: "The roster",
  title: "Three kinds of evening. One house.",
  intro:
    "The photographs below are from this roster — not a stock library. Each card is a way the desk is usually asked to arrange the night across Chennai, Bangalore, and Pune.",
  cards: [
    {
      label: "Private evenings",
      detail: "Dinner and suite",
      body: "A companion who can hold conversation over dinner and keep the evening unhurried. For clients who want a private night planned around comfort and discretion.",
    },
    {
      label: "Social occasions",
      detail: "Events and travel",
      body: "Corporate gatherings, gallery openings, weekend getaways. She walks in on your arm, charms the room, and leaves with you.",
    },
    {
      label: "Hotel outcall",
      detail: "On the hour you set",
      body: "Discreet arrival to your hotel or residence anywhere in Chennai, Bangalore, or Pune — professionally presented, verified, and ready to impress without a single question asked.",
    },
  ],
  closing: "Every card is a promise we can keep. That's why the roster stays small.",
};

export const ABOUT_LIMITED = {
  title: "Why the list stays limited.",
  paragraphs: [
    "A long roster looks impressive and then fails at the hotel door. We would rather confirm one companion who matches the evening than send a gallery you will not meet. That is the whole method: verify, match, arrive on time.",
    "We've seen what happens when agencies treat companions like inventory — the photos don't match, the girl who shows up isn't the one you chose, and the night collapses before it begins. We don't operate that way. Every companion on our desk is someone we've spoken to, confirmed for the city you're in, and matched to your brief.",
    "Whether you're in Chennai for a night, Bangalore for a week, or Pune for a weekend, the standard doesn't change. The list stays short. The companions stay real. And the night stays exactly between you and the desk. No catalogues. No bait-and-switch. Just verified companionship that shows up.",
  ],
};

export type AboutWhyCard = { icon: LucideIcon; title: string; desc: string };

export const ABOUT_WHY_CARDS: AboutWhyCard[] = [
  {
    icon: Wallet,
    title: "Affordable Price",
    desc: "Transparent rates with no hidden fees. ₹15,000 for a short date, ₹40,000 for overnight. Pay only when your companion arrives.",
  },
  {
    icon: Sparkles,
    title: "Attractive Models",
    desc: "Real, verified companions from Russia, Europe, Latin America, and Asia. No stock photos. No fake profiles.",
  },
  {
    icon: BadgeCheck,
    title: "Genuine Profile",
    desc: "Every companion is personally interviewed and identity-verified before joining the roster.",
  },
  {
    icon: MessageCircle,
    title: "Easy to Contact",
    desc: "WhatsApp or call. Same-day confirmations. 24/7 support.",
  },
  {
    icon: Clock,
    title: "24/7 Service",
    desc: "Available around the clock for bookings across all three cities.",
  },
  {
    icon: ShieldCheck,
    title: "Absolute Privacy & Discretion",
    desc: "No data stored. No names leaked. Your night stays yours.",
  },
];

export const ABOUT_WHY_INTRO =
  "We offer a carefully selected roster of professional companions for authentic company and private evenings across Chennai, Bangalore, and Pune. The desk keeps every booking discreet, confirms who is actually available, and matches the evening to you — from a dinner out to a hotel suite.";

export const ABOUT_WHY_CLOSING =
  "This is not just an agency. It is a standard — and we hold every booking to it.";

export const ABOUT_PROCESS = [
  {
    n: "01",
    title: "Enquire",
    desc: "Contact us via WhatsApp or call — share your date, time, and preferences. No forms. No awkward questions. Just a direct conversation with the desk.",
  },
  {
    n: "02",
    title: "Select",
    desc: "We share available foreign escorts matching your requirements within hours. You choose who you want — Russian, European, Latin, or Asian — and we confirm availability in your city.",
  },
  {
    n: "03",
    title: "Confirm",
    desc: "Booking confirmed discreetly — location, duration, and companion finalised. No advance payment. No hidden charges. Everything discussed upfront.",
  },
  {
    n: "04",
    title: "Meet",
    desc: "Your escort arrives on time, professionally presented, and ready to impress. Whether it's a hotel in Chennai, a residence in Bangalore, or a suite in Pune — she shows up dressed for the occasion and ready for the night you planned.",
  },
];

export const ABOUT_EVENTS = {
  eyebrow: "Events & Social",
  title: "Companions for Every Occasion",
  paragraphs: [
    "Corporate gatherings, private parties, gallery openings, and weekend getaways — our foreign escorts in Chennai, Bangalore, and Pune bring charm, conversation, and unmistakable international elegance to any occasion. Full concierge coordination included.",
    "Need a companion for a business dinner in Nungambakkam? A plus-one for a wedding in Koramangala? Someone to keep you company at a product launch in Hinjewadi? Our companions are trained for social settings — they know how to hold a conversation, how to dress for the room, and how to make you look good without trying.",
    "From the moment she arrives to the moment you say goodbye, everything is handled. No awkward introductions. No explaining who she is. Just a beautiful, intelligent companion who knows her role and plays it perfectly.",
  ],
  cta: "Book for an Event",
};

export const ABOUT_CATEGORIES = [
  {
    title: "VIP Escorts",
    desc: "Premium foreign companions for exclusive engagements. For clients who demand the best and won't settle for less.",
    image: homepageCategoryImage("VIP Escorts"),
  },
  {
    title: "Dinner Dates",
    desc: "Elegant escorts for fine dining and social evenings. She dresses for the restaurant, holds her own in conversation, and makes the night memorable.",
    image: homepageCategoryImage("Dinner Dates"),
  },
  {
    title: "Hotel Outcall",
    desc: "Discreet visits to your hotel anywhere in Chennai, Bangalore, or Pune. Same-day confirmations. Verified companions. Zero questions asked.",
    image: homepageCategoryImage("Hotel Outcall"),
  },
  {
    title: "Evening Events",
    desc: "Companions for private parties and corporate galas, with coordination that continues after the event if you want.",
    image: homepageCategoryImage("Evening Events"),
  },
];

export const ABOUT_LOCATIONS = {
  eyebrow: "Where we answer",
  title: "Locations",
  intro:
    "Three cities, and the neighbourhoods the desk already covers for hotel and home outcall.",
  closing:
    "Every location is covered by the same desk, the same standard, and the same promise: verified companions, discreet arrival, and a night that stays between us.",
  cities: [
    {
      name: "Chennai",
      note: "Home desk",
      href: "/",
      areas:
        "T Nagar, OMR, Anna Nagar, Nungambakkam, Adyar, ECR, Mylapore, Besant Nagar, Alwarpet, Guindy, Velachery, Porur.",
    },
    {
      name: "Bangalore",
      note: "City desk",
      href: "/russian-escorts-in-bangalore",
      areas:
        "Koramangala, Indiranagar, Whitefield, Electronic City, HSR Layout, Jayanagar, MG Road, Hebbal.",
    },
    {
      name: "Pune",
      note: "City desk",
      href: "/russian-escorts-in-pune",
      areas:
        "Koregaon Park, Baner, Hinjewadi, Kalyani Nagar, Viman Nagar, Aundh, Kharadi.",
    },
  ],
};

export const ABOUT_HOTELS = {
  eyebrow: "Hotel outcall",
  title: "Hotels",
  intro:
    "These are the Chennai addresses we already coordinate. Tell us your hotel if it is not listed — the desk still arranges the arrival.",
  footer:
    "We also coordinate with 4-star, 5-star, and luxury boutique hotels across Bangalore and Pune. Your companion arrives discreetly, professionally dressed, and ready for the evening — no front-desk questions, no awkward encounters, no record of her visit.",
};

export const ABOUT_MARQUEE = {
  title: "Verified International Companions — Book Tonight",
  subtitle:
    "Call or WhatsApp the desk. Same-day confirmations, discreet hotel outcall, and a roster we stand behind. Whether you're in Chennai for a night, Bangalore for a week, or Pune for a weekend — your companion is one message away. Russian, European, Latin, or Asian. Dinner date, hotel outcall, or overnight. The desk confirms within the hour.",
};

export const ABOUT_FAQ = [
  {
    q: "How quickly can a booking be confirmed?",
    a: "Within 1–2 hours. Same-day bookings are available across Chennai, Bangalore, and Pune. Advance bookings are welcome if you like to plan ahead.",
  },
  {
    q: "Are the companions based in the city?",
    a: "Chennai is the home desk. Bangalore and Pune companions are arranged by the same team, with the same verification standard. If she is not in town, we say so.",
  },
  {
    q: "Do you arrange hotel outcall?",
    a: "Yes. We coordinate discreet in-room arrivals to all 4-star, 5-star, and luxury boutique hotels across all three cities.",
  },
  {
    q: "Is the enquiry kept private?",
    a: "Absolutely. We do not store client files, share details, or follow up uninvited. Your privacy is the priority.",
  },
  {
    q: "What can I ask the desk to arrange?",
    a: "Dinner dates, hotel outcall, overnight stays, travel companions, event plus-ones, and VIP experiences. Tell us the shape of your evening — we match a companion to it.",
  },
];

export const ABOUT_PHILOSOPHY = {
  eyebrow: "The philosophy",
  title: "Companionship Without Compromise.",
  paragraphs: [
    "We believe foreign escorts should feel effortless — like calling a trusted concierge, not navigating a marketplace.",
    "Every profile on our site represents a real, verified companion — never stock imagery, never bait-and-switch. Rates are discussed upfront: ₹15,000 for short dates, ₹40,000 for overnight — no surprises at the door. We serve business travellers, locals, and visiting executives who value their time, reputation, and privacy equally.",
    "This is not just an agency. It is a standard — and we hold every booking to it.",
  ],
};

export const ABOUT_EXPERIENCE = {
  eyebrow: "What to expect",
  title: "What to Expect When You Book.",
  steps: [
    {
      title: "Before Your Date",
      body: "Share your preferences: nationality, duration, location, and occasion. Our team responds within the hour with available companions matching your brief. No awkward back-and-forth, no hidden fees.",
    },
    {
      title: "During Your Evening",
      body: "Your escort arrives on time, professionally dressed, and ready to impress. Whether it's a dinner at a five-star hotel in Nungambakkam or a private evening at your residence in Adyar, every detail is handled with grace.",
    },
    {
      title: "After Your Booking",
      body: "Your privacy remains intact. We never contact you unsolicited or share your details. Many of our clients return weekly — because consistency, discretion, and genuine quality are what we deliver every single time.",
    },
  ],
};

export const ABOUT_VIP = {
  eyebrow: "Travel companions",
  title: "VIP International Packages — Escorts Who Travel With You.",
  paragraphs: [
    "For clients who want companionship beyond a single night, we offer VIP international packages that allow you to take your companion with you on trips. Whether it's a business trip to Bangalore, a weekend getaway to Pondicherry, or an international vacation — our companions are happy to travel with you.",
    "Our VIP companions are seasoned travellers who are comfortable in any environment. They're fluent in multiple languages, well-versed in etiquette, and endlessly adventurous. They'll be your partner, your confidante, and your perfect companion — all in one.",
    "Contact our international concierge for custom quotes and availability across Chennai, Bangalore, and Pune.",
  ],
};
