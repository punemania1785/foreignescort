import { motion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";
import { fadeUp } from "@/lib/section-motion";
import { NATIONALITIES } from "@/constants/homepage";

export function NationalitiesSection() {
  return (
    <section className="py-24 md:py-32 bg-surface/40 border-y border-[color:var(--border)]">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <SectionHeading eyebrow={NATIONALITIES.eyebrow} title={NATIONALITIES.title} />
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center text-offwhite/70 max-w-2xl mx-auto -mt-10 mb-14 leading-relaxed"
        >
          {NATIONALITIES.subtitle}
        </motion.p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {NATIONALITIES.regions.map((r, i) => (
            <motion.a
              key={r.region}
              href="#portfolio"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeUp}
              transition={{ delay: i * 0.1 }}
              className="group relative p-8 md:p-10 border border-[color:var(--border)] bg-background text-center hover:border-gold transition-all duration-500 hover:shadow-[0_20px_60px_-20px_rgba(255,255,255,0.3)]"
            >
              <div className="text-5xl mb-5 group-hover:scale-110 transition-transform duration-500">
                {r.flag}
              </div>
              <div className="font-display italic text-4xl text-gradient-gold mb-3">{r.count}</div>
              <h3 className="text-xl md:text-2xl text-offwhite mb-3">{r.region}</h3>
              <p className="text-sm text-offwhite/70 leading-relaxed">{r.desc}</p>
              <div className="mt-6 text-xs uppercase tracking-[0.25em] text-gold opacity-0 group-hover:opacity-100 transition-opacity">
                View Escorts →
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
