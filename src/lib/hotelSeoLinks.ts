import type { RichTextPart } from "@/lib/richText";

const HOME = "/";
const HOME_LINK_TEXT = "foreign escorts in Chennai";
const SAME_PAGE_LINK_TEXT = "Russian escorts";

const HIGHLIGHT_PHRASES = [
  "Russian escorts in Chennai",
  "Russian escorts in chennai",
  "female escorts in Chennai",
  "female escorts",
  "Russian escorts",
  "Chennai escorts",
  "escorts in Chennai",
  "companions in Chennai",
];

type HotelSectionLike = {
  body: string;
  bodyParts?: RichTextPart[];
};

type HotelLike = {
  slug: string;
  introParts?: RichTextPart[];
  sections: HotelSectionLike[];
};

function splitOnFirstRegex(body: string, re: RegExp, link: RichTextPart): RichTextPart[] | null {
  const match = re.exec(body);
  if (!match || match.index === undefined) return null;
  const before = body.slice(0, match.index);
  const after = body.slice(match.index + match[0].length);
  const parts: RichTextPart[] = [];
  if (before) parts.push({ text: before });
  parts.push(link);
  if (after) parts.push({ text: after });
  return parts;
}

function emphasizePhrases(body: string): RichTextPart[] {
  const sorted = [...HIGHLIGHT_PHRASES].sort((a, b) => b.length - a.length);
  const parts: RichTextPart[] = [];
  let cursor = 0;

  while (cursor < body.length) {
    let matched: { index: number; phrase: string } | null = null;
    for (const phrase of sorted) {
      const idx = body.toLowerCase().indexOf(phrase.toLowerCase(), cursor);
      if (idx === -1) continue;
      if (!matched || idx < matched.index) {
        matched = { index: idx, phrase: body.slice(idx, idx + phrase.length) };
      }
    }
    if (!matched) {
      parts.push({ text: body.slice(cursor) });
      break;
    }
    if (matched.index > cursor) {
      parts.push({ text: body.slice(cursor, matched.index) });
    }
    parts.push({ text: matched.phrase, emphasis: true });
    cursor = matched.index + matched.phrase.length;
  }

  return parts.length > 0 ? parts : [{ text: body }];
}

function primaryLinkParts(body: string, slug: string): RichTextPart[] {
  const href = `/${slug}`;
  const asLink = (text: string): RichTextPart => ({ text, href });

  const russian = splitOnFirstRegex(body, /\bRussian escorts\b/i, asLink(SAME_PAGE_LINK_TEXT));
  if (russian) return russian;

  const chennaiEscorts = splitOnFirstRegex(body, /\bChennai escorts\b/i, asLink(SAME_PAGE_LINK_TEXT));
  if (chennaiEscorts) return chennaiEscorts;

  const escortService = splitOnFirstRegex(
    body,
    /\bescort service in Chennai\b/i,
    asLink(SAME_PAGE_LINK_TEXT),
  );
  if (escortService) return escortService;

  const escortsInChennai = splitOnFirstRegex(
    body,
    /\bescorts in Chennai\b/i,
    asLink(SAME_PAGE_LINK_TEXT),
  );
  if (escortsInChennai) return escortsInChennai;

  return [
    { text: body.trimEnd() },
    { text: " Our " },
    asLink(SAME_PAGE_LINK_TEXT),
    { text: " desk covers this hotel corridor with the same discreet standard." },
  ];
}

function homeLinkParts(body: string): RichTextPart[] {
  const link: RichTextPart = { text: HOME_LINK_TEXT, href: HOME };
  const foreign = splitOnFirstRegex(body, /\bforeign escorts in Chennai\b/i, link);
  if (foreign) return foreign;

  const trimmed = body.trimEnd();
  const needsSpace = trimmed.length > 0 && !/[.!?]$/.test(trimmed);
  return [
    { text: trimmed + (needsSpace ? "." : "") + " For pan-India bookings, see " },
    link,
    { text: " on our homepage." },
  ];
}

function stripIntroLinks<T extends HotelLike>(hotel: T): T {
  if (!hotel.introParts?.some((part) => part.href)) {
    return hotel;
  }
  return {
    ...hotel,
    introParts: hotel.introParts.map((part) =>
      part.href ? { text: part.text, emphasis: true } : part,
    ),
  };
}

function applySectionSeo<T extends HotelSectionLike>(
  section: T,
  slug: string,
  index: number,
): T {
  if (index === 0) {
    return { ...section, bodyParts: primaryLinkParts(section.body, slug) };
  }
  if (index === 1) {
    return { ...section, bodyParts: emphasizePhrases(section.body) };
  }
  if (index === 2) {
    return { ...section, bodyParts: homeLinkParts(section.body) };
  }
  return { ...section, bodyParts: emphasizePhrases(section.body) };
}

export function withHotelSeoLinks<T extends HotelLike>(hotel: T): T {
  const stripped = stripIntroLinks(hotel);
  return {
    ...stripped,
    sections: stripped.sections.map((section, index) =>
      applySectionSeo(section, stripped.slug, index),
    ),
  } as T;
}

export function applyHotelSeoToCatalog<T extends HotelLike>(hotels: T[]): T[] {
  return hotels.map(withHotelSeoLinks);
}
