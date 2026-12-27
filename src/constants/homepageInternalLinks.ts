import type { RichTextPart } from "@/lib/richText";

/** Shared class for homepage in-content SEO links */
export const HOMEPAGE_LINK_CLASS =
  "text-gold underline decoration-gold/40 underline-offset-4 transition-colors hover:decoration-gold";

/** Only these five in-content internal links appear on the homepage (one per text section). */
export const HOMEPAGE_SEO_LINKS = {
  russianEscortsInChennai: {
    text: "Russian escorts in Chennai",
    href: "/",
  },
  foreignEscortsInChennai: {
    text: "foreign escorts in Chennai",
    href: "/",
  },
  chennaiEscorts: {
    text: "Chennai escorts",
    href: "/",
  },
  russianEscortsInBangalore: {
    text: "Russian escorts in Bangalore",
    href: "/russian-escorts-in-bangalore",
  },
  russianEscortsInPune: {
    text: "Russian escorts in Pune",
    href: "/russian-escorts-in-pune",
  },
} as const;

/** HeroIntroSection — one link */
export const HOMEPAGE_HERO_INTRO_PARTS: RichTextPart[] = [
  {
    text:
      "Welcome to a private foreign escort desk in Chennai. We arrange verified international companions for dinner dates, hotel outcall and social evenings. Whether you are travelling for business or planning a night in the city, our handpicked roster of ",
  },
  HOMEPAGE_SEO_LINKS.russianEscortsInChennai,
  {
    text:
      ", European, Latin and Asian companions is confirmed for current availability before a booking is set.",
  },
];

/** IntroTextSection — one link */
export const HOMEPAGE_TEXT_INTRO_PARA_0: RichTextPart[] = [
  { text: "When you search for " },
  HOMEPAGE_SEO_LINKS.foreignEscortsInChennai,
  {
    text:
      ", you deserve more than a random listing. The desk keeps verified international companions, transparent rates and round-the-clock coordination. Russian, European, Latin and Asian profiles are selected for presentation, conversation and reliability.",
  },
];

/** RussianEscortsGuideSection — one link (Bangalore hub) */
export const HOMEPAGE_RUSSIAN_GUIDE_PARA_0: RichTextPart[] = [
  { text: "Travelling to Karnataka? Our " },
  HOMEPAGE_SEO_LINKS.russianEscortsInBangalore,
  {
    text:
      " desk follows the same verified roster and discreet concierge standard you get in Chennai. In Tamil Nadu, start with a WhatsApp message that includes your area, time and duration.",
  },
];

/** HighProfileRussianSection — one link */
export const HOMEPAGE_HIGH_PROFILE_PARA_0: RichTextPart[] = [
  {
    text:
      "Foreign Escorts keeps a short list of high-profile ",
  },
  HOMEPAGE_SEO_LINKS.chennaiEscorts,
  {
    text:
      ". Companions are selected for presentation, conversation and reliability, and they are used to hotel, dinner and private-residence bookings. Courtesy and clear expectations make the evening easier for everyone.",
  },
];

/** ExperienceTextSection — one link (Pune hub) */
export const HOMEPAGE_EXPERIENCE_COL_0: RichTextPart[] = [
  {
    text:
      "Heading to Maharashtra? Explore ",
  },
  HOMEPAGE_SEO_LINKS.russianEscortsInPune,
  {
    text:
      " with the same private desk — share your preferences for nationality, duration, location, and occasion. Our team responds within the hour with available companions matching your brief. No awkward back-and-forth, no hidden fees.",
  },
];

/** PhilosophyTextSection — no in-content internal SEO links */
export const HOMEPAGE_PHILOSOPHY_LEAD =
  "We believe foreign escorts in Chennai should feel effortless — like calling a trusted concierge, not navigating a marketplace.";
