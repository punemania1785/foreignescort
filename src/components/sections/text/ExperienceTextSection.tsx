import { motion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";
import { fadeUp } from "@/lib/section-motion";
import { TEXT_EXPERIENCE } from "@/constants/homepage";
import { HOMEPAGE_EXPERIENCE_COL_0, HOMEPAGE_LINK_CLASS } from "@/constants/homepageInternalLinks";
import { HOMEPAGE_SECTION_SEO_KEYWORD } from "@/constants/seoKeywordPlacement";
import { SeoKeywordParagraph } from "@/components/SeoKeywordParagraph";
import { RichTextParts } from "@/lib/richText";

export function ExperienceTextSection() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <SectionHeading eyebrow={TEXT_EXPERIENCE.eyebrow} title={TEXT_EXPERIENCE.title} />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {TEXT_EXPERIENCE.columns.map((col, i) => (
            <motion.div
              key={col.heading}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeUp}
              transition={{ delay: i * 0.12 }}
              className="relative p-8 md:p-10 border-l-2 border-[#8C0D5A] bg-surface/40"
            >
              <span className="absolute top-6 right-6 font-display italic text-5xl text-[#735c14] leading-none">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-xl md:text-2xl text-gold mb-4 pr-10">{col.heading}</h3>
              <p className="text-sm md:text-base text-offwhite/70 leading-relaxed">
                {i === 0 ? (
                  <RichTextParts parts={HOMEPAGE_EXPERIENCE_COL_0} className={HOMEPAGE_LINK_CLASS} />
                ) : i === 1 ? (
                  <SeoKeywordParagraph as="span" text={col.body} keyword={HOMEPAGE_SECTION_SEO_KEYWORD.experience} />
                ) : (
                  col.body
                )}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
