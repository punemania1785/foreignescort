import { motion } from "framer-motion";
import { fadeUp } from "@/lib/section-motion";
import { TEXT_PHILOSOPHY } from "@/constants/homepage";
import { HOMEPAGE_PHILOSOPHY_LEAD } from "@/constants/homepageInternalLinks";
import { HOMEPAGE_SECTION_SEO_KEYWORD } from "@/constants/seoKeywordPlacement";
import { SeoKeywordParagraph } from "@/components/SeoKeywordParagraph";

export function PhilosophyTextSection() {
  return (
    <section className="py-24 md:py-32 bg-surface/40 border-y border-[color:var(--border)]">
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <p className="text-gold text-xs uppercase tracking-[0.4em] mb-4">{TEXT_PHILOSOPHY.eyebrow}</p>
          <h2 className="text-4xl md:text-5xl leading-tight mb-8 text-[#735c14]">{TEXT_PHILOSOPHY.title}</h2>
          <SeoKeywordParagraph
            className="text-offwhite/80 text-lg md:text-xl leading-relaxed font-display italic"
            text={HOMEPAGE_PHILOSOPHY_LEAD}
            keyword={HOMEPAGE_SECTION_SEO_KEYWORD.philosophy}
          />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="space-y-6"
        >
          {TEXT_PHILOSOPHY.points.map((point, i) => (
            <div
              key={i}
              className="flex gap-4 pb-6 border-b border-[color:var(--border)] last:border-0 last:pb-0"
            >
              <span className="text-gold font-display italic text-2xl shrink-0">✦</span>
              <p className="text-offwhite/75 leading-relaxed text-sm md:text-base">{point}</p>
            </div>
          ))}
          <p className="text-gold text-sm uppercase tracking-[0.25em] pt-2">
            {TEXT_PHILOSOPHY.closing}
          </p>
          <a href="#contact" className="btn-gold-outline inline-flex mt-4">Book With Us</a>
        </motion.div>
      </div>
    </section>
  );
}
