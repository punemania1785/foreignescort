import {
  EXTERNAL_LINK_REL,
  crawlerSafeHref,
  openExternalUrl,
  opensAlternateUrlOnClick,
} from "@/lib/externalLinks";

export type RichTextPart = {
  text: string;
  href?: string;
  /** Pink emphasis styling without a link (e.g. hero keywords). */
  emphasis?: boolean;
  /** Accent text color without a background box (e.g. hotel page keywords). */
  highlight?: boolean;
};

function normalizePath(href: string) {
  const [path] = href.split("#");
  return path.replace(/\/+$/, "") || "/";
}

/** Soft pink accents for SEO keyword spans on location pages (dark backgrounds). */
export const LOCATION_KEYWORD_EMPHASIS_CLASS = "text-pink-100";
export const LOCATION_KEYWORD_HIGHLIGHT_CLASS = "text-pink-50";
export const LOCATION_KEYWORD_LINK_CLASS =
  "text-pink-100 underline decoration-pink-200/30 underline-offset-4 transition-colors hover:text-pink-50 hover:decoration-pink-100/45";
/** SEO links / emphasis on beige section backgrounds */
export const LOCATION_KEYWORD_LINK_CLASS_ON_BEIGE =
  "text-pink-300 underline decoration-pink-300/35 underline-offset-4 transition-colors hover:text-pink-200 hover:decoration-pink-200/50";
export const LOCATION_KEYWORD_EMPHASIS_CLASS_ON_BEIGE = "text-pink-300";
export const LOCATION_KEYWORD_HIGHLIGHT_CLASS_ON_BEIGE = "text-pink-200";

export function RichTextParts({
  parts,
  className,
  emphasisClassName = LOCATION_KEYWORD_EMPHASIS_CLASS,
  highlightClassName = LOCATION_KEYWORD_HIGHLIGHT_CLASS,
  /** When set, links to `/${samePageSlug}` scroll to page top instead of reloading or jumping to a hash. */
  samePageSlug,
}: {
  parts: RichTextPart[];
  className?: string;
  emphasisClassName?: string;
  highlightClassName?: string;
  samePageSlug?: string;
}) {
  const samePagePath = samePageSlug ? `/${samePageSlug.replace(/^\/+/, "")}` : undefined;

  return (
    <>
      {parts.map((part, index) =>
        part.href ? (
          <a
            key={`${part.text}-${index}`}
            href={part.href.startsWith("http") ? crawlerSafeHref(part.href) : part.href}
            className={className ?? "underline decoration-current/40 underline-offset-4 transition-colors hover:decoration-current"}
            {...(part.href.startsWith("http") ? { target: "_blank", rel: EXTERNAL_LINK_REL } : {})}
            onClick={(event) => {
              if (part.href.startsWith("http") && opensAlternateUrlOnClick(part.href)) {
                openExternalUrl(part.href, event);
                return;
              }
              if (!samePagePath || !part.href) return;
              const targetPath = normalizePath(part.href);
              if (targetPath !== samePagePath) return;
              event.preventDefault();
              const top = document.getElementById("home");
              if (top) {
                top.scrollIntoView({ behavior: "smooth", block: "start" });
              } else {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
          >
            {part.text}
          </a>
        ) : part.emphasis ? (
          <span key={`${part.text}-${index}`} className={emphasisClassName}>
            {part.text}
          </span>
        ) : part.highlight ? (
          <span key={`${part.text}-${index}`} className={highlightClassName}>
            {part.text}
          </span>
        ) : (
          <span key={`${part.text}-${index}`}>{part.text}</span>
        ),
      )}
    </>
  );
}
