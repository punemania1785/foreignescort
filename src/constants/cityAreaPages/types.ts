import type { LucideIcon } from "lucide-react";
import type { RichTextPart } from "@/lib/richText";
import type { ChennaiGuideBlock, ChennaiHotelsBlock, ChennaiFaqBlock } from "@/constants/chennaiLocationPages/types";

export type CityAreaSidebarRows = {
  type: "rows";
  title: string;
  icon: LucideIcon;
  rows: { label: string; value: string }[];
};

export type CityAreaSidebarList = {
  type: "list";
  title: string;
  icon: LucideIcon;
  items: string[];
};

export type CityAreaSidebarBlock = CityAreaSidebarRows | CityAreaSidebarList;

export type CityAreaSectionVariant = "dark" | "beige" | "pink";

export type CityAreaStorySubsection = {
  title: string;
  body: string;
};

export type CityAreaImage = {
  src: string;
  alt: string;
};

export type CityAreaStorySection = {
  eyebrow: string;
  title: string;
  body: string;
  bodyRich?: RichTextPart[];
  subsections?: CityAreaStorySubsection[];
  bullets?: CityAreaStorySubsection[];
  image?: string;
  imageAlt?: string;
  variant: CityAreaSectionVariant;
  /** Extra copy under the image (sidebar-band lead section) to balance sidebar height */
  leftAside?: {
    heading: string;
    body: string;
    ctaLabel?: string;
    highlights?: { label: string; value: string }[];
  };
  /** Text-only band: centered eyebrow, title, and body (no side image). */
  centerContent?: boolean;
};

export type CityAreaPageConfig = {
  slug: string;
  city: string;
  areaName: string;
  areaShortName: string;
  parentHubSlug: string;
  parentHubLabel: string;
  /** When set, used for hub breadcrumb and “return to hub” links (e.g. Chennai `/#locations`). */
  parentHubHref?: string;
  /** Hide the default “Return to the {city} hub…” line under the intro (e.g. when introRich already links home). */
  hideIntroHubFooter?: boolean;
  /** Optional root class for location-specific art direction */
  pageClass?: string;
  heroImage: string;
  heroImageAlt?: string;
  /** Profile grid images; defaults to global roster when omitted */
  rosterImages?: CityAreaImage[];
  /** When true, profile grid renders immediately after the intro band (before zig-zag guide). */
  profilesAfterIntro?: boolean;
  profilesSection?: {
    title?: string;
    subtitle?: string;
    intro?: string;
    /** Portfolio cards without flag / nationality line under the name. */
    hideNationality?: boolean;
    models?: {
      name: string;
      price: string;
      tags: string[];
      image: string;
      imageAlt?: string;
    }[];
  };
  heroEyebrow: string;
  heroTitle: string;
  heroIntro: string;
  introTitle: string;
  /** Center intro eyebrow, title, and body in the beige band (e.g. HSR Layout). */
  introCentered?: boolean;
  introBody: string[];
  /** When set, replaces introBody + auto internal-link builder */
  introRich?: RichTextPart[][];
  sections: CityAreaStorySection[];
  /** Velachery / Mahabalipuram-style hotel band (Chennai location UI). */
  hotels?: ChennaiHotelsBlock;
  /** Black list-card guide (sightseeing layout). */
  placesGuide?: ChennaiGuideBlock;
  /** Neighbouring localities list (same UI, `location-nearby` anchor). */
  nearbyGuide?: ChennaiGuideBlock;
  /** Black list-card dining guide (`#location-dining`). */
  diningGuide?: ChennaiGuideBlock;
  /** Eight-topic HSR-style local guide list (`#location-local-guide`). */
  localGuideTopics?: ChennaiGuideBlock;
  /** Story section title after which hotels / guide blocks render (when set). */
  guideBlocksAfterTitle?: string;
  faq?: ChennaiFaqBlock;
  sidebar: CityAreaSidebarBlock[];
  finalCta: { title: string; body: string };
  seo: { title: string; description: string; keywords: string; robots?: string };
};
