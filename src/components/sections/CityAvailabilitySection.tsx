import { motion } from "framer-motion";
import { ArrowUpRight, MapPin, Sparkles } from "lucide-react";
import { fadeUp } from "@/lib/section-motion";
import { RichTextParts } from "@/lib/richText";
import { HOMEPAGE_SECTION_SEO_KEYWORD } from "@/constants/seoKeywordPlacement";
import { partsWithEmphasisKeyword, SEO_KEYWORD_EMPHASIS_CLASS } from "@/lib/seoKeywordEmphasis";

const CITY_KEYWORDS = [
  HOMEPAGE_SECTION_SEO_KEYWORD.cityBangalore,
  HOMEPAGE_SECTION_SEO_KEYWORD.cityChennai,
  HOMEPAGE_SECTION_SEO_KEYWORD.cityPune,
] as const;

const CITIES = [
  {
    name: "Bangalore",
    label: "Now Available",
    stats: "25+ Verified Companions",
    bodyParts: [
      {
        text:
          "Russian and international companions with private concierge coordination across Indiranagar, MG Road, Koramangala, Whitefield, Jayanagar, and Marathahalli.",
      },
    ],
    active: true,
  },
  {
    name: "Chennai",
    label: "Active Hub",
    stats: "12 Prime Locations",
    bodyParts: [
      {
        text:
          "Browse our active Chennai location, 5-star hotel concierge pages, and discreet outcall across OMR, ECR, and T Nagar.",
      },
    ],
    active: true,
  },
  {
    name: "Pune",
    label: "Now Available",
    stats: "20+ Elite Models",
    bodyParts: [
      {
        text:
          "Russian and international companions with private concierge coordination across Koregaon Park, Kalyani Nagar, and Viman Nagar.",
      },
    ],
    active: true,
  },
];

export function CityAvailabilitySection() {
  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-[#070508] py-24 md:py-32 text-white">
      {/* Background ambient lighting */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 25%, rgba(236,72,153,0.12), transparent 30%), radial-gradient(circle at 85% 70%, rgba(216,197,139,0.1), transparent 32%)",
        }}
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10 lg:px-12">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-pink-400/20 bg-pink-400/[0.05] px-4 py-1.5 backdrop-blur-md">
            <Sparkles size={12} className="text-pink-300" />
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-pink-300">
              Multi-City Presence
            </span>
          </div>

          <h2 className="font-display text-4xl leading-tight text-[#d8c58b] md:text-5xl lg:text-6xl font-medium tracking-tight">
            Our Elite Companions Are Available In
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-white/60 md:text-base">
            Select your city to explore verified profiles, local concierge coverage, hotel outcall availability, and dedicated booking assistance.
          </p>
        </motion.div>

        {/* 3-Column Bento City Grid */}
        <div className="grid gap-6 md:grid-cols-3">
          {CITIES.map((city, index) => {
            return (
              <motion.div
                key={city.name}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                variants={fadeUp}
                transition={{ delay: index * 0.1 }}
                className="h-full"
              >
                <div className="group relative flex flex-col justify-between h-full min-h-[320px] overflow-hidden rounded-md border border-white/10 bg-white/[0.02] p-8 backdrop-blur-md transition-all duration-500 hover:-translate-y-1.5 hover:border-[#d8c58b]/60 hover:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.8)]">
                  {/* Top Ambient Card Glow on Hover */}
                  <div className="pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full bg-[#d8c58b]/10 blur-3xl transition-opacity duration-500 opacity-0 group-hover:opacity-100" />

                  {/* Card Top Row */}
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="flex h-11 w-11 items-center justify-center rounded-sm border border-white/15 bg-white/[0.04] text-[#d8c58b] transition-colors group-hover:border-[#d8c58b]/50">
                        <MapPin size={18} />
                      </span>

                      {/* Live status indicator */}
                      <div className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                        </span>
                        <span className="font-mono text-[0.6rem] uppercase tracking-widest text-emerald-400">
                          {city.label}
                        </span>
                      </div>
                    </div>

                    <div className="mb-2 flex items-center gap-2">
                      <span className="font-mono text-[0.65rem] tracking-[0.25em] text-white/35 uppercase">
                        CITY 0{index + 1}
                      </span>
                      <span className="h-px w-6 bg-white/20" />
                      <span className="text-[0.7rem] text-[#d8c58b] font-medium">
                        {city.stats}
                      </span>
                    </div>

                    <h3 className="font-display text-3xl sm:text-4xl text-white transition-colors group-hover:text-[#d8c58b] font-medium mb-3">
                      {city.name}
                    </h3>

                    <p className="text-sm leading-relaxed text-white/55">
                      <RichTextParts
                        parts={partsWithEmphasisKeyword(
                          city.bodyParts.map((part) => part.text).join(" "),
                          CITY_KEYWORDS[index],
                        )}
                        emphasisClassName={SEO_KEYWORD_EMPHASIS_CLASS}
                      />
                    </p>
                  </div>

                  {/* Card Bottom Row */}
                  <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                    <span className="text-xs uppercase tracking-[0.25em] text-white/70 group-hover:text-white transition-colors font-medium">
                      Explore City Roster
                    </span>

                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-[#d8c58b] transition-all duration-300 group-hover:border-[#d8c58b] group-hover:bg-[#d8c58b] group-hover:text-black">
                      <ArrowUpRight size={15} />
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
