import type { ChennaiLocationPageContent } from "./types";
import { ECR_CHENNAI_PAGE } from "./ecr";
import { VELACHERY_CHENNAI_PAGE } from "./velachery";
import { NUNGAMBAKKAM_CHENNAI_PAGE } from "./nungambakkam";
import { SHOLINGANALLUR_CHENNAI_PAGE } from "./sholinganallur";
import { MAHABALIPURAM_CHENNAI_PAGE } from "./mahabalipuram";
import { GUDUVANCHERY_CHENNAI_PAGE } from "./guduvanchery";
import { STANDARD_CHENNAI_LOCATION_PAGES } from "./standardChennaiLocationPages";

const CHENNAI_LOCATION_PAGES: Record<string, ChennaiLocationPageContent> = {
  [ECR_CHENNAI_PAGE.slug]: ECR_CHENNAI_PAGE,
  [VELACHERY_CHENNAI_PAGE.slug]: VELACHERY_CHENNAI_PAGE,
  [NUNGAMBAKKAM_CHENNAI_PAGE.slug]: NUNGAMBAKKAM_CHENNAI_PAGE,
  [SHOLINGANALLUR_CHENNAI_PAGE.slug]: SHOLINGANALLUR_CHENNAI_PAGE,
  [MAHABALIPURAM_CHENNAI_PAGE.slug]: MAHABALIPURAM_CHENNAI_PAGE,
  [GUDUVANCHERY_CHENNAI_PAGE.slug]: GUDUVANCHERY_CHENNAI_PAGE,
  ...Object.fromEntries(STANDARD_CHENNAI_LOCATION_PAGES.map((page) => [page.slug, page])),
};

/** Editorial Chennai location pages — sitemap pulls from here automatically. */
export const CHENNAI_LOCATION_PAGE_SLUGS = Object.keys(CHENNAI_LOCATION_PAGES);

export function getChennaiLocationPage(slug: string): ChennaiLocationPageContent | undefined {
  return CHENNAI_LOCATION_PAGES[slug.toLowerCase()];
}

export function isChennaiEditorialLocationSlug(slug: string): boolean {
  return Boolean(getChennaiLocationPage(slug));
}
