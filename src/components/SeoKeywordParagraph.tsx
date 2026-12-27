import { RichTextParts } from "@/lib/richText";
import { partsWithEmphasisKeyword, SEO_KEYWORD_EMPHASIS_CLASS } from "@/lib/seoKeywordEmphasis";

type SeoKeywordParagraphProps = {
  text: string;
  keyword: string;
  className?: string;
  as?: "p" | "span" | "div";
};

export function SeoKeywordParagraph({ text, keyword, className, as: Tag = "p" }: SeoKeywordParagraphProps) {
  return (
    <Tag className={className}>
      <RichTextParts parts={partsWithEmphasisKeyword(text, keyword)} emphasisClassName={SEO_KEYWORD_EMPHASIS_CLASS} />
    </Tag>
  );
}