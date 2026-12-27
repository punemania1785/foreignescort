import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, ShieldCheck, Hotel, ArrowUpRight, Sparkles, Navigation } from "lucide-react";
import { WhatsAppLink } from "@/components/WhatsAppLink";
export type CityLocationItem = {
  name: string;
  code: string;
  slug: string;
  zone: string;
  zoneName: string;
  eta: string;
  tag: string;
  hotels: string[];
  isPageActive: boolean;
};

export type CityLocationZone = {
  id: string;
  label: string;
};

type CityLocationsSectionProps = {
  sectionId?: string;
  city: string;
  title: string;
  locations: CityLocationItem[];
  zones: readonly CityLocationZone[];
  defaultSlug: string;
  linkAreaPages?: boolean;
};

export function CityLocationsSection({
  sectionId = "locations",
  city,
  title,
  locations,
  zones,
  defaultSlug,
  linkAreaPages = true,
}: CityLocationsSectionProps) {
  const [selectedZone, setSelectedZone] = useState<string>("all");
  const [activeSlug, setActiveSlug] = useState(defaultSlug);

  const filteredLocations =
    selectedZone === "all" ? locations : locations.filter((loc) => loc.zone === selectedZone);

  const activeLocation =
    filteredLocations.find((loc) => loc.slug === activeSlug) || filteredLocations[0] || locations[0];

  const whatsappMessage = `Hi Foreign Escorts, I would like to book a verified companion in ${activeLocation.name}, ${city}.`;

  return (
    <section id={sectionId} className="relative overflow-hidden border-y border-white/10 bg-black py-16 md:py-20 text-white">
      <div
        className="pointer-events-none absolute -top-32 left-1/3 h-[400px] w-[400px] rounded-full bg-[#d8c58b]/[0.025] blur-[120px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d8c58b]/20 bg-[#d8c58b]/[0.05] px-3.5 py-1 mb-3">
              <Navigation size={12} className="text-[#d8c58b]" />
              <span className="font-mono text-[0.65rem] uppercase tracking-[0.25em] text-[#d8c58b]">
                Interactive Outcall Console
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl text-white font-medium tracking-tight">{title}</h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 bg-white/[0.03] border border-white/10 p-1 rounded-full backdrop-blur-md">
            {zones.map((z) => {
              const isActive = selectedZone === z.id;
              return (
                <button
                  key={z.id}
                  onClick={() => setSelectedZone(z.id)}
                  type="button"
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-300 ${
                    isActive ? "text-black font-semibold" : "text-white/60 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId={`activeZoneTab-${sectionId}`}
                      className="absolute inset-0 rounded-full bg-[#d8c58b]"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{z.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3">
              {filteredLocations.map((loc) => {
                const isSelected = loc.slug === activeLocation.slug;
                const cardClass = `group relative flex items-center justify-between p-3.5 rounded-md border text-left transition-all duration-300 ${
                  isSelected
                    ? "border-[#d8c58b] bg-[#d8c58b]/10 shadow-[0_0_25px_rgba(216,197,139,0.15)]"
                    : "border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.04]"
                }`;

                const cardInner = (
                  <>
                    <div className="min-w-0 pr-2">
                      <div className="flex items-center gap-1.5 mb-1">
                        <span
                          className={`font-mono text-[0.6rem] font-bold ${
                            isSelected ? "text-[#d8c58b]" : "text-white/40 group-hover:text-white/70"
                          }`}
                        >
                          {loc.code}
                        </span>
                        <span className="text-[0.6rem] text-white/30 truncate">· {loc.zoneName.split(" ")[0]}</span>
                        {loc.isPageActive && (
                          <span className="text-[0.55rem] uppercase tracking-wider text-emerald-400/90">Guide</span>
                        )}
                      </div>
                      <h4
                        className={`font-display text-base font-medium truncate ${
                          isSelected ? "text-white" : "text-white/85 group-hover:text-white"
                        }`}
                      >
                        {loc.name}
                      </h4>
                    </div>

                    <div className="flex flex-col items-end shrink-0 gap-1">
                      {loc.isPageActive ? (
                        <ArrowUpRight
                          size={14}
                          className={`transition-colors ${
                            isSelected ? "text-[#d8c58b]" : "text-white/35 group-hover:text-[#d8c58b]"
                          }`}
                        />
                      ) : (
                        <span className="relative flex h-1.5 w-1.5">
                          <span
                            className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                              isSelected ? "bg-[#d8c58b]" : "bg-emerald-400"
                            }`}
                          />
                          <span
                            className={`relative inline-flex rounded-full h-1.5 w-1.5 ${
                              isSelected ? "bg-[#d8c58b]" : "bg-emerald-500"
                            }`}
                          />
                        </span>
                      )}
                      <span className="font-mono text-[0.6rem] text-white/50">{loc.eta.split(" ")[0]}</span>
                    </div>
                  </>
                );

                if (loc.isPageActive && linkAreaPages) {
                  return (
                    <a
                      key={loc.slug}
                      href={`/${loc.slug}`}
                      className={`${cardClass} hover:border-[#d8c58b]/50 hover:bg-[#d8c58b]/[0.08]`}
                      aria-label={`Open ${loc.name} area guide`}
                    >
                      {cardInner}
                    </a>
                  );
                }

                return (
                  <button
                    key={loc.slug}
                    type="button"
                    onClick={() => setActiveSlug(loc.slug)}
                    className={cardClass}
                  >
                    {cardInner}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-white/50">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck size={13} className="text-[#d8c58b]" /> 100% Confidential
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock size={13} className="text-[#d8c58b]" /> Fast Outcall (20-45m)
                </span>
              </div>
              <span className="font-mono text-[0.65rem] text-[#d8c58b]">{filteredLocations.length} Locations Active</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeLocation.slug}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="relative flex flex-col justify-between h-full rounded-lg border border-[#d8c58b]/40 bg-gradient-to-b from-white/[0.06] via-white/[0.02] to-black/80 p-6 sm:p-7 backdrop-blur-xl shadow-2xl overflow-hidden"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-3 -bottom-4 font-display text-8xl font-light text-white/[0.04] select-none leading-none"
                >
                  {activeLocation.code}
                </span>

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full border border-[#d8c58b]/30 bg-[#d8c58b]/10 font-mono text-[0.65rem] text-[#d8c58b] uppercase tracking-wider">
                        {activeLocation.zoneName}
                      </span>
                      {activeLocation.isPageActive && (
                        <span className="flex items-center gap-1 text-[0.65rem] font-mono text-emerald-400">
                          <Sparkles size={11} /> Guide Ready
                        </span>
                      )}
                    </div>

                    <span className="flex items-center gap-1.5 font-mono text-xs text-white/80">
                      <Clock size={12} className="text-[#d8c58b]" />
                      ETA {activeLocation.eta}
                    </span>
                  </div>

                  <h3 className="font-display text-3xl sm:text-4xl text-white font-medium tracking-tight mb-2">
                    {activeLocation.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-white/60 leading-relaxed mb-6">{activeLocation.tag}</p>

                  <div className="mb-6">
                    <span className="block font-mono text-[0.65rem] uppercase tracking-wider text-white/40 mb-2.5 flex items-center gap-1.5">
                      <Hotel size={12} className="text-[#d8c58b]" /> Nearby Hotels & Hubs
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {activeLocation.hotels.map((h) => (
                        <span
                          key={h}
                          className="rounded border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-white/80"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center gap-3 mt-auto">
                  {activeLocation.isPageActive && linkAreaPages && (
                    <a
                      href={`/${activeLocation.slug}`}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-3 border border-white/30 text-white text-xs font-semibold uppercase tracking-[0.2em] rounded hover:border-white hover:bg-white/10 transition-all text-center"
                    >
                      View Guide
                      <ArrowUpRight size={13} />
                    </a>
                  )}

                  <WhatsAppLink
                    message={whatsappMessage}
                    className={`flex-1 inline-flex items-center justify-center gap-1.5 py-3 text-black text-xs font-bold uppercase tracking-[0.2em] rounded bg-[#d8c58b] hover:bg-white transition-all shadow-[0_0_20px_rgba(216,197,139,0.25)] text-center ${
                      !activeLocation.isPageActive ? "w-full" : ""
                    }`}
                  >
                    WhatsApp Outcall
                  </WhatsAppLink>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
