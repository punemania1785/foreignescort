import { CityLocationsSection } from "@/components/sections/CityLocationsSection";
import { CHENNAI_LOCATION_ITEMS } from "@/constants/chennaiLocationItems";

const LOCATIONS = CHENNAI_LOCATION_ITEMS;

const ZONES = [
  { id: "all", label: "All Areas" },
  { id: "central", label: "Central" },
  { id: "it-corridor", label: "IT Corridor" },
  { id: "coastal", label: "Coastal" },
  { id: "west", label: "West" },
] as const;

type ChennaiLocationsSectionProps = {
  defaultSlug?: string;
  /** When false, location cards only switch the console (no area-page URLs) — used on the homepage. */
  linkAreaPages?: boolean;
};

export function ChennaiLocationsSection({
  defaultSlug = "t-nagar-russian-escorts",
  linkAreaPages = true,
}: ChennaiLocationsSectionProps) {
  const initialSlug = LOCATIONS.some((loc) => loc.slug === defaultSlug) ? defaultSlug : "t-nagar-russian-escorts";

  return (
    <CityLocationsSection
      sectionId="locations"
      city="Chennai"
      title="Top Chennai Locations"
      locations={LOCATIONS}
      zones={ZONES}
      defaultSlug={initialSlug}
      linkAreaPages={linkAreaPages}
    />
  );
}
