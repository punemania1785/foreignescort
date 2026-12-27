import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";
import {
  EXTERNAL_LINK_REL,
  crawlerSafeHref,
  openExternalUrl,
  opensAlternateUrlOnClick,
} from "@/lib/externalLinks";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
};

export function ExternalHttpLink({ href, children, onClick, target, rel, ...rest }: Props) {
  const crawlHref = href.startsWith("http") ? crawlerSafeHref(href) : href;
  const isExternal = href.startsWith("http");

  return (
    <a
      href={crawlHref}
      target={target ?? (isExternal ? "_blank" : undefined)}
      rel={rel ?? (isExternal ? EXTERNAL_LINK_REL : undefined)}
      onClick={(event: MouseEvent<HTMLAnchorElement>) => {
        onClick?.(event);
        if (!event.defaultPrevented && opensAlternateUrlOnClick(href)) {
          openExternalUrl(href, event);
        }
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
