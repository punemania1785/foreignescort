import { motion } from "framer-motion";
import { fadeUp } from "@/lib/section-motion";
import { TEXT_INTRO } from "@/constants/homepage";
import { HOMEPAGE_LINK_CLASS, HOMEPAGE_TEXT_INTRO_PARA_0 } from "@/constants/homepageInternalLinks";
import { HOMEPAGE_SECTION_SEO_KEYWORD } from "@/constants/seoKeywordPlacement";
import { SeoKeywordParagraph } from "@/components/SeoKeywordParagraph";
import { RichTextParts } from "@/lib/richText";

export function IntroTextSection() {
  return (
    <section className="py-20 md:py-28 border-y border-[color:var(--border)]">
      <div className="max-w-3xl mx-auto px-6 md:px-10 text-center">
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-gold text-xs uppercase tracking-[0.4em] mb-8"
        >
          {TEXT_INTRO.eyebrow}
        </motion.p>
        <motion.blockquote
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="font-display font-bold italic text-2xl md:text-3xl lg:text-4xl text-[#735c14] leading-snug mb-10 gold-underline"
        >
          "{TEXT_INTRO.quote}"
        </motion.blockquote>
        {TEXT_INTRO.paragraphs.map((p, i) => (
          <motion.p
            key={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ delay: i * 0.1 }}
            className="text-offwhite/75 leading-relaxed mb-5 text-base md:text-lg last:mb-0"
          >
            {i === 0 ? (
              <RichTextParts parts={HOMEPAGE_TEXT_INTRO_PARA_0} className={HOMEPAGE_LINK_CLASS} />
            ) : i === 1 ? (
              <SeoKeywordParagraph as="span" text={p} keyword={HOMEPAGE_SECTION_SEO_KEYWORD.introText} />
            ) : (
              p
            )}
          </motion.p>
        ))}
      </div>
    </section>
  );
}
