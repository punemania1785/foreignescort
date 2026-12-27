import {
  ECR_PAGE_IMAGES,
  GUDUVANCHERY_PAGE_IMAGES,
  NUNGAMBAKKAM_PAGE_IMAGES,
  SHOLINGANALLUR_PAGE_IMAGES,
  T_NAGAR_PAGE_IMAGES,
  VELACHERY_PAGE_IMAGES,
} from "@/constants/profileImages";
import { CHENNAI_LOCATION_ITEMS } from "@/constants/chennaiLocationItems";
import { buildChennaiAreaPage } from "./buildChennaiAreaPage";
import type { ChennaiLocationPageContent } from "./types";

function hotelsForSlug(slug: string): string[] {
  return CHENNAI_LOCATION_ITEMS.find((item) => item.slug === slug)?.hotels ?? ["Chennai city hotels"];
}

const TNAGAR = buildChennaiAreaPage({
  slug: "t-nagar-russian-escorts",
  name: "T Nagar",
  shortName: "T Nagar",
  areaType: "Luxury hotels · Pondy Bazaar · Central Chennai retail",
  images: T_NAGAR_PAGE_IMAGES,
  localityHint:
    "known for Pondy Bazaar shopping, luxury hotels, and central Chennai connectivity.",
  nearbyCompare: "Nungambakkam, Mylapore, and Alwarpet",
  hotelNames: hotelsForSlug("t-nagar-russian-escorts"),
  hotelAreaLabels: ["Pondy Bazaar", "Usman Road", "North Usman Road", "South Boag Road"],
});

const ANNA_NAGAR = buildChennaiAreaPage({
  slug: "anna-nagar-russian-escorts",
  name: "Anna Nagar",
  shortName: "Anna Nagar",
  areaType: "Upscale residences · West Chennai · Dining corridor",
  images: NUNGAMBAKKAM_PAGE_IMAGES,
  localityHint:
    "an elite residential zone with upscale dining, lounges, and discreet private residences.",
  nearbyCompare: "Kilpauk, Aminjikarai, and Porur",
  hotelNames: hotelsForSlug("anna-nagar-russian-escorts"),
  hotelAreaLabels: ["Anna Nagar East", "Anna Nagar West", "Shanthi Colony", "2nd Avenue"],
});

const OMR = buildChennaiAreaPage({
  slug: "omr-russian-escorts",
  name: "OMR (Old Mahabalipuram Road)",
  shortName: "OMR",
  areaType: "IT parks · Corporate suites · OMR business hotels",
  images: SHOLINGANALLUR_PAGE_IMAGES,
  localityHint:
    "Chennai's IT corridor with tech parks, executive hotels, and serviced apartments from Perungudi to Siruseri.",
  nearbyCompare: "Sholinganallur, Velachery, and Guindy",
  hotelNames: hotelsForSlug("omr-russian-escorts"),
  hotelAreaLabels: ["Perungudi", "Thoraipakkam", "Karapakkam", "Siruseri"],
});

const ADYAR = buildChennaiAreaPage({
  slug: "adyar-russian-escorts",
  name: "Adyar",
  shortName: "Adyar",
  areaType: "Coastal neighbourhood · Leela Palace · Bay-side hotels",
  images: ECR_PAGE_IMAGES,
  localityHint:
    "a discreet coastal neighbourhood with private bungalows, tree-lined avenues, and premium bay-side hotels.",
  nearbyCompare: "Besant Nagar, Guindy, and Alwarpet",
  hotelNames: hotelsForSlug("adyar-russian-escorts"),
  hotelAreaLabels: ["Adyar Bridge", "LB Road", "Gandhi Nagar", "Kasturba Nagar"],
});

const MYLAPORE = buildChennaiAreaPage({
  slug: "mylapore-russian-escorts",
  name: "Mylapore",
  shortName: "Mylapore",
  areaType: "Heritage central Chennai · Temple district · Boutique stays",
  images: NUNGAMBAKKAM_PAGE_IMAGES,
  localityHint:
    "a heritage neighbourhood prized for privacy, classic Chennai culture, and quiet residential lanes.",
  nearbyCompare: "Alwarpet, T Nagar, and Nungambakkam",
  hotelNames: hotelsForSlug("mylapore-russian-escorts"),
  hotelAreaLabels: ["Kapaleeshwarar Temple area", "Luz Corner", "Mandaveli link", "Royapettah edge"],
});

const BESANT_NAGAR = buildChennaiAreaPage({
  slug: "besant-nagar-russian-escorts",
  name: "Besant Nagar",
  shortName: "Besant Nagar",
  areaType: "Elliot's Beach · Coastal cafés · Beach promenade",
  images: ECR_PAGE_IMAGES,
  localityHint:
    "famous for Elliot's Beach, sunset cafés, and a relaxed coastal promenade atmosphere.",
  nearbyCompare: "Adyar, Thiruvanmiyur, and ECR",
  hotelNames: hotelsForSlug("besant-nagar-russian-escorts"),
  hotelAreaLabels: ["Elliot's Beach", "5th Avenue", "Kalakshetra Road", "ECR approach"],
});

const ALWARPET = buildChennaiAreaPage({
  slug: "alwarpet-russian-escorts",
  name: "Alwarpet",
  shortName: "Alwarpet",
  areaType: "Ultra-affluent enclave · Quiet lanes · High-end cafés",
  images: NUNGAMBAKKAM_PAGE_IMAGES,
  localityHint:
    "an ultra-affluent enclave with high-end cafés, quiet lanes, and low-key luxury stays.",
  nearbyCompare: "Teynampet, Mylapore, and Nungambakkam",
  hotelNames: hotelsForSlug("alwarpet-russian-escorts"),
  hotelAreaLabels: ["Cathedral Road", "TTK Road", "Boat Club Road", "Gopalapuram edge"],
});

const GUINDY = buildChennaiAreaPage({
  slug: "guindy-russian-escorts",
  name: "Guindy",
  shortName: "Guindy",
  areaType: "Airport vicinity · Trade centre · Luxury star hotels",
  images: VELACHERY_PAGE_IMAGES,
  localityHint:
    "close to the airport, trade-fair venues, IIT, and corporate hotels favoured by business travellers.",
  nearbyCompare: "Velachery, Taramani, and Adyar",
  hotelNames: hotelsForSlug("guindy-russian-escorts"),
  hotelAreaLabels: ["Guindy National Park", "Race Course", "Ekkaduthangal", "Mount Road"],
});

const PORUR = buildChennaiAreaPage({
  slug: "porur-russian-escorts",
  name: "Porur",
  shortName: "Porur",
  areaType: "West Chennai tech corridor · Bypass hotels · Expanding commercial hub",
  images: GUDUVANCHERY_PAGE_IMAGES,
  localityHint:
    "a rapidly expanding commercial and tech corridor on Chennai's western bypass with growing hotel options.",
  nearbyCompare: "Anna Nagar, Valasaravakkam, and Guindy",
  hotelNames: hotelsForSlug("porur-russian-escorts"),
  hotelAreaLabels: ["Porur Lake road", "Mount-Poonamallee Road", "Mangadu link", "Ramapuram edge"],
});

export const STANDARD_CHENNAI_LOCATION_PAGES: ChennaiLocationPageContent[] = [
  TNAGAR,
  ANNA_NAGAR,
  OMR,
  ADYAR,
  MYLAPORE,
  BESANT_NAGAR,
  ALWARPET,
  GUINDY,
  PORUR,
];
