import profileHero from "@/assets/profiles/22.webp";
import profileDifference from "@/assets/profiles/1.webp";
import profileCompanions from "@/assets/profiles/5.webp";
import profileDiscretion from "@/assets/profiles/9.webp";
import profileTransparency from "@/assets/profiles/14.webp";

export const WHY_CHOOSE_PAGE_META = {
  title: "Why Gentlemen Choose Our Escort Agency | Chennai · Bangalore · Pune",
  description:
    "No bait profiles, no awkward surprises — just verified international escorts, cash-friendly billing, and a concierge that answers at midnight. See what sets us apart.",
  keywords:
    "why choose escort agency, verified Russian escorts, discreet hotel outcall, best foreign escorts India",
};

export const WHY_CHOOSE_HERO = {
  eyebrow: "Why choose us",
  title: "Why Choose Foreign Escorts",
  intro: "Chennai · Bangalore · Pune — one desk, one standard.",
};

export type WhyChooseSection = {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  image?: string;
};

export const WHY_CHOOSE_DIFFERENCE: WhyChooseSection = {
  eyebrow: "The difference",
  title: "Why We're Not Just Another Escort Agency",
  paragraphs: [
    "Every agency says the same thing — \"verified girls, discreet service, best rates.\" Most of them are lying. We're not.",
    "We keep a **short, deliberate roster** across Chennai, Bangalore, and Pune. Every companion is personally interviewed, identity-verified, and confirmed for the city you're actually in. If she's not in town — we tell you. No fake photos. No bait-and-switch. No girl at the door who looks nothing like the one you chose.",
    "From the first WhatsApp message to the final goodbye, the booking stays between you and the desk. We don't store client files. We don't follow up uninvited. And your companion arrives dressed for the occasion — a five-star dinner, a corporate gala, or a night that never leaves the room.",
    "The desk confirms who is actually available, keeps rates clear, and handles every booking privately.",
  ],
  image: profileDifference,
};

export const WHY_CHOOSE_COMPANIONS: WhyChooseSection = {
  eyebrow: "The companions",
  title: "Handpicked International Companions — Not Stock Photos",
  paragraphs: [
    "Our roster isn't scraped from the internet. Every companion is **real, verified, and personally interviewed** before she joins the desk. Russian, European, Latin and Asian profiles are selected for presentation and conversation.",
    "Companions are multilingual and used to five-star hotels, dinners and social events. They arrive professionally presented and briefed on the evening you planned.",
    "Whether you're in Chennai for a night, Bangalore for a week, or Pune for a weekend, the standard stays the same. Every companion is verified, and availability is confirmed before a booking is set.",
  ],
  image: profileCompanions,
};

export const WHY_CHOOSE_DISCRETION: WhyChooseSection = {
  eyebrow: "The discretion",
  title: "Zero Records. Zero Traces. A Night That Stays Yours.",
  paragraphs: [
    "Discretion isn't a feature — it's the foundation. We don't store your name. We don't call your hotel. We don't send follow-up messages. Your companion arrives like a ghost — professionally dressed, quietly confident, and gone before anyone notices she was ever there.",
    "Every booking is handled via **WhatsApp or direct call**. No forms. No third-party data sharing. No records of who you are once the night is set. Whether you're a business traveller, a local gentleman, or a visiting executive — your reputation stays intact.",
    "We also coordinate discreet in-room arrivals to all 4-star, 5-star, and luxury boutique hotels across Chennai, Bangalore, and Pune. No front-desk questions. No awkward encounters. No paper trail.",
    "Your privacy isn't a promise — it's a protocol. And we follow it every single time.",
  ],
  image: profileDiscretion,
};

export const WHY_CHOOSE_TRANSPARENCY: WhyChooseSection = {
  eyebrow: "The transparency",
  title: "Upfront Rates. No Hidden Fees. No Surprises at the Door.",
  paragraphs: [
    "We discuss rates before you book — not after. ₹15,000 for a short date. ₹40,000 for overnight. Everything is confirmed upfront. No hidden charges and no last-minute extras once the booking is set.",
    "You pay only when your companion arrives — and only if she's everything we promised. If she's not, you walk away. No questions. No penalty. That's how confident we are in our roster.",
    "We also offer flexible packages — dinner dates, hotel outcall, overnight stays, travel companions, event plus-ones, and VIP experiences. Tell us the shape of your evening, and we match a companion to it. Simple. Transparent. Effortless.",
    "Most agencies upsell. We don't. We simply deliver what we promised — and let the night speak for itself.",
  ],
  image: profileTransparency,
};

export const WHY_CHOOSE_EXPERIENCE = {
  eyebrow: "The experience",
  title: "What to Expect When You Book With Us",
  steps: [
    {
      title: "Before Your Date",
      body: "Share your preferences: nationality, duration, location, and occasion. Our team responds within the hour with available companions matching your brief. No awkward back-and-forth. No hidden fees.",
    },
    {
      title: "During Your Evening",
      body: "Your escort arrives on time, professionally dressed, and ready to impress. Whether it's a dinner at a five-star hotel in Nungambakkam, a private evening at your residence in Adyar, or a hotel suite in Koramangala — every detail is handled with grace.",
    },
    {
      title: "After Your Booking",
      body: "Your privacy remains intact. We never contact you unsolicited or share your details. Many of our clients return weekly — because consistency, discretion, and genuine quality are what we deliver every single time.",
    },
  ],
  closing:
    "This is not just an agency. It is a standard — and we hold every booking to it. Chennai. Bangalore. Pune. One desk. One promise. One unforgettable night.",
};

export const WHY_CHOOSE_IMAGES = {
  hero: profileHero,
};
