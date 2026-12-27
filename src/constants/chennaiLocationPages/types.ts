import type { RichTextPart } from "@/lib/richText";

export type ChennaiLocationSection = {
  title: string;
  body: string;
  image: string;
  /** When set, story sections render these paragraphs with internal links instead of plain `body`. */
  bodyParagraphsRich?: RichTextPart[][];
};

export type ChennaiChecklistItem = {
  label: string;
  /** Optional; not shown in the compact checklist UI (label-only bullets). */
  body?: string;
};

export type ChennaiChecklistSection = {
  title: string;
  intro: string;
  items: ChennaiChecklistItem[];
  closing?: string;
  image: string;
};

export type ChennaiHotelArea = {
  name: string;
  description: string;
};

export type ChennaiFeaturedHotel = {
  name: string;
  tagline?: string;
  description: string;
  descriptionRich?: RichTextPart[];
  address: string;
  /** Property photo for card layouts */
  image?: string;
  /** e.g. LUXURY · 5 STAR */
  categoryBadge?: string;
  /** Display rating out of 5 */
  rating?: number;
  /** Short amenity chips on list cards */
  amenityPills?: string[];
};

export type ChennaiHotelsBlock = {
  title: string;
  paragraphs: string[];
  paragraphsRich?: RichTextPart[][];
  image: string;
  /** `showcase`: Velachery-style band on all breakpoints. `showcaseOnMd`: beige default on mobile, showcase from md up. */
  layout?: "default" | "showcase" | "showcaseOnMd";
  introEyebrow?: string;
  /** Neighbourhood-style cards (e.g. ECR) */
  areasTitle?: string;
  areas?: ChennaiHotelArea[];
  /** Named properties (e.g. Velachery) */
  featuredTitle?: string;
  featuredHotels?: ChennaiFeaturedHotel[];
  closingNote?: string;
  extraBlock?: { title: string; paragraphs: string[] };
  extraBlocks?: { title: string; paragraphs: string[] }[];
  hotelFaq?: ChennaiFaqBlock;
};

export type ChennaiFaqItem = {
  question: string;
  answer: string;
};

export type ChennaiFaqBlock = {
  title: string;
  items: ChennaiFaqItem[];
};

export type ChennaiGuidePlace = {
  name: string;
  description: string;
  tagline?: string;
  /** Photo for showcase / list layouts (left panel). */
  image?: string;
  /** External link shown under the description (e.g. official site). */
  websiteUrl?: string;
  websiteLinkLabel?: string;
};

export type ChennaiGuideBlock = {
  title: string;
  intro: string;
  introRich?: RichTextPart[];
  placesTitle?: string;
  places: ChennaiGuidePlace[];
  closing?: string;
  image?: string;
  /** `showcase`: stacked profile-style area cards. `list`: heading + intro + horizontal list cards (beige band). */
  placesLayout?: "grid" | "showcase" | "list";
};

export type ChennaiPortalSection = {
  title: string;
  image: string;
  intro: string[];
  whyTitle: string;
  whyItems: ChennaiChecklistItem[];
  howTitle: string;
  howParagraphs: string[];
};

export type ChennaiLocationPageContent = {
  slug: string;
  name: string;
  shortName: string;
  areaType: string;
  heroImage: string;
  heroTitle: string;
  heroIntro?: string;
  heroParagraphs?: string[];
  /** Pink-emphasis keywords in hero (no links); overrides plain hero paragraphs when set. */
  heroParagraphsRich?: RichTextPart[][];
  skipIntroBand?: boolean;
  /** Hero shows plain paragraphs only; put internal links in section `bodyParagraphsRich` instead. */
  skipHeroInternalLinks?: boolean;
  /** When true, hero + section bodies use SEO keyword emphasis (no internal links in hero). */
  seoKeywordHighlights?: boolean;
  sections: ChennaiLocationSection[];
  portalSection?: ChennaiPortalSection;
  checklistSection?: ChennaiChecklistSection;
  faq?: ChennaiFaqBlock;
  hotels?: ChennaiHotelsBlock;
  sightseeing?: ChennaiGuideBlock;
  dining?: ChennaiGuideBlock;
  romanticSections?: ChennaiLocationSection[];
};
