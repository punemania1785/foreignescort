import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, MapPin, Clock, ShieldCheck, Star } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { fadeUp } from "@/lib/section-motion";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { HOTELS } from "@/constants/hotels";

const HOTEL_CATEGORIES = [
  { id: "all", label: "All Keycards", count: 12 },
  { id: "nungambakkam", label: "Nungambakkam", count: 2 },
  { id: "guindy", label: "Guindy / Airport", count: 3 },
  { id: "adyar-teynampet", label: "Adyar & Teynampet", count: 3 },
  { id: "central", label: "Central & Mount Rd", count: 4 },
] as const;

type HotelCategoryId = (typeof HOTEL_CATEGORIES)[number]["id"];

function getHotelCategory(area: string): HotelCategoryId {
  const a = area.toLowerCase();
  if (a.includes("nungambakkam")) return "nungambakkam";
  if (a.includes("guindy")) return "guindy";
  if (a.includes("adyar") || a.includes("teynampet")) return "adyar-teynampet";
  return "central";
}

export function ChennaiHotelsSection() {
  const [activeCategory, setActiveCategory] = useState<HotelCategoryId>("all");

  const filteredHotels = activeCategory === "all"
    ? HOTELS
    : HOTELS.filter((h) => getHotelCategory(h.area) === activeCategory);

  return (
    <section id="hotels" className="relative overflow-hidden border-y border-white/10 bg-[#060407] py-20 md:py-28 text-white">
      {/* Background ambient lighting */}
      <div
        className="pointer-events-none absolute -top-40 right-1/4 h-[500px] w-[500px] rounded-full bg-[#d8c58b]/[0.03] blur-[150px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-40 left-1/4 h-[500px] w-[500px] rounded-full bg-pink-500/[0.03] blur-[150px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10 lg:px-12">
        {/* Section Heading */}
        <SectionHeading
          eyebrow="VIP Suite Keycard Directory"
          title="CHOSEN 5-STAR HOTELS FOR PRIVATE COMPANIONSHIP"
        />

        {/* Micro Features Bar */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mx-auto -mt-6 mb-10 flex flex-wrap items-center justify-center gap-3 text-xs md:gap-4"
        >
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 backdrop-blur-md">
            <Clock size={13} className="text-[#d8c58b]" />
            <span className="text-white/80">20-35 Min Suite Dispatch</span>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 backdrop-blur-md">
            <ShieldCheck size={13} className="text-[#d8c58b]" />
            <span className="text-white/80">100% Discreet In-Room Arrival</span>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 backdrop-blur-md">
            <Star size={13} className="text-[#d8c58b]" />
            <span className="text-white/80">5★ Hotel Outcall Coverage</span>
          </div>
        </motion.div>

        {/* Interactive Category Filter Pills */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mb-12 flex flex-wrap items-center justify-center gap-2"
        >
          {HOTEL_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                type="button"
                className={`relative rounded-full px-4 py-2 text-xs md:text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? "text-black font-semibold shadow-[0_0_20px_rgba(216,197,139,0.3)]"
                    : "text-white/70 hover:text-white hover:bg-white/5 border border-white/10"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeHotelKeycardTab"
                    className="absolute inset-0 rounded-full bg-[#d8c58b]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {cat.label}
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[0.65rem] ${
                      isActive ? "bg-black/20 text-black" : "bg-white/10 text-white/60"
                    }`}
                  >
                    {cat.count}
                  </span>
                </span>
              </button>
            );
          })}
        </motion.div>        {/* Small Compact Hotel Cards Grid */}
        <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-6 gap-3 sm:gap-4">
          <AnimatePresence>
            {filteredHotels.map((hotel, index) => {
              const displayIndex = (index + 1).toString().padStart(2, "0");

              return (
                <motion.div
                  layout
                  key={hotel.slug}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-md border border-white/15 bg-gradient-to-br from-[#121014] via-[#09070a] to-[#040305] p-3.5 sm:p-4 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-[#d8c58b]/70 hover:shadow-[0_12px_30px_-8px_rgba(216,197,139,0.2)]"
                >
                  <div className="flex flex-col justify-between h-full select-none">
                    {/* Top Subtle Foil Accent */}
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#d8c58b]/40 to-transparent group-hover:via-[#d8c58b] transition-all duration-500" />

                    {/* Card Top: Mini Chip / Suite Badge & Status */}
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        {/* Mini Gold Chip Indicator */}
                        <div className="flex items-center gap-1.5">
                          <div className="h-4 w-6 rounded-[2px] border border-[#d8c58b]/60 bg-gradient-to-br from-[#d8c58b]/30 to-[#d8c58b]/10 flex items-center justify-center">
                            <div className="w-3 h-2 border border-[#d8c58b]/50 rounded-[1px]" />
                          </div>
                          <span className="font-mono text-[0.6rem] text-white/40 group-hover:text-[#d8c58b]/70 transition-colors">
                            #{displayIndex}
                          </span>
                        </div>

                        {/* Live Status Dot */}
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
                        </span>
                      </div>

                      {/* Hotel Name */}
                      <h3 className="font-display text-base sm:text-lg font-medium text-white group-hover:text-[#d8c58b] transition-colors duration-200 line-clamp-1 mb-1">
                        {hotel.shortName}
                      </h3>

                      {/* Area */}
                      <p className="flex items-center gap-1 text-[0.65rem] text-white/50 truncate mb-4">
                        <MapPin size={10} className="shrink-0 text-[#d8c58b]" />
                        <span className="truncate">{hotel.area}</span>
                      </p>
                    </div>

                    {/* Card Bottom: Micro Action */}
                    <div className="pt-2.5 border-t border-white/10 flex items-center justify-between mt-auto">
                      <span className="font-mono text-[0.55rem] uppercase tracking-wider text-white/40">
                        5★ Hotel
                      </span>

                      <span className="flex items-center gap-0.5 text-[0.65rem] uppercase tracking-wider text-[#d8c58b] group-hover:text-white transition-colors font-medium">
                        Guide
                        <ArrowUpRight size={11} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Global Hotel Concierge Banner */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mt-14 rounded-xl border border-white/15 bg-gradient-to-r from-white/[0.04] via-white/[0.02] to-transparent p-6 sm:p-8 backdrop-blur-md flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div>
            <h4 className="font-display text-xl sm:text-2xl text-white mb-1">
              Staying at Another 5-Star Hotel in Chennai?
            </h4>
            <p className="text-xs sm:text-sm text-white/60 max-w-xl">
              We coordinate private in-room companion arrivals to all 4-star, 5-star, and luxury boutique hotels across Chennai with guaranteed anonymity.
            </p>
          </div>

          <WhatsAppLink
            message="Hi Foreign Escorts, I am staying at a hotel in Chennai and would like to arrange a private concierge outcall."
            className="inline-flex items-center justify-center px-8 py-3.5 border border-[#d8c58b]/70 text-white uppercase text-xs font-semibold tracking-[0.2em] hover:bg-[#d8c58b] hover:text-black hover:border-[#d8c58b] transition-all shrink-0 rounded"
          >
            Hotel Concierge Desk
          </WhatsAppLink>
        </motion.div>
      </div>
    </section>
  );
}