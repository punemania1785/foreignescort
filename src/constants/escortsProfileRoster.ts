import { ESCORTS_PROFILE_IMAGES } from "@/constants/escortsProfileImages";

export type EscortsProfileCard = {
  name: string;
  price: string;
  tags: string[];
  image: string;
  imageAlt?: string;
};

const ROSTER_META = [
  { name: "Viktoria", price: "₹22,000", tags: ["VIP", "Dinner Dates"] },
  { name: "Alina", price: "₹28,000", tags: ["Outcall", "Hotel Visits"] },
  { name: "Margot", price: "₹24,000", tags: ["Party", "Events"] },
  { name: "Sienna", price: "₹32,000", tags: ["VIP", "Corporate"] },
  { name: "Lena", price: "₹26,000", tags: ["Outcall", "Overnight"] },
  { name: "Noelle", price: "₹30,000", tags: ["Dinner Dates", "VIP"] },
  { name: "Diana", price: "₹35,000", tags: ["GFE", "Discreet"] },
  { name: "Katya", price: "₹21,000", tags: ["Verified", "Outcall"] },
  { name: "Olivia", price: "₹38,000", tags: ["VIP", "Overnight"] },
  { name: "Nadia", price: "₹27,000", tags: ["Bilingual", "Hotel"] },
  { name: "Elise", price: "₹42,000", tags: ["Events", "GFE"] },
  { name: "Sasha", price: "₹31,000", tags: ["Party", "Travel"] },
  { name: "Irina", price: "₹29,000", tags: ["Dinner", "Verified"] },
  { name: "Yasmin", price: "₹33,000", tags: ["Discreet", "Outcall"] },
] as const;

function cardAt(index: number): EscortsProfileCard {
  const meta = ROSTER_META[index];
  return {
    name: meta.name,
    price: meta.price,
    tags: [...meta.tags],
    image: ESCORTS_PROFILE_IMAGES[index] ?? ESCORTS_PROFILE_IMAGES[0],
  };
}

/** Eight-card grids on location / city-area pages. */
export const ESCORTS_PROFILE_ROSTER_8: EscortsProfileCard[] = Array.from({ length: 8 }, (_, i) => cardAt(i));

/** Homepage portfolio carousel (14 unique photos). */
export const ESCORTS_PROFILE_ROSTER_14: EscortsProfileCard[] = Array.from({ length: 14 }, (_, i) => cardAt(i));

export function escortsProfileImageAlt(name: string, areaLabel?: string): string {
  return areaLabel
    ? `${name} — escort profile listed for ${areaLabel}`
    : `${name} — verified foreign escort profile`;
}

/** SEO alt text per area; images always match the global roster order. */
export function escortsRosterImagesForArea(areaLabel: string): { src: string; alt: string }[] {
  return ESCORTS_PROFILE_ROSTER_8.map((c) => ({
    src: c.image,
    alt: escortsProfileImageAlt(c.name, areaLabel),
  }));
}
