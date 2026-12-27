import type { CityAreaPageConfig } from "./types";
import { KORAMANGALA_AREA_PAGE } from "./koramangala";
import { INDIRANAGAR_AREA_PAGE } from "./indiraNagar";
import { JAYANAGAR_AREA_PAGE } from "./jayanagar";
import { MARATHAHALLI_AREA_PAGE } from "./marathahalli";
import { MG_ROAD_AREA_PAGE } from "./mgRoad";
import { WHITEFIELD_AREA_PAGE } from "./whitefield";
import { HSR_LAYOUT_AREA_PAGE } from "./hsrLayout";

const CITY_AREA_PAGES: Record<string, CityAreaPageConfig> = {
  [WHITEFIELD_AREA_PAGE.slug]: WHITEFIELD_AREA_PAGE,
  [HSR_LAYOUT_AREA_PAGE.slug]: HSR_LAYOUT_AREA_PAGE,
  [KORAMANGALA_AREA_PAGE.slug]: KORAMANGALA_AREA_PAGE,
  [MG_ROAD_AREA_PAGE.slug]: MG_ROAD_AREA_PAGE,
  [INDIRANAGAR_AREA_PAGE.slug]: INDIRANAGAR_AREA_PAGE,
  [JAYANAGAR_AREA_PAGE.slug]: JAYANAGAR_AREA_PAGE,
  [MARATHAHALLI_AREA_PAGE.slug]: MARATHAHALLI_AREA_PAGE,
};

export const CITY_AREA_PAGE_SLUGS = Object.keys(CITY_AREA_PAGES);

export function getCityAreaPageBySlug(slug: string): CityAreaPageConfig | undefined {
  return CITY_AREA_PAGES[slug.toLowerCase()];
}

export function isCityAreaPageSlug(slug: string): boolean {
  return Boolean(getCityAreaPageBySlug(slug));
}
