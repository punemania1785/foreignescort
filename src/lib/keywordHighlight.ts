import type { RichTextPart } from "@/lib/richText";

export type KeywordHighlightRule = {
  phrase: string;
  primary?: boolean;
};

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Split paragraph into plain + emphasized spans (longest phrases matched first, case-insensitive). */
export function highlightKeywordsInParagraph(text: string, rules: KeywordHighlightRule[]): RichTextPart[] {
  if (!text || rules.length === 0) return [{ text }];

  const sorted = [...rules].sort((a, b) => b.phrase.length - a.phrase.length);
  const pattern = sorted.map((rule) => escapeRegExp(rule.phrase)).join("|");
  const regex = new RegExp(`(${pattern})`, "gi");
  const primaryLower = new Set(sorted.filter((r) => r.primary).map((r) => r.phrase.toLowerCase()));

  const parts: RichTextPart[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    const start = match.index;
    const matched = match[0];
    if (start > lastIndex) {
      parts.push({ text: text.slice(lastIndex, start) });
    }
    const isPrimary = primaryLower.has(matched.toLowerCase());
    parts.push(isPrimary ? { text: matched, highlight: true } : { text: matched, emphasis: true });
    lastIndex = start + matched.length;
  }

  if (lastIndex < text.length) {
    parts.push({ text: text.slice(lastIndex) });
  }

  return parts.length ? parts : [{ text }];
}

export function highlightKeywordsInParagraphs(paragraphs: string[], rules: KeywordHighlightRule[]): RichTextPart[][] {
  return paragraphs.map((paragraph) => highlightKeywordsInParagraph(paragraph, rules));
}

/** Turn a highlighted phrase into a same-page link (scroll to `#home`). */
export function applySamePageLinkInParagraph(parts: RichTextPart[], phrase: string, slug: string): RichTextPart[] {
  const href = `/${slug.replace(/^\/+/, "")}`;
  const target = phrase.toLowerCase();
  return parts.map((part) => {
    if (part.href) return part;
    if (part.text.toLowerCase() === target) {
      return { text: part.text, href };
    }
    return part;
  });
}

export function applySamePageLinkInRichBody(
  paragraphs: RichTextPart[][],
  phrase: string,
  slug: string,
  paragraphIndex = 0,
): RichTextPart[][] {
  return paragraphs.map((parts, index) =>
    index === paragraphIndex ? applySamePageLinkInParagraph(parts, phrase, slug) : parts,
  );
}

export function applyHomeLinkInParagraph(parts: RichTextPart[], phrase: string, href = "/"): RichTextPart[] {
  const target = phrase.toLowerCase();
  return parts.map((part) => {
    if (part.href) return part;
    if (part.text.toLowerCase() === target) {
      return { text: part.text, href };
    }
    return part;
  });
}

export function applyHomeLinkInRichBody(paragraphs: RichTextPart[][], phrase: string, href = "/"): RichTextPart[][] {
  return paragraphs.map((parts) => applyHomeLinkInParagraph(parts, phrase, href));
}

export const GUDUVANCHERY_KEYWORD_RULES: KeywordHighlightRule[] = [
  { phrase: "Russian escorts in Guduvanchery, Chennai", primary: true },
  { phrase: "Russian escorts in Guduvanchery", primary: true },
  { phrase: "Russian Escorts in Guduvanchery", primary: true },
  { phrase: "Russian companions in Guduvanchery", primary: false },
  { phrase: "Russian escorts near GST Road", primary: false },
  { phrase: "Russian escort profiles in Chennai", primary: false },
  { phrase: "Russian escort profiles in Guduvanchery", primary: false },
  { phrase: "Russian escort profiles near GST Road", primary: false },
  { phrase: "premium companionship in Guduvanchery", primary: false },
  { phrase: "premium companionship listings in Chennai", primary: false },
  { phrase: "romantic companionship in Chennai", primary: false },
  { phrase: "romantic companionship in Guduvanchery", primary: false },
  { phrase: "luxury hotels near Guduvanchery", primary: false },
  { phrase: "luxury hotels near Guduvanchery, Chennai", primary: false },
  { phrase: "Russian companions in Chennai", primary: false },
];

export const SHOLINGANALLUR_KEYWORD_RULES: KeywordHighlightRule[] = [
  { phrase: "Russian escorts in Sholinganallur, Chennai", primary: true },
  { phrase: "Russian Escorts in Sholinganallur", primary: true },
  { phrase: "Russian escorts in Sholinganallur", primary: true },
  { phrase: "Russian escort services in Chennai", primary: false },
  { phrase: "Russian escort services in Sholinganallur", primary: false },
  { phrase: "Russian companions in Sholinganallur", primary: false },
  { phrase: "Chennai escort listings", primary: false },
  { phrase: "Russian escort profiles near OMR", primary: false },
  { phrase: "Russian escort profiles in Sholinganallur", primary: false },
  { phrase: "Russian escort listings in Sholinganallur", primary: false },
  { phrase: "premium companionship in Chennai", primary: false },
  { phrase: "premium escort listings in Chennai", primary: false },
  { phrase: "romantic companionship in Sholinganallur", primary: false },
  { phrase: "romantic companionship in Chennai", primary: false },
  { phrase: "Russian escorts near OMR", primary: false },
  { phrase: "Russian escorts near OMR, Chennai", primary: false },
  { phrase: "Russian escorts in Chennai", primary: false },
  { phrase: "Russian escort in Chennai", primary: false },
  { phrase: "Russian companions in Chennai", primary: false },
  { phrase: "sensual companionship in Sholinganallur", primary: false },
];

export type ChennaiSeoHighlightConfig = {
  rules: KeywordHighlightRule[];
  samePagePhrase: string;
  /** Hero paragraph index for same-page link (default 0). */
  samePageParagraphIndex?: number;
  homeLinkPhrases: string[];
};

export const ECR_KEYWORD_RULES: KeywordHighlightRule[] = [
  { phrase: "Russian escorts in ECR, Chennai", primary: true },
  { phrase: "Russian Escorts in ECR, Chennai", primary: true },
  { phrase: "Russian escort profiles in Chennai", primary: false },
  { phrase: "Russian companions in ECR", primary: false },
  { phrase: "premium companionship in ECR", primary: false },
  { phrase: "romantic companionship in Chennai", primary: false },
  { phrase: "luxury hotels near ECR", primary: false },
  { phrase: "Russian escorts in ECR", primary: false },
  { phrase: "Russian escort profiles", primary: false },
  { phrase: "Russian escorts", primary: false },
  { phrase: "How to Find Russian Escorts in ECR, Chennai", primary: false },
  { phrase: "Russian escort services in ECR", primary: false },
  { phrase: "Russian Escort Services in ECR, Chennai", primary: false },
  { phrase: "Romantic Escort Experiences in ECR, Chennai", primary: false },
  { phrase: "Russian Companions for Memorable Moments in ECR", primary: false },
  { phrase: "Hotels and Resorts Near ECR, Chennai", primary: false },
  { phrase: "Russian escorts in Chennai", primary: false },
  { phrase: "Russian escort in Chennai", primary: false },
  { phrase: "Russian companions in Chennai", primary: false },
];

export const VELACHERY_KEYWORD_RULES: KeywordHighlightRule[] = [
  { phrase: "Russian escorts in Velachery, Chennai", primary: true },
  { phrase: "Russian Escorts in Velachery, Chennai", primary: true },
  { phrase: "Russian escort profiles in Chennai", primary: false },
  { phrase: "Russian companions in Velachery", primary: false },
  { phrase: "premium companionship in Velachery", primary: false },
  { phrase: "romantic companionship in Chennai", primary: false },
  { phrase: "luxury hotels near Velachery", primary: false },
  { phrase: "Russian escorts in Velachery", primary: false },
  { phrase: "Russian escorts", primary: false },
  { phrase: "Romantic Escort Experiences in Velachery", primary: false },
  { phrase: "escorts in Velachery", primary: false },
  { phrase: "local escorts", primary: false },
  { phrase: "hotels near Velachery", primary: false },
  { phrase: "Hotels and Luxury Stays Near Velachery, Chennai", primary: false },
  { phrase: "Russian Companions for Special Occasions", primary: false },
  { phrase: "Phoenix Marketcity", primary: false },
  { phrase: "Russian escorts in Chennai", primary: false },
  { phrase: "Russian escort in Chennai", primary: false },
  { phrase: "Russian companions in Chennai", primary: false },
];

export const MAHABALIPURAM_KEYWORD_RULES: KeywordHighlightRule[] = [
  { phrase: "Russian escorts in Mahabalipuram", primary: true },
  { phrase: "Russian Escorts in Mahabalipuram", primary: true },
  { phrase: "Russian escort listings in Mahabalipuram", primary: false },
  { phrase: "Russian companion profiles in Mahabalipuram", primary: false },
  { phrase: "romantic companionship in Mahabalipuram", primary: false },
  { phrase: "romantic escort experiences in Mahabalipuram", primary: false },
  { phrase: "premium companionship in Mahabalipuram", primary: false },
  { phrase: "luxury hotels in Mahabalipuram", primary: false },
  { phrase: "luxury accommodation in Mahabalipuram", primary: false },
  { phrase: "premium beach resorts in Mahabalipuram", primary: false },
  { phrase: "upscale hotels near Mahabalipuram", primary: false },
  { phrase: "dinner companionship in Mahabalipuram", primary: false },
  { phrase: "romantic places in Mahabalipuram", primary: false },
  { phrase: "Russian escorts near Chennai", primary: false },
  { phrase: "sensual companionship near Chennai", primary: false },
  { phrase: "exclusive beach resorts near Chennai", primary: false },
  { phrase: "Russian escorts in Chennai", primary: false },
  { phrase: "Russian escort in Chennai", primary: false },
  { phrase: "Russian companions in Chennai", primary: false },
  { phrase: "Luxury Hotels and Exclusive Beach Resorts in Mahabalipuram", primary: false },
  { phrase: "East Coast Road", primary: false },
  { phrase: "Mamallapuram", primary: false },
];

const CHENNAI_SEO_HIGHLIGHT_BY_SLUG: Record<string, ChennaiSeoHighlightConfig> = {
  "guduvanchery-russian-escorts": {
    rules: GUDUVANCHERY_KEYWORD_RULES,
    samePagePhrase: "Russian escorts in Guduvanchery, Chennai",
    homeLinkPhrases: ["Russian companions in Chennai"],
  },
  "sholinganallur-russian-escorts": {
    rules: SHOLINGANALLUR_KEYWORD_RULES,
    samePagePhrase: "Russian escorts in Sholinganallur, Chennai",
    homeLinkPhrases: ["Russian escorts in Chennai", "Russian escort in Chennai", "Russian companions in Chennai"],
  },
  "ecr-russian-escorts": {
    rules: ECR_KEYWORD_RULES,
    samePagePhrase: "Russian escorts in ECR, Chennai",
    samePageParagraphIndex: 0,
    homeLinkPhrases: ["Russian escorts in Chennai", "Russian escort in Chennai", "Russian companions in Chennai"],
  },
  "velachery-russian-escorts": {
    rules: VELACHERY_KEYWORD_RULES,
    samePagePhrase: "Russian escorts in Velachery, Chennai",
    samePageParagraphIndex: 1,
    homeLinkPhrases: ["Russian escorts in Chennai", "Russian escort in Chennai", "Russian companions in Chennai"],
  },
  "mahabalipuram-russian-escorts": {
    rules: MAHABALIPURAM_KEYWORD_RULES,
    samePagePhrase: "Russian escorts in Mahabalipuram",
    samePageParagraphIndex: 0,
    homeLinkPhrases: [
      "Russian escorts near Chennai",
      "Russian escorts in Chennai",
      "Russian escort in Chennai",
      "Russian companions in Chennai",
      "sensual companionship near Chennai",
      "exclusive beach resorts near Chennai",
    ],
  },
};

function buildStandardChennaiSeoConfig(shortName: string, slug: string): ChennaiSeoHighlightConfig {
  const primary = `Russian escorts in ${shortName}, Chennai`;
  return {
    rules: [
      { phrase: primary, primary: true },
      { phrase: `Russian escorts in ${shortName}`, primary: true },
      { phrase: `Russian Escorts in ${shortName}`, primary: true },
      { phrase: `Russian companions in ${shortName}`, primary: false },
      { phrase: `Russian escort profiles in ${shortName}`, primary: false },
      { phrase: `Russian escorts in Chennai`, primary: false },
      { phrase: `Russian escort in Chennai`, primary: false },
      { phrase: `Russian companions in Chennai`, primary: false },
      { phrase: `premium companionship in ${shortName}`, primary: false },
      { phrase: `romantic companionship in ${shortName}`, primary: false },
      { phrase: `luxury hotels near ${shortName}`, primary: false },
    ],
    samePagePhrase: primary,
    samePageParagraphIndex: 0,
    homeLinkPhrases: [
      "Russian escorts in Chennai",
      "Russian escort in Chennai",
      "Russian companions in Chennai",
    ],
  };
}

const STANDARD_CHENNAI_SEO_SHORT_NAMES: Record<string, string> = {
  "t-nagar-russian-escorts": "T Nagar",
  "anna-nagar-russian-escorts": "Anna Nagar",
  "omr-russian-escorts": "OMR",
  "adyar-russian-escorts": "Adyar",
  "mylapore-russian-escorts": "Mylapore",
  "besant-nagar-russian-escorts": "Besant Nagar",
  "alwarpet-russian-escorts": "Alwarpet",
  "guindy-russian-escorts": "Guindy",
  "porur-russian-escorts": "Porur",
};

export function getChennaiSeoHighlightConfig(slug: string): ChennaiSeoHighlightConfig | null {
  if (CHENNAI_SEO_HIGHLIGHT_BY_SLUG[slug]) return CHENNAI_SEO_HIGHLIGHT_BY_SLUG[slug];
  const shortName = STANDARD_CHENNAI_SEO_SHORT_NAMES[slug];
  if (shortName) return buildStandardChennaiSeoConfig(shortName, slug);
  return null;
}

export function buildSeoRichParagraphs(
  paragraphs: string[],
  config: ChennaiSeoHighlightConfig,
  slug: string,
  options?: { samePageParagraphIndex?: number },
): RichTextPart[][] {
  let rich = highlightKeywordsInParagraphs(paragraphs, config.rules);
  const samePageIndex = options?.samePageParagraphIndex ?? 0;
  if (samePageIndex >= 0) {
    rich = applySamePageLinkInRichBody(rich, config.samePagePhrase, slug, samePageIndex);
  }
  for (const phrase of config.homeLinkPhrases) {
    rich = applyHomeLinkInRichBody(rich, phrase);
  }
  return rich;
}
