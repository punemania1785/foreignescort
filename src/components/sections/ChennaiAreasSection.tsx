import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Shield, Clock, Users, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { fadeUp } from "@/lib/section-motion";
import { COVERAGE_AREAS } from "@/constants/homepage";

// Import images for card backgrounds
import model1 from "@/assets/models/1.jpg";
import model2 from "@/assets/models/2.jpg";
import model3 from "@/assets/models/3.jpg";
import model4 from "@/assets/models/4.jpg";
import model5 from "@/assets/models/5.jpg";
import model6 from "@/assets/models/6.jpg";

interface Area {
  name: string;
  desc: string;
}

// Add coordinates (Angle in degrees & radius as % of size) to map points onto concentric radar rings
const AREA_METADATA = [
  { image: model1, count: 23, angle: 35, radius: 55, eta: "30 mins", status: "High Availability" },
  { image: model2, count: 31, angle: 110, radius: 65, eta: "45 mins", status: "VIP Cohort Active" },
  { image: model3, count: 18, angle: 175, radius: 75, eta: "40 mins", status: "Same Night Delivery" },
  { image: model4, count: 43, angle: 235, radius: 80, eta: "50 mins", status: "Premium Resorts Outcall" },
  { image: model5, count: 28, angle: 295, radius: 50, eta: "35 mins", status: "Villa Access Valid" },
  { image: model6, count: 35, angle: 345, radius: 65, eta: "45 mins", status: "Elite Desk Dispatch" },
];

export function ChennaiAreasSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [radarScale, setRadarScale] = useState(1);

  // Soft pulsing scale animation for the radar screen
  useEffect(() => {
    const interval = setInterval(() => {
      setRadarScale((s) => (s === 1 ? 0.99 : 1));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Autoplay cycle: rotate through locations every 2 seconds, resetting on activeIndex updates
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % COVERAGE_AREAS.areas.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [activeIndex]);


  const activeArea = COVERAGE_AREAS.areas[activeIndex];
  const activeMeta = AREA_METADATA[activeIndex];

  // Map angle/radius into CSS percentage coordinates relative to center (50%, 50%)
  const getCoords = (angleDeg: number, radiusPercent: number) => {
    const angleRad = (angleDeg * Math.PI) / 180;
    const x = 50 + radiusPercent * Math.cos(angleRad) * 0.5;
    const y = 50 + radiusPercent * Math.sin(angleRad) * 0.5;
    return { top: `${y}%`, left: `${x}%` };
  };

  return (
    <section className="relative py-28 md:py-36 bg-romantic-mesh border-y border-[color:var(--border)] overflow-hidden">
      {/* Dynamic backdrop grid */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.3) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255, 255, 255, 0.3) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-white/5 blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-gold/5 blur-3xl pointer-events-none animate-pulse" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 z-10">
        <SectionHeading eyebrow={COVERAGE_AREAS.eyebrow} title={COVERAGE_AREAS.title} />

        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center text-offwhite/70 max-w-2xl mx-auto -mt-10 mb-20 leading-relaxed"
        >
          {COVERAGE_AREAS.subtitle}
        </motion.p>

        {/* Dashboard grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* COLUMN 1: Dynamic Radar Canvas (aspect-square) */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="lg:col-span-5 flex justify-center w-full"
          >
            <div
              style={{ transform: `scale(${radarScale})` }}
              className="relative aspect-square max-w-[380px] sm:max-w-[420px] w-full rounded-full bg-black/50 backdrop-blur-md border border-gold/20 shadow-[0_0_80px_rgba(255,255,255,0.08)] p-1 transition-transform duration-[4000ms] ease-in-out"
            >
              {/* Concentric rings representing map boundaries */}
              <div className="absolute inset-0 rounded-full border border-gold/5 scale-100" />
              <div className="absolute inset-0 rounded-full border border-gold/10 scale-75 border-dashed" />
              <div className="absolute inset-0 rounded-full border border-gold/5 scale-50" />
              <div className="absolute inset-0 rounded-full border border-gold/10 scale-25 border-dashed" />

              {/* Crossed coordinate axes */}
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-gold/5" />
              <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[1px] bg-gold/5" />

              {/* Infinite Conic Radar Sweep Beam */}
              <div
                className="absolute inset-0 pointer-events-none rounded-full overflow-hidden animate-radar-sweep"
                style={{
                  background: 'conic-gradient(from 0deg, rgba(255, 255, 255, 0.25) 0deg, transparent 70deg)'
                }}
              />

              {/* Map Locator Nodes */}
              {COVERAGE_AREAS.areas.map((area, i) => {
                const meta = AREA_METADATA[i];
                const pos = getCoords(meta.angle, meta.radius);
                const isSelected = i === activeIndex;
                const isHovering = i === hoverIndex;

                return (
                  <button
                    key={area.name}
                    onClick={() => setActiveIndex(i)}
                    onMouseEnter={() => setHoverIndex(i)}
                    onMouseLeave={() => setHoverIndex(null)}
                    className="absolute -translate-x-1/2 -translate-y-1/2 z-20 group outline-none"
                    style={{ top: pos.top, left: pos.left }}
                  >
                    {/* Visual Pulse Aura */}
                    <span className={`absolute -inset-4 rounded-full bg-gold/10 scale-0 group-hover:scale-100 transition-transform duration-300 ${isSelected ? "scale-100 bg-gold/15" : ""}`} />

                    {/* Node Core Indicator */}
                    <div className={`relative w-4 h-4 rounded-full border flex items-center justify-center transition-all duration-500 ${isSelected
                      ? "bg-gold border-gold shadow-[0_0_20px_rgba(255,255,255,0.8)] scale-125"
                      : "bg-[#111111]/80 border-gold/40 group-hover:border-gold group-hover:scale-110"
                      }`}>
                      <div className={`w-1.5 h-1.5 rounded-full ${isSelected ? "bg-black" : "bg-gold/80"}`} />
                      {isSelected && (
                        <span className="absolute inset-0 rounded-full bg-gold/40 animate-ping pointer-events-none" />
                      )}
                    </div>

                    {/* Miniature floating tooltip label */}
                    <AnimatePresence>
                      {(isHovering || isSelected) && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-[#0a0a0a] border border-gold/30 rounded px-2.5 py-1 text-[0.6rem] whitespace-nowrap tracking-wide shadow-2xl pointer-events-none z-30"
                        >
                          <span className="text-offwhite font-medium">{area.name}</span>
                          <span className="text-gold font-bold ml-1.5">👤 {meta.count}</span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                );
              })}

              {/* Radar center coordinate sweep beacon */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-gold/30 border border-gold flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-gold" />
              </div>
            </div>
          </motion.div>

          {/* COLUMN 2: Coordinate Selector & Luxury Details Dashboard */}
          <div className="lg:col-span-7 flex flex-col justify-center">

            {/* Horizontal selection menu bar */}
            <div className="flex flex-wrap gap-2.5 mb-8 border-b border-gold/10 pb-6">
              {COVERAGE_AREAS.areas.map((area, i) => (
                <button
                  key={area.name}
                  onClick={() => setActiveIndex(i)}
                  className={`relative px-4 py-2 text-xs uppercase tracking-[0.2em] transition-all duration-300 font-sans font-semibold rounded-sm ${i === activeIndex
                    ? "text-gold bg-gold/10 border border-gold/35"
                    : "text-offwhite/50 border border-transparent hover:text-offwhite/90 hover:bg-white/[0.02]"
                    }`}
                >
                  {area.name}
                </button>
              ))}
            </div>

            {/* Cinematic details presentation */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-center"
              >
                {/* Visual Image Showcase Card (Column span 5) */}
                <div className="md:col-span-5 relative aspect-[4/5] rounded-3xl border border-gold/25 overflow-hidden shadow-2xl group/card bg-[#0a0a0a]">
                  <img
                    src={activeMeta.image}
                    alt={activeArea.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1500ms] group-hover/card:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent z-10" />

                  {/* Active Coordinate Radar Tag overlay */}
                  <div className="absolute bottom-5 inset-x-4 text-center z-20">
                    <span className="badge-gold bg-[#0a0a0a]/90 backdrop-blur-sm text-[0.55rem] font-semibold border-gold/50 shadow-md">
                      COORDINATES VALID
                    </span>
                  </div>
                </div>

                {/* Information dashboard contents (Column span 7) */}
                <div className="md:col-span-7 flex flex-col justify-between p-1">
                  <div>
                    {/* Header line */}
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-[0.65rem] tracking-[0.3em] uppercase text-gold font-sans font-bold">
                        ACTIVE DISPATCH TARGET
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                    </div>

                    <h3 className="font-display italic text-3xl md:text-4xl text-gradient-gold font-semibold mb-3 leading-tight">
                      {activeArea.name}
                    </h3>

                    <p className="text-sm text-offwhite/75 leading-relaxed font-sans mb-8">
                      {activeArea.desc}. Our concierge network facilitates immediate escort dispatch, ensuring premium outcall arrivals right to your hotel room or upscale private villa.
                    </p>

                    {/* Luxury details board stats */}
                    <div className="grid grid-cols-2 gap-y-5 gap-x-4 border-t border-gold/10 pt-6 mb-8 font-sans">
                      <div className="flex items-start gap-2.5">
                        <Users size={16} className="text-gold mt-0.5 shrink-0" />
                        <div>
                          <p className="text-[0.55rem] uppercase tracking-wider text-offwhite/40">COMPANIONS AVAILABLE</p>
                          <p className="text-xs text-offwhite font-bold mt-0.5">{activeMeta.count} International</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5">
                        <Clock size={16} className="text-gold mt-0.5 shrink-0" />
                        <div>
                          <p className="text-[0.55rem] uppercase tracking-wider text-offwhite/40">ETA DISPATCH SPEED</p>
                          <p className="text-xs text-offwhite font-bold mt-0.5">Within {activeMeta.eta}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5">
                        <Shield size={16} className="text-gold mt-0.5 shrink-0" />
                        <div>
                          <p className="text-[0.55rem] uppercase tracking-wider text-offwhite/40">SECURITY & PRIVACY</p>
                          <p className="text-xs text-offwhite font-bold mt-0.5">100% Confidential Outcall</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5">
                        <MapPin size={16} className="text-gold mt-0.5 shrink-0" />
                        <div>
                          <p className="text-[0.55rem] uppercase tracking-wider text-offwhite/40">COORDINATE STATUS</p>
                          <p className="text-xs text-gold font-bold mt-0.5">{activeMeta.status}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Dynamic Action Button */}
                  <a
                    href="#contact"
                    className="group/btn relative w-full flex items-center justify-between p-4 bg-gradient-to-r from-[#e5e5e5] via-white to-[#a3a3a3] text-black font-semibold text-xs uppercase tracking-[0.3em] font-sans transition-transform active:scale-[0.98] shadow-xl overflow-hidden rounded-[4px]"
                  >
                    <div className="absolute inset-0 bg-white/20 -skew-x-12 translate-x-[-120%] group-hover/btn:translate-x-[120%] transition-transform duration-1000 ease-out pointer-events-none" />
                    <span>Coordinate Booking In {activeArea.name}</span>
                    <ArrowRight size={14} className="transition-transform group-hover/btn:translate-x-1" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>

          </div>
        </div>
      </div>
    </section>
  );
}
