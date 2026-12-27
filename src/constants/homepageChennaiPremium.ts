import modelC1 from "@/assets/models/c1.jpg";
import modelP1 from "@/assets/about/14.png";
import newModel2 from "@/assets/profiles/4.jpg";
import vip from "@/assets/profiles/12.webp";
import type { RichTextPart } from "@/lib/richText";

export const CHENNAI_PREMIUM = {
  choosingHighClass: {
    eyebrow: "Elite Companions",
    title: "Choosing High Class Escorts Chennai",
    image: vip,
    imageAlt: "High class Chennai escorts — VIP foreign companions for discreet hotel outcall",
    cta: "View VIP Escorts",
    ctaHref: "#portfolio",
  },
  browseCollection: {
    eyebrow: "The Gallery",
    title: "How to Browse the Collection",
    steps: [
      { n: "01", label: "Scroll the roster", desc: "Open our curated gallery and study every verified face and figure." },
      { n: "02", label: "Choose a profile", desc: "Russian, European, Latin or Asian — pick the companion who suits the evening." },
      { n: "03", label: "WhatsApp the desk", desc: "One discreet message. We confirm availability and arrival privately." },
    ],
  },
  discreetByDesign: {
    eyebrow: "Zero Trace",
    title: "Discreet by Design",
  },
  vipInternational: {
    eyebrow: "VIP Roster",
    title: "VIP Companion International",
    image: newModel2,
    imageAlt: "VIP international escorts in Chennai — Russian and European models",
    cta: "Book a VIP Escort",
  },
  completePrivacy: {
    eyebrow: "Your Secret",
    title: "Complete Privacy & Absolute Discretion",
  },
  exceptionalModel: {
    eyebrow: "International",
    title: "Exceptional International Model",
    image: modelP1,
    imageAlt: "Exceptional foreign escorts in Chennai — tall Russian companions",
  },
  personalised: {
    eyebrow: "Tailored",
    title: "Personalised Service",
    highlights: [
      { title: "Your pace", desc: "A slow dinner or a shorter hotel visit — you set the tone." },
      { title: "Your brief", desc: "Tell the desk the occasion and preferred style of evening; we match a suitable companion." },
      { title: "Your schedule", desc: "Dinner, overnight, or an hour between meetings — the same discreet standard." },
    ],
  },
  experienceDifference: {
    eyebrow: "Elite Agency",
    title: "Experience the Difference",
    cta: "Book Tonight",
  },
} as const;

/** Homepage premium blocks: plain copy only (internal SEO links live in `homepageInternalLinks.ts`). */
export const CHENNAI_PREMIUM_COPY: {
  choosingHighClass: RichTextPart[];
  browseCollection: RichTextPart[];
  discreetByDesign: RichTextPart[];
  vipInternational: RichTextPart[];
  completePrivacy: RichTextPart[];
  exceptionalModel: RichTextPart[];
  personalised: RichTextPart[];
  experienceDifference: RichTextPart[];
} = {
  choosingHighClass: [
    {
      text:
        "Choosing a high-class Chennai escort should feel organised. Companions are handpicked for presentation, conversation and discretion. Whether you need company for a gala or a private hotel evening, the desk confirms who is available and what the rate is before anyone travels.",
    },
  ],
  browseCollection: [
    {
      text:
        "Browse the current Chennai roster, choose a profile that suits the evening, and send a discreet WhatsApp message. The desk confirms availability and handles the rest.",
    },
  ],
  discreetByDesign: [
    {
      text:
        "Bookings are discreet by design. We do not store client files or make unsolicited calls. Your companion arrives professionally presented, and the details of the evening stay private.",
    },
  ],
  vipInternational: [
    {
      text:
        "VIP companions in Chennai are selected for presentation, conversation and reliability. The roster includes Russian, European and Latin profiles suited to dinners, events and private hotel evenings. Share the occasion and the desk will suggest who is available.",
    },
  ],
  completePrivacy: [
    {
      text:
        "When you book with the desk, your identity stays private. We communicate on WhatsApp or phone and coordinate a discreet arrival. Your public life remains separate from the booking.",
    },
  ],
  exceptionalModel: [
    {
      text:
        "International companions in Chennai are chosen for presentation, conversation and reliability. An evening with a Russian escort is planned around your schedule, with timing and rates confirmed in advance.",
    },
  ],
  personalised: [
    {
      text:
        "No two evenings are the same. Tell the desk whether you want dinner, a social date or a private hotel visit, and we match a companion to that brief.",
    },
  ],
  experienceDifference: [
    {
      text:
        "Verified profiles, transparent rates and a desk that answers. From the first message to the final confirmation, the booking stays organised and private. Book tonight.",
    },
  ],
};

/** Decorative accent image for privacy split (optional visual in bento) */
export const CHENNAI_PREMIUM_ACCENT = modelC1;
