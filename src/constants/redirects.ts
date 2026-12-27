/** WordPress & legacy path prefixes → homepage (301). */
export const HOME_REDIRECT_PATH_PREFIXES = ["/wp-admin", "/wp-content"] as const;

/** Old WordPress / marketing URLs → live pages (301 from app router). */
export const LEGACY_PAGE_REDIRECTS: Record<string, string> = {
  "russian-escorts-in-goa": "/",
  "russian-escorts-in-north-goa": "/",
  faq: "/",
  feed: "/",
  "russian-escorts-categories": "/blog",
  "russian-escorts-availability": "/",
  "patterns-of-software-non-compliance-and-legal-ramifications": "/",
  "vavada-kazino-zerkalo-dlia-stabil-nogo-dostupa-k-igram": "/",
  "bangalore-whitefield": "/whitefield-russian-escorts",
  "whitefield-escorts": "/whitefield-russian-escorts",
  "bangalore-koramangala": "/koramangala-russian-escorts",
  "bangalore-mg-road": "/mg-road-russian-escorts",
  "bangalore-indiranagar": "/indira-nagar-russian-escorts",
  "bangalore-jayanagar": "/jayanagar-russian-escorts",
  "bangalore-marathahalli": "/marathahalli-russian-escorts",
  "bangalore-hsr-layout": "/russian-escorts-hsr-layout",
};

/** Short Chennai slugs → sitemap canonical `-russian-escorts` URLs. */
const SHORT_LOCATION_CANONICAL: Record<string, string> = {
  omr: "omr-russian-escorts",
  "t-nagar": "t-nagar-russian-escorts",
  "anna-nagar": "anna-nagar-russian-escorts",
};

export function resolveCanonicalLocationSlug(slug: string): string {
  const lower = slug.toLowerCase();
  return SHORT_LOCATION_CANONICAL[lower] ?? lower;
}

/** 301 target for legacy / toxic URLs (GSC 404 cleanup). Returns `/` or another internal path. */
export function resolveHomeRedirect(pathname: string): string | null {
  const trimmed = pathname.trim();
  if (!trimmed || trimmed === "/") return null;

  const withoutTrailing = trimmed.replace(/\/+$/, "") || "/";
  const lowerPath = withoutTrailing.toLowerCase();

  for (const prefix of HOME_REDIRECT_PATH_PREFIXES) {
    if (lowerPath === prefix || lowerPath.startsWith(`${prefix}/`)) {
      return "/";
    }
  }

  const slug = lowerPath.startsWith("/") ? lowerPath.slice(1) : lowerPath;
  if (!slug) return null;

  if (slug.includes("goa")) return "/";

  return LEGACY_PAGE_REDIRECTS[slug] ?? null;
}

export const HOTEL_SLUG_REDIRECTS: Record<string, string> = {
  "escorts-near-the-park-hotel": "the-park-hotel-nearby-escorts",
  "near-the-park-hotel": "the-park-hotel-nearby-escorts",
  "the-park-nearby-escorts": "the-park-hotel-nearby-escorts",
  "near-ramada-egmore": "ramada-egmore-nearby-escorts",
  "near-taj-coromandel": "taj-coromandel-nearby-escorts",
  "taj-club-house-escort-service": "taj-club-house-nearby-escorts",
  "near-leela-place": "the-leela-palace-nearby-escorts",
  "near-leela-palace": "the-leela-palace-nearby-escorts",
  "near-the-leela-palace": "the-leela-palace-nearby-escorts",
  "leela-palace-nearby-escorts": "the-leela-palace-nearby-escorts",
  "the-leela-palace-chennai-nearby-escorts": "the-leela-palace-nearby-escorts",
  "crown-plaza-chennai-escort-service": "crown-plaza-nearby-escorts",
  "crown-plaza-chennai-nearby-escorts": "crown-plaza-nearby-escorts",
  "hotel-savera-chennai-escort-service": "hotel-savera-nearby-escorts",
  "savera-hotel-nearby-escorts": "hotel-savera-nearby-escorts",
  "near-hyatt-regency": "hyatt-regency-nearby-escorts",
  "hyatt-regency-chennai-nearby-escorts": "hyatt-regency-nearby-escorts",
  "hablis-chennai-escort-service": "hablis-nearby-escorts",
  "hablis-chennai-nearby-escorts": "hablis-nearby-escorts",
  "hablis-hotel-nearby-escorts": "hablis-nearby-escorts",
  "marriott-courtyard-chennai-escort-service": "marriott-courtyard-nearby-escorts",
  "marriott-courtyard-chennai-nearby-escorts": "marriott-courtyard-nearby-escorts",
  "ibis-city-centre-chennai-escort-service": "ibis-city-centre-nearby-escorts",
  "ibis-city-centre-chennai-nearby-escorts": "ibis-city-centre-nearby-escorts",
  "near-holiday-inn-express": "holiday-inn-express-nearby-escorts",
  "near-hotel-inn-express": "holiday-inn-express-nearby-escorts",
  "holiday-inn-express-chennai-nearby-escorts": "holiday-inn-express-nearby-escorts",
};
