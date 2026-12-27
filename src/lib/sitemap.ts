import { BLOG_POSTS } from "@/constants/blog";
import { CITY_AREA_PAGE_SLUGS } from "@/constants/cityAreaPages/registry";
import { CHENNAI_LOCATION_PAGE_SLUGS } from "@/constants/chennaiLocationPages/registry";
import { CHENNAI_LOCATION_SLUGS } from "@/constants/chennaiLocationSlugs";
import { HOTEL_BY_SLUG } from "@/constants/hotels";
import { SITE_ORIGIN } from "@/lib/canonical";

export type SitemapEntry = {
  path: string;
  changefreq: "daily" | "weekly" | "monthly";
  priority: number;
  lastmod: string;
};

const SITE_LASTMOD = "2026-12-27";

function entry(
  path: string,
  changefreq: SitemapEntry["changefreq"],
  priority: number,
  lastmod = SITE_LASTMOD,
): SitemapEntry {
  return { path, changefreq, priority, lastmod };
}

/** All indexable paths for sitemap.xml — city-area + Chennai editorial pages pull from registries. */
export function getSitemapEntries(): SitemapEntry[] {
  const urls: SitemapEntry[] = [
    entry("/", "daily", 1),
    entry("/russian-escorts-in-bangalore", "weekly", 0.9),
    entry("/russian-escorts-in-pune", "weekly", 0.9),
    entry("/blog", "weekly", 0.8),
    entry("/about", "monthly", 0.7),
    entry("/why-choose-us", "monthly", 0.7),
    entry("/contact", "monthly", 0.6),
    entry("/privacy", "monthly", 0.3),
    entry("/terms", "monthly", 0.3),
  ];

  for (const slug of CITY_AREA_PAGE_SLUGS) {
    urls.push(entry(`/${slug}`, "weekly", 0.85));
  }

  const chennaiLocationSlugs = [
    ...new Set([...CHENNAI_LOCATION_SLUGS, ...CHENNAI_LOCATION_PAGE_SLUGS]),
  ];
  for (const slug of chennaiLocationSlugs) {
    urls.push(entry(`/${slug}`, "weekly", 0.8));
  }

  for (const slug of Object.keys(HOTEL_BY_SLUG)) {
    urls.push(entry(`/${slug}`, "monthly", 0.7));
  }

  for (const post of BLOG_POSTS) {
    urls.push(entry(`/blog/${post.slug}`, "monthly", 0.8, "2026-09-16"));
  }

  return urls;
}

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function renderSitemapXml(): string {
  const urls = getSitemapEntries();
  const body = urls
    .map((item) => {
      const loc = escapeXml(`${SITE_ORIGIN}${item.path === "/" ? "/" : item.path}`);
      return `  <url>
    <loc>${loc}</loc>
    <lastmod>${item.lastmod}</lastmod>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority.toFixed(1)}</priority>
  </url>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;
}

export function sitemapResponse(): Response {
  return new Response(renderSitemapXml(), {
    status: 200,
    headers: {
      "content-type": "application/xml; charset=utf-8",
      "cache-control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
