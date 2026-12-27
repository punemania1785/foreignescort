import type { RichTextPart } from "@/lib/richText";

export type AreaInternalLinkContext = {
  slug: string;
  areaName: string;
  crossHubSlug: string;
  crossHubLabel: string;
};

export function areaInternalLinksClosingParagraph(ctx: AreaInternalLinkContext): RichTextPart[] {
  return [
    { text: "Our " },
    { text: `Russian escort service in ${ctx.areaName}`, href: "/" },
    { text: " stays discreet and responsive. For metro-wide options, browse " },
    { text: ctx.crossHubLabel, href: `/${ctx.crossHubSlug}` },
    { text: "." },
  ];
}

function linkSamePageInParagraph(
  paragraph: string,
  areaName: string,
  anchor: string,
  href: string,
): RichTextPart[] {
  const lower = paragraph.toLowerCase();
  const areaLower = areaName.toLowerCase();
  if (lower.includes(areaLower)) {
    const idx = lower.indexOf(areaLower);
    return [
      { text: paragraph.slice(0, idx) },
      { text: anchor, href },
      { text: paragraph.slice(idx + areaName.length) },
    ];
  }
  return [{ text: paragraph }, { text: " Explore " }, { text: anchor, href }, { text: "." }];
}

export function buildAreaIntroBody(paragraphs: string[], ctx: AreaInternalLinkContext): RichTextPart[][] {
  const sameAnchor = `Russian escorts in ${ctx.areaName}`;
  const sameHref = `/${ctx.slug}`;
  const first = linkSamePageInParagraph(paragraphs[0] ?? "", ctx.areaName, sameAnchor, sameHref);
  const closing = areaInternalLinksClosingParagraph(ctx);

  if (paragraphs.length <= 1) {
    return [first, closing];
  }

  const body: RichTextPart[][] = [first];
  paragraphs.slice(1).forEach((paragraph, index, slice) => {
    if (index === slice.length - 1) {
      body.push([{ text: `${paragraph} ` }, ...closing]);
    } else {
      body.push([{ text: paragraph }]);
    }
  });
  return body;
}

/** Hero copy: one link to the current location page and one to home (`/`). */
export function buildChennaiHeroInternalLinks(
  paragraphs: string[],
  ctx: { slug: string; areaName: string },
): RichTextPart[][] {
  if (paragraphs.length === 0) return [];

  const sameHref = `/${ctx.slug.replace(/^\/+/, "")}`;
  const samePhrase = `Russian escorts in ${ctx.areaName}, Chennai`;
  const homeLink: RichTextPart[] = [
    { text: " Explore " },
    { text: "Foreign Escort", href: "/" },
    { text: " for wider Chennai listings." },
  ];

  const linkedFirst = (() => {
    const paragraph = paragraphs[0];
    const idx = paragraph.indexOf(samePhrase);
    if (idx >= 0) {
      return [
        { text: paragraph.slice(0, idx) },
        { text: samePhrase, href: sameHref },
        { text: paragraph.slice(idx + samePhrase.length) },
      ] satisfies RichTextPart[];
    }
    return [{ text: paragraph }, { text: " " }, { text: samePhrase, href: sameHref }, { text: "." }] satisfies RichTextPart[];
  })();

  if (paragraphs.length === 1) {
    return [[...linkedFirst, ...homeLink]];
  }

  const middle = paragraphs.slice(1, -1).map((paragraph) => [{ text: paragraph }] satisfies RichTextPart[]);
  const last = paragraphs[paragraphs.length - 1];
  return [linkedFirst, ...middle, [{ text: `${last}` }, ...homeLink]];
}
