import { CityLocationsSection } from "@/components/sections/CityLocationsSection";
import { BANGALORE_LOCATION_ZONES, BANGALORE_LOCATIONS } from "@/constants/bangaloreLocations";

type BangaloreLocationsSectionProps = {
  defaultSlug?: string;
};

export function BangaloreLocationsSection({ defaultSlug = "koramangala-russian-escorts" }: BangaloreLocationsSectionProps) {
  const initialSlug = BANGALORE_LOCATIONS.some((loc) => loc.slug === defaultSlug)
    ? defaultSlug
    : "koramangala-russian-escorts";

  return (
    <CityLocationsSection
      sectionId="bangalore-locations"
      city="Bangalore"
      title="Top Bangalore Locations"
      locations={BANGALORE_LOCATIONS}
      zones={BANGALORE_LOCATION_ZONES}
      defaultSlug={initialSlug}
    />
  );
}
