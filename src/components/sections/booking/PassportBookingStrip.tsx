import { motion } from "framer-motion";
import { fadeUp } from "@/lib/section-motion";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { PASSPORT_BOOKING } from "@/constants/homepage";

export function PassportBookingStrip({ city = "Chennai" }: { city?: string }) {
  const data = PASSPORT_BOOKING;

  return (
    <section className="py-16 md:py-20">
      <div className="max-w-5xl mx-auto px-6 md:px-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="relative border-2 border-white/40 bg-[#111111] text-white overflow-hidden"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, transparent, transparent 28px, rgba(255,255,255,0.08) 28px, rgba(255,255,255,0.08) 29px)",
          }}
        >
          <div className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-b from-gold/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-3 bg-gradient-to-t from-gold/30 to-transparent" />

          {data.stamps.map((stamp, i) => (
            <div
              key={stamp}
              className="absolute w-16 h-16 rounded-full border-2 border-white/40 flex items-center justify-center opacity-20 pointer-events-none"
              style={{
                top: `${15 + i * 22}%`,
                right: `${8 + i * 6}%`,
                transform: `rotate(${-18 + i * 12}deg)`,
              }}
            >
              <span className="text-[0.45rem] uppercase tracking-widest text-white font-mono text-center">
                {stamp}
              </span>
            </div>
          ))}

          <div className="relative z-10 px-8 md:px-14 py-10 md:py-14 grid md:grid-cols-[minmax(0,1fr)_auto] gap-8 items-center">
            <div>
              <p className="text-[0.65rem] uppercase tracking-[0.4em] text-white/60 mb-3 font-mono">
                Ref · {data.ref}
              </p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl text-[#735c14] mb-4 leading-tight font-display italic">
                {data.headline}
              </h2>
              <p className="text-white/70 leading-relaxed max-w-xl text-sm md:text-base">
                {data.subtext}
              </p>
              <div className="flex flex-wrap gap-3 mt-6">
                {["🇷🇺", "🇪🇺", "🇧🇷", "🇯🇵"].map((flag) => (
                  <span
                    key={flag}
                    className="inline-flex items-center justify-center w-10 h-10 border border-white/50 bg-black text-lg"
                  >
                    {flag}
                  </span>
                ))}
              </div>
            </div>
            <WhatsAppLink
              message={`Hi, I would like to reserve a foreign companion in ${city}`}
              className="inline-flex items-center justify-center px-8 py-4 bg-black text-white uppercase tracking-[0.25em] text-xs font-semibold border-2 border-white hover:bg-white hover:text-black transition-colors shrink-0"
            >
              {data.cta}
            </WhatsAppLink>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
