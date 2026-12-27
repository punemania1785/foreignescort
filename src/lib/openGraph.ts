import { SITE_ORIGIN, canonicalHref, canonicalLink } from "@/lib/canonical";
import { getCityAreaPageBySlug } from "@/constants/cityAreaPages/registry";
import { getChennaiLocationPage } from "@/constants/chennaiLocationPages/registry";
import { HOTEL_BY_SLUG } from "@/constants/hotels";
export const OG_SITE_NAME = "Foreign Escorts";
export const OG_LOCALE = "en_IN";
export const DEFAULT_OG_IMAGE_PATH = "/laptop-hero.webp";
export const DEFAULT_OG_IMAGE_WIDTH = "1056";
export const DEFAULT_OG_IMAGE_HEIGHT = "992";

export const DEFAULT_OG_IMAGE = absoluteOgImage(DEFAULT_OG_IMAGE_PATH);

export type OpenGraphPageInput = {
  title: string;
  description: string;
  path: string;
  /** Defaults to `title`. */
  ogTitle?: string;
  type?: "website" | "article";
  image?: string;
  imageAlt?: string;
  keywords?: string;
  robots?: string;
  publishedTime?: string;
  articleSection?: string;
};

export function absoluteOgImage(image?: string): string {
  if (!image) return `${SITE_ORIGIN}${DEFAULT_OG_IMAGE_PATH}`;
  if (image.startsWith("http://") || image.startsWith("https://")) return image;
  const path = image.startsWith("/") ? image : `/${image}`;
  return `${SITE_ORIGIN}${path}`;
}

/** Per-slug share image: city-area hero, hotel hero, or site default. */
export function getPageOgImage(slug: string): string {
  const cityArea = getCityAreaPageBySlug(slug);
  if (cityArea?.heroImage) return absoluteOgImage(cityArea.heroImage);
  const hotel = HOTEL_BY_SLUG[slug];
  if (hotel?.image) return absoluteOgImage(hotel.image);
  const chennai = getChennaiLocationPage(slug);
  if (chennai?.heroImage) return absoluteOgImage(chennai.heroImage);
  return DEFAULT_OG_IMAGE;
}

type HeadMeta =
  | { title: string }
  | { name: string; content: string }
  | { property: string; content: string };

type HeadResult = {
  meta: HeadMeta[];
  links: ReturnType<typeof canonicalLink>[];
};

export function buildPageHead(input: OpenGraphPageInput): HeadResult {
  const url = canonicalHref(input.path);
  const ogTitle = (input.ogTitle ?? input.title).trim();
  const description = input.description.trim();
  const type = input.type ?? "website";
  const image = absoluteOgImage(input.image);
  const imageAlt = (input.imageAlt ?? ogTitle).trim();

  const meta: HeadResult["meta"] = [
    { title: input.title.trim() },
    { name: "description", content: description },
    ...(input.keywords ? [{ name: "keywords", content: input.keywords }] : []),
    ...(input.robots ? [{ name: "robots", content: input.robots }] : []),
    { property: "og:site_name", content: OG_SITE_NAME },
    { property: "og:locale", content: OG_LOCALE },
    { property: "og:title", content: ogTitle },
    { property: "og:description", content: description },
    { property: "og:type", content: type },
    { property: "og:url", content: url },
    { property: "og:image", content: image },
    { property: "og:image:secure_url", content: image },
    { property: "og:image:alt", content: imageAlt },
    ...(image.endsWith(DEFAULT_OG_IMAGE_PATH)
      ? [
          { property: "og:image:width", content: DEFAULT_OG_IMAGE_WIDTH },
          { property: "og:image:height", content: DEFAULT_OG_IMAGE_HEIGHT },
        ]
      : []),
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: ogTitle },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
    { name: "twitter:image:alt", content: imageAlt },
  ];

  if (type === "article") {
    if (input.publishedTime) {
      meta.push({ property: "article:published_time", content: input.publishedTime });
    }
    if (input.articleSection) {
      meta.push({ property: "article:section", content: input.articleSection });
    }
    meta.push({ property: "article:publisher", content: OG_SITE_NAME });
  }

  return {
    meta,
    links: [canonicalLink(input.path)],
  };
}
