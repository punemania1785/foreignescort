import type { RichTextPart } from "@/lib/richText";
import { highlightKeywordsInParagraph } from "@/lib/keywordHighlight";

/** Light pink keyword emphasis (no link) — homepage & editorial sections. */
export const SEO_KEYWORD_EMPHASIS_CLASS = "text-pink-300";

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Wrap `text` around an emphasized keyword (appends a short clause if the phrase is missing). */
export function partsWithEmphasisKeyword(text: string, keyword: string): RichTextPart[] {
  const trimmed = text.trim();
  const hasPhrase = new RegExp(escapeRegExp(keyword), "i").test(trimmed);
  const fullText = hasPhrase
    ? trimmed
    : `${trimmed} Discreet enquiries often start with ${keyword}.`;

  const parts = highlightKeywordsInParagraph(fullText, [{ phrase: keyword, primary: false }]);

  return parts.map((part) => {
    if (part.href) return { text: part.text };
    if (part.highlight || part.emphasis) {
      return { text: part.text, emphasis: true as const };
    }
    return { text: part.text };
  });
}

export function appendEmphasisClause(before: string, keyword: string, after = ""): RichTextPart[] {
  return [
    { text: before },
    { text: keyword, emphasis: true },
    { text: after },
  ];
}