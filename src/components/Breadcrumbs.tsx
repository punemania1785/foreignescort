import { useLocation } from "@tanstack/react-router";
import { Home, ChevronRight } from "lucide-react";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

type BreadcrumbsProps = {
  items: BreadcrumbItem[];
  className?: string;
  showHomeIcon?: boolean;
};

export function Breadcrumbs({ items, className = "", showHomeIcon = true }: BreadcrumbsProps) {
  const { pathname } = useLocation();

  if (!items || items.length === 0) return null;

  const baseUrl = "https://foreignescort.com";

  const jsonLdData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => {
      const position = index + 1;

      let itemUrl: string;
      if (item.href) {
        if (item.href.startsWith("http://") || item.href.startsWith("https://")) {
          itemUrl = item.href;
        } else {
          itemUrl = `${baseUrl}${item.href.startsWith("/") ? "" : "/"}${item.href}`;
        }
      } else {
        itemUrl = `${baseUrl}${pathname}`;
      }

      return {
        "@type": "ListItem",
        position,
        name: item.label,
        item: itemUrl,
      };
    }),
  };

  return (
    <nav aria-label="Breadcrumbs" className={`relative z-20 select-none ${className}`}>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
      />

      <ol className="inline-flex flex-wrap items-center gap-1.5 sm:gap-2 rounded-full border border-white/15 bg-gradient-to-r from-black/70 via-[#141217]/75 to-black/70 px-3.5 sm:px-4 py-1.5 text-[0.72rem] sm:text-xs font-sans text-white/70 backdrop-blur-md shadow-[0_6px_25px_rgba(0,0,0,0.55)] transition-all duration-300 hover:border-[#d8c58b]/40 hover:shadow-[0_8px_30px_rgba(216,197,139,0.12)]">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          const isFirst = index === 0;

          return (
            <li key={`${item.label}-${index}`} className="inline-flex items-center gap-1.5 sm:gap-2">
              {isFirst && showHomeIcon && (
                <a
                  href="/"
                  className="text-[#d8c58b] hover:text-[#ffe7a4] transition-colors p-0.5 rounded-sm hover:scale-105 transform duration-150"
                  aria-label="Home"
                >
                  <Home size={12} className="shrink-0" />
                </a>
              )}

              {item.href && !isLast ? (
                <a
                  href={item.href}
                  className="transition-colors hover:text-[#d8c58b] text-white/70 tracking-wide font-normal"
                >
                  <span>{item.label}</span>
                </a>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={
                    isLast
                      ? "font-medium text-[#d8c58b] tracking-wide truncate max-w-[190px] sm:max-w-[280px] md:max-w-none"
                      : "text-white/80"
                  }
                >
                  {item.label}
                </span>
              )}

              {!isLast && (
                <ChevronRight size={10} className="text-white/30 shrink-0" aria-hidden="true" />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
