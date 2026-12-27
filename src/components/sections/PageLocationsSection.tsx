import { ArrowUpRight, MapPin } from "lucide-react";
import { ABOUT_LOCATIONS } from "@/constants/aboutPage";

const CHENNAI_AREAS = [
  { name: "T Nagar", href: "/t-nagar-russian-escorts" },
  { name: "OMR", href: "/omr-russian-escorts" },
  { name: "Anna Nagar", href: "/anna-nagar-russian-escorts" },
  { name: "Nungambakkam", href: "/nungambakkam-russian-escorts" },
  { name: "Adyar", href: "/adyar-russian-escorts" },
  { name: "ECR", href: "/ecr-russian-escorts" },
  { name: "Mylapore", href: "/mylapore-russian-escorts" },
  { name: "Besant Nagar", href: "/besant-nagar-russian-escorts" },
  { name: "Alwarpet", href: "/alwarpet-russian-escorts" },
  { name: "Guindy", href: "/guindy-russian-escorts" },
  { name: "Velachery", href: "/velachery-russian-escorts" },
  { name: "Porur", href: "/porur-russian-escorts" },
];

const focus =
  "cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c9a96e]";

export function PageLocationsSection() {
  return (
    <section className="border-t border-white/10 bg-[#0a0a0a]">
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.4em] text-white/45">{ABOUT_LOCATIONS.eyebrow}</p>
          <h2 className="mt-4 font-display text-4xl text-white md:text-5xl">{ABOUT_LOCATIONS.title}</h2>
          <p className="mt-4 text-sm leading-relaxed text-white/65 md:text-base">{ABOUT_LOCATIONS.intro}</p>
        </div>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {ABOUT_LOCATIONS.cities.map((city) => (
            <li key={city.name}>
              <a
                href={city.href}
                className={`flex h-full flex-col border border-[#c9a96e]/40 p-6 transition-colors hover:border-[#c9a96e] ${focus}`}
              >
                <span className="font-display text-3xl text-white">{city.name}</span>
                <span className="mt-1 text-xs uppercase tracking-[0.22em] text-[#c9a96e]">{city.note}</span>
                <p className="mt-4 text-sm leading-relaxed text-white/60">{city.areas}</p>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-white/60 md:text-base">{ABOUT_LOCATIONS.closing}</p>
        <p className="mt-10 text-xs uppercase tracking-[0.28em] text-white/45">Chennai neighbourhoods</p>
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {CHENNAI_AREAS.map((area) => (
            <li key={area.name}>
              <a
                href={area.href}
                className={`flex items-center justify-between gap-2 border border-white/10 px-4 py-3 text-sm text-white/80 transition-colors hover:border-[#c9a96e]/50 hover:text-white ${focus}`}
              >
                <span className="inline-flex items-center gap-2">
                  <MapPin size={14} className="shrink-0 text-[#c9a96e]" aria-hidden="true" />
                  {area.name}
                </span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
