import { HOTEL_BY_SLUG } from "@/constants/hotels";
import { getCityAreaPageBySlug } from "@/constants/cityAreaPages/registry";
import {
  BANGALORE_CITY_PAGE_META,
  CHENNAI_AREA_PAGE_META,
  HOTEL_PAGE_META,
  PUNE_CITY_PAGE_META,
} from "@/constants/pageMeta";

const LOCATION_NAMES: Record<string, string> = {
  "t-nagar-russian-escorts": "T Nagar",
  "anna-nagar-russian-escorts": "Anna Nagar",
  "omr-russian-escorts": "OMR",
  "sholinganallur-russian-escorts": "Sholinganallur",
  "guduvanchery-russian-escorts": "Guduvanchery",
  "adyar-russian-escorts": "Adyar",
  "nungambakkam-russian-escorts": "Nungambakkam",
  "ecr-russian-escorts": "ECR",
  "mahabalipuram-russian-escorts": "Mahabalipuram",
  "velachery-russian-escorts": "Velachery",
  "porur-russian-escorts": "Porur",
  "mylapore-russian-escorts": "Mylapore",
  "besant-nagar-russian-escorts": "Besant Nagar",
  "guindy-russian-escorts": "Guindy",
  "alwarpet-russian-escorts": "Alwarpet",
};

function locationNameFromSlug(slug: string) {
  return LOCATION_NAMES[slug] ?? slug.replace(/-russian-escorts$/, "").replace(/-/g, " ");
}

export function getPageSeo(slug: string) {
  if (slug.toLowerCase().includes("goa")) {
    return {
      title: "Foreign Escorts | VIP Outcall Concierge",
      description: "Discreet foreign escort companion booking in Chennai, Bangalore and Pune.",
      keywords: "Chennai escorts, Bangalore escorts, Pune escorts",
    };
  }
  if (slug === "russian-escorts-in-bangalore") {
    return {
      title: BANGALORE_CITY_PAGE_META.title,
      description: BANGALORE_CITY_PAGE_META.description,
      keywords: BANGALORE_CITY_PAGE_META.keywords ?? "",
    };
  }
  if (slug === "russian-escorts-in-pune") {
    return {
      title: PUNE_CITY_PAGE_META.title,
      description: PUNE_CITY_PAGE_META.description,
      keywords: PUNE_CITY_PAGE_META.keywords ?? "",
    };
  }
  const cityArea = getCityAreaPageBySlug(slug);
  if (cityArea) {
    return {
      ...cityArea.seo,
      robots: cityArea.seo.robots ?? "index, follow",
    };
  }
  const hotelMeta = HOTEL_PAGE_META[slug];
  const hotel = HOTEL_BY_SLUG[slug];
  if (hotel && hotelMeta) {
    return {
      title: hotelMeta.title,
      description: hotelMeta.description,
      keywords: hotelMeta.keywords ?? `${hotel.name} escort service, escorts near ${hotel.name}, ${hotel.area} escorts`,
    };
  }
  if (hotel) {
    return {
      title: `${hotel.name} Escort Service | Discreet Hotel Companions in Chennai`,
      description: `Arrange discreet companion bookings near ${hotel.name} in ${hotel.area}. Explore verified international profiles, flexible packages and private concierge support in Chennai.`,
      keywords: `${hotel.name} escort service, escorts near ${hotel.name}, Chennai hotel companion, ${hotel.area} escorts`,
    };
  }

  const chennaiArea = CHENNAI_AREA_PAGE_META[slug];
  if (chennaiArea) {
    return {
      title: chennaiArea.title,
      description: chennaiArea.description,
      keywords: chennaiArea.keywords ?? "",
    };
  }

  const location = locationNameFromSlug(slug);
  return {
    title: `Foreign Escorts in ${location} | Discreet Chennai Outcall`,
    description: `Discover verified foreign escorts in ${location}, Chennai with discreet outcall, flexible packages and private concierge booking support for hotels, residences and events.`,
    keywords: `${location} escorts, foreign escorts in ${location}, ${location} outcall, Chennai escorts`,
  };
}
