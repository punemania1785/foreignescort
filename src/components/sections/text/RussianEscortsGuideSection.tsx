import { motion } from "framer-motion";
import { fadeUp, fadeIn } from "@/lib/section-motion";
import { RUSSIAN_ESCORTS_GUIDE } from "@/constants/homepage";
import { HOMEPAGE_LINK_CLASS, HOMEPAGE_RUSSIAN_GUIDE_PARA_0 } from "@/constants/homepageInternalLinks";
import { HOMEPAGE_SECTION_SEO_KEYWORD } from "@/constants/seoKeywordPlacement";
import { SeoKeywordParagraph } from "@/components/SeoKeywordParagraph";
import { RichTextParts } from "@/lib/richText";

export function RussianEscortsGuideSection() {
  const data = RUSSIAN_ESCORTS_GUIDE;

  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-black py-24 md:py-32">
      {/* Soft ambient glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-white/[0.03] blur-[120px]"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 md:px-10 lg:grid-cols-12 lg:gap-16">
        {/* Image column */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={fadeIn}
          className="relative lg:col-span-5"
        >
          <div className="absolute -inset-3 border border-[#8C0D5A]/20 pointer-events-none" />
          <div className="absolute -left-3 -top-3 h-16 w-16 border-l border-t border-[#8C0D5A]/50" />
          <div className="absolute -bottom-3 -right-3 h-16 w-16 border-b border-r border-[#8C0D5A]/50" />

          <div className="relative aspect-[3/4] overflow-hidden">
            <img
              src={data.image}
              alt="Russian escorts in Chennai"
              width={900}
              height={1200}
              loading="lazy"
              className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
            />
          </div>

          <p className="mt-5 font-sans text-[0.65rem] uppercase tracking-[0.35em] text-white/40">
            Verified · Discreet · Chennai
          </p>
        </motion.div>

        {/* Copy column */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
          className="lg:col-span-7"
        >
          <motion.p
            variants={fadeUp}
            className="mb-5 font-sans text-xs uppercase tracking-[0.4em] text-white/45"
          >
            {data.eyebrow}
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className="mb-4 font-display text-3xl font-medium leading-[1.1] tracking-tight text-[#735c14] md:text-4xl lg:text-[2.75rem]"
          >
            {data.title}
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mb-8 font-display text-xl italic text-white/40 md:text-2xl"
          >
            {data.subtitle}
          </motion.p>

          <div className="mb-8 h-px w-16 bg-[#8C0D5A]" />

          {data.paragraphs.map((p, i) => (
            <motion.p
              key={i}
              variants={fadeUp}
              className={`max-w-2xl text-sm leading-[1.85] text-white/65 md:text-base ${i === 0
                ? "mb-6 first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-5xl first-letter:leading-none first-letter:text-white"
                : "mb-0"
                }`}
            >
              {i === 0 ? (
                <RichTextParts parts={HOMEPAGE_RUSSIAN_GUIDE_PARA_0} className={HOMEPAGE_LINK_CLASS} />
              ) : i === 1 ? (
                <SeoKeywordParagraph as="span" text={p} keyword={HOMEPAGE_SECTION_SEO_KEYWORD.russianGuide} />
              ) : (
                p
              )}
            </motion.p>
          ))}

          <motion.div variants={fadeUp} className="mt-10">
            <a href="#contact" className="btn-gold-outline inline-flex">
              {data.cta}
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
