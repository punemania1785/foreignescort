export const SITE_ORIGIN = "https://foreignescort.com";

/** Absolute canonical URL for a site path (e.g. `/about`, `/t-nagar-russian-escorts`). */
export function canonicalHref(path: string): string {
  if (!path || path === "/") return `${SITE_ORIGIN}/`;
  const slug = path.replace(/^\/+/, "").replace(/\/+$/, "");
  return `${SITE_ORIGIN}/${slug}`;
}

export function canonicalLink(path: string) {
  return { rel: "canonical", href: canonicalHref(path) };
}
