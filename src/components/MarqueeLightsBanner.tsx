import { useMemo } from "react";
import { Phone } from "lucide-react";
import { FOOTER } from "@/constants/homepage";

type BulbPosition = {
  left: string;
  top: string;
  delay: number;
};

function buildBulbRing(perSide = 13): BulbPosition[] {
  const bulbs: BulbPosition[] = [];
  const inset = 5.5;

  for (let i = 0; i < perSide; i++) {
    const x = inset + ((100 - inset * 2) * (i + 0.5)) / perSide;
    bulbs.push({ left: `${x}%`, top: "0%", delay: i * 0.1 });
  }

  for (let i = 0; i < perSide; i++) {
    const y = inset + ((100 - inset * 2) * (i + 0.5)) / perSide;
    bulbs.push({ left: "100%", top: `${y}%`, delay: (perSide + i) * 0.1 });
  }

  for (let i = 0; i < perSide; i++) {
    const x = 100 - inset - ((100 - inset * 2) * (i + 0.5)) / perSide;
    bulbs.push({ left: `${x}%`, top: "100%", delay: (perSide * 2 + i) * 0.1 });
  }

  for (let i = 0; i < perSide; i++) {
    const y = 100 - inset - ((100 - inset * 2) * (i + 0.5)) / perSide;
    bulbs.push({ left: "0%", top: `${y}%`, delay: (perSide * 3 + i) * 0.1 });
  }

  return bulbs;
}

function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16 2C8.28 2 2 8.28 2 16c0 2.65.73 5.13 2 7.26L2 30l6.93-1.95A13.93 13.93 0 0016 30c7.72 0 14-6.28 14-14S23.72 2 16 2zm0 25.55c-2.31 0-4.48-.67-6.31-1.84l-.45-.29-4.13 1.16 1.18-4.02-.31-.47A11.45 11.45 0 014.55 16c0-6.31 5.14-11.45 11.45-11.45S27.45 9.69 27.45 16 22.31 27.55 16 27.55zm6.86-8.73c-.38-.19-2.23-1.1-2.58-1.23-.35-.13-.6-.19-.85.19-.25.38-.98 1.23-1.2 1.48-.22.25-.44.28-.82.09-.38-.19-1.61-.59-3.07-1.89-1.14-1.02-1.9-2.28-2.12-2.66-.22-.38-.02-.58.17-.77.17-.17.38-.44.57-.66.19-.22.25-.38.38-.63.13-.25.06-.47-.03-.66-.09-.19-.85-2.05-1.17-2.81-.31-.74-.63-.64-.86-.65l-.73-.01c-.25 0-.66.09-1.01.47-.35.38-1.32 1.29-1.32 3.15 0 1.86 1.35 3.66 1.54 3.91.19.25 2.66 4.06 6.44 5.7 3.78 1.64 3.78 1.09 4.47 1.03.69-.06 2.23-.91 2.55-1.79.32-.88.32-1.64.22-1.79-.1-.16-.35-.25-.73-.44z" />
    </svg>
  );
}

export type MarqueeLightsBannerProps = {
  brandLabel?: string;
  locationLabel?: string;
  title: string;
  subtitle?: string;
  phoneLabel?: string;
  phoneHref?: string;
  whatsappLabel?: string;
  whatsappHref?: string;
  className?: string;
  /** When false, renders only the banner card without outer section padding. */
  withSection?: boolean;
};

const focus =
  "cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c9a96e]";

export function MarqueeLightsBanner({
  brandLabel = "Foreign Escorts",
  locationLabel = "Chennai · Bangalore · Pune",
  title,
  subtitle,
  phoneLabel = `Call ${FOOTER.contact.phone}`,
  phoneHref = FOOTER.contact.phoneLink,
  whatsappLabel = "WhatsApp",
  whatsappHref = FOOTER.contact.whatsappLink,
  className = "",
  withSection = true,
}: MarqueeLightsBannerProps) {
  const bulbs = useMemo(() => buildBulbRing(13), []);

  const banner = (
    <div className={`marquee-lights-banner mx-auto max-w-4xl ${className}`}>
      <div className="marquee-lights-banner__ring" aria-hidden="true">
        {bulbs.map((bulb, index) => (
          <span
            key={index}
            className="marquee-lights-banner__bulb"
            style={{
              left: bulb.left,
              top: bulb.top,
              animationDelay: `${bulb.delay}s`,
            }}
          />
        ))}
      </div>

      <div className="marquee-lights-banner__panel">
        <p className="marquee-lights-banner__eyebrow">
          <span>{brandLabel}</span>
          <span aria-hidden="true">•</span>
          <span>{locationLabel}</span>
        </p>

        <h2 className="marquee-lights-banner__title">{title}</h2>

        {subtitle ? <p className="marquee-lights-banner__subtitle">{subtitle}</p> : null}

        <div className="marquee-lights-banner__actions">
          <a
            href={phoneHref}
            className={`marquee-lights-banner__call ${focus}`}
          >
            <Phone size={16} strokeWidth={2.25} aria-hidden="true" />
            {phoneLabel}
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`marquee-lights-banner__whatsapp ${focus}`}
          >
            <WhatsAppIcon />
            {whatsappLabel}
          </a>
        </div>
      </div>
    </div>
  );

  if (!withSection) {
    return banner;
  }

  return (
    <section className="border-t border-white/10 bg-black py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10">{banner}</div>
    </section>
  );
}
