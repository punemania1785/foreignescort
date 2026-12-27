import { MarqueeLightsBanner } from "@/components/MarqueeLightsBanner";
import { ABOUT_MARQUEE } from "@/constants/aboutPage";
import { FOOTER } from "@/constants/homepage";

/** About-page CTA strip (golden bulb frame) — shared on homepage and /about */
export function BookTonightMarquee() {
  return (
    <MarqueeLightsBanner
      brandLabel="Foreign Escorts"
      locationLabel="Chennai · Bangalore · Pune"
      title={ABOUT_MARQUEE.title}
      subtitle={ABOUT_MARQUEE.subtitle}
      phoneLabel={`Call ${FOOTER.contact.phone}`}
    />
  );
}
