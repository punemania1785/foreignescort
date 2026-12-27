import { motion } from "framer-motion";
import { Plane, MessageCircle } from "lucide-react";
import arrivalImg from "@/assets/models/c1.jpg";
import { fadeUp, fadeIn } from "@/lib/section-motion";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { FOREIGN_ARRIVAL_BOOKING } from "@/constants/homepage";

export function ForeignArrivalBooking() {
  const data = FOREIGN_ARRIVAL_BOOKING;

  return (
    <section className="relative py-20 md:py-28 overflow-hidden border-y border-[color:var(--border)]">
      <div className="absolute inset-0 bg-surface/60" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 border border-white/50 bg-white/10">
            <Plane size={14} className="text-white" />
            <span className="text-[0.65rem] uppercase tracking-[0.35em] text-white font-mono">
              {data.stamp}
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl text-[#735c14] mb-6 leading-tight">
            {data.headline}
          </h2>
          <p className="text-offwhite/75 leading-relaxed mb-8 text-base md:text-lg max-w-lg">
            {data.subtext}
          </p>

          <div className="flex flex-wrap gap-2 mb-10">
            {data.tags.map((tag) => (
              <span key={tag} className="badge-gold">{tag}</span>
            ))}
          </div>

          <WhatsAppLink
            message="Hi, I would like to reserve a foreign companion in Chennai tonight"
            className="btn-gold inline-flex items-center gap-2"
          >
            <MessageCircle size={16} />
            {data.cta}
          </WhatsAppLink>

          <div className="mt-12 border border-[color:var(--border)] bg-background/80 overflow-hidden">
            <div className="px-4 py-3 border-b border-[color:var(--border)] flex items-center justify-between">
              <span className="text-[0.65rem] uppercase tracking-[0.3em] text-gold">Departures Board</span>
              <span className="text-[0.6rem] text-offwhite/50 font-mono">MAA · LIVE</span>
            </div>
            <div className="divide-y divide-[color:var(--border)]">
              {data.departures.map((d, i) => (
                <motion.div
                  key={d.city}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="grid grid-cols-[1fr_auto_auto] gap-4 px-4 py-3 text-sm"
                >
                  <span className="text-offwhite font-display italic text-lg">{d.city}</span>
                  <span className="text-gold font-mono text-xs self-center">{d.time}</span>
                  <span className={`text-[0.65rem] uppercase tracking-wider self-center ${d.status === "Limited" ? "text-white" : "text-gold/80"}`}>
                    {d.status}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="relative"
        >
          <div className="absolute -inset-4 border-2 border-dashed border-gold/30 pointer-events-none" />
          <div className="absolute top-4 right-4 z-20 w-20 h-20 rounded-full border-2 border-white/60 flex items-center justify-center rotate-12 opacity-70">
            <span className="text-[0.5rem] uppercase tracking-widest text-white text-center leading-tight font-mono">
              Intl<br />Arrival
            </span>
          </div>
          <img
            src={arrivalImg}
            alt="Foreign escort arrival in Chennai"
            width={1200}
            height={1024}
            loading="lazy"
            className="relative w-full h-[420px] md:h-[560px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
            <div>
              <p className="text-[0.6rem] uppercase tracking-[0.3em] text-gold mb-1">Destination</p>
              <p className="font-display italic text-2xl text-offwhite">Chennai, India</p>
            </div>
            <p className="font-mono text-xs text-gold/80">MAA ✦</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
