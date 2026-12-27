import { motion } from "framer-motion";
import { Shield, Lock, Clock, BadgeCheck } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { fadeUp } from "@/lib/section-motion";
import { SAFETY } from "@/constants/homepage";
import { HOMEPAGE_SECTION_SEO_KEYWORD } from "@/constants/seoKeywordPlacement";
import { SeoKeywordParagraph } from "@/components/SeoKeywordParagraph";

const ICONS = [Shield, Lock, Clock, BadgeCheck];

export function SafetySection() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <SectionHeading eyebrow={SAFETY.eyebrow} title={SAFETY.title} />
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center text-offwhite/70 max-w-2xl mx-auto -mt-10 mb-14 leading-relaxed"
        >
          <SeoKeywordParagraph as="span" text={SAFETY.subtitle} keyword={HOMEPAGE_SECTION_SEO_KEYWORD.safety} />
        </motion.p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {SAFETY.pillars.map((pillar, i) => {
            const Icon = ICONS[i];
            return (
              <motion.div
                key={pillar.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeUp}
                transition={{ delay: i * 0.1 }}
                className="group relative overflow-hidden border border-[#d8bd78]/70 bg-gradient-to-br from-[#d6bd7c] via-[#b99a53] to-[#8f6c28] p-8 text-black shadow-[0_18px_50px_-30px_rgba(214,189,124,0.8)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_24px_60px_-24px_rgba(214,189,124,0.65)] md:p-10"
              >
                <div className="mb-8 flex h-14 w-14 items-center justify-center border border-black/25 bg-black/90 transition-transform duration-500 group-hover:scale-105">
                  <Icon size={23} className="text-[#d6bd7c]" strokeWidth={1.6} />
                </div>
                <span className="mb-5 block h-px w-12 bg-black/35" />
                <h3 className="mb-3 text-xl text-black md:text-2xl">{pillar.title}</h3>
                <p className="text-sm leading-relaxed text-black/75">{pillar.desc}</p>
              </motion.div>
            );
          })}
        </div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center mt-14"
        >
          <a href="#contact" className="btn-gold-outline">Book With Confidence</a>
        </motion.div>
      </div>
    </section>
  );
}
