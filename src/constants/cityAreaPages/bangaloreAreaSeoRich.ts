import type { RichTextPart } from "@/lib/richText";

export const BANGALORE_AREA_HOMEPAGE = "/";
export const BANGALORE_AREA_HUB = "/russian-escorts-in-bangalore";

/** Intro: one highlight ({area} escorts) + homepage link on “Russian escorts”. */
export function buildAreaIntroRich(
  areaShortName: string,
  leadParagraph: string,
  closingBrowseLine?: string,
): RichTextPart[][] {
  const browse =
    closingBrowseLine ??
    `Browse this guide for Russian escorts ${areaShortName}, female escorts, and discreet Bangalore outcall — without the noise of a public listing.`;

  return [
    [
      { text: leadParagraph },
      { text: `${areaShortName} escorts`, emphasis: true },
      { text: " are here for it. " },
      { text: "Russian escorts", href: BANGALORE_AREA_HOMEPAGE },
      {
        text: ` who match ${areaShortName}'s pace — discreet outcall, clear timing, and verified profiles when you are ready to book.`,
      },
    ],
    [{ text: browse }],
  ];
}

export function buildSamePageSectionRich(areaInLink: string, slug: string): RichTextPart[] {
  return [
    { text: "Verified " },
    { text: `Russian escorts in ${areaInLink}`, href: `/${slug}` },
    {
      text: " on this page are matched to your hotel, residence, and timing across the neighbourhood.",
    },
  ];
}

export function buildServicesHighlightRich(areaShortName: string): RichTextPart[] {
  return [
    {
      text:
        "Each service is designed for genuine connection — while respecting your privacy, your schedule, and your preferences. Stay on this guide for ",
    },
    { text: "female escorts", emphasis: true },
    { text: " and " },
    { text: `Russian escorts ${areaShortName}`, emphasis: true },
    { text: " matched to your evening — dinner, hotel outcall, or overnight." },
  ];
}

export function buildCoverageHubRich(areaShortName: string): RichTextPart[] {
  return [
    {
      text: `Every location is covered by the same desk, the same standard, and the same promise — verified companions and discreet arrival across ${areaShortName}. Travelling wider in the city? Browse `,
    },
    { text: "Russian escorts in Bangalore", href: BANGALORE_AREA_HUB },
    { text: " on our city hub, or stay here for " },
    { text: "female escorts", emphasis: true },
    { text: " and " },
    { text: "Russian escorts", emphasis: true },
    { text: " matched to your block the same evening." },
  ];
}

/** Closing section: highlights only, no internal links. */
export function buildBookNowHighlightRich(areaShortName: string): RichTextPart[] {
  return [
    { text: "Ready tonight? Message the desk with your location and preferred vibe — " },
    { text: `${areaShortName} escorts`, emphasis: true },
    { text: " and " },
    { text: `Russian escorts ${areaShortName}`, emphasis: true },
    { text: " availability is confirmed privately on WhatsApp." },
  ];
}
