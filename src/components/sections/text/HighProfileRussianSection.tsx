import { motion } from "framer-motion";
import { fadeUp, fadeIn } from "@/lib/section-motion";
import { HIGH_PROFILE_RUSSIAN } from "@/constants/homepage";
import { HOMEPAGE_HIGH_PROFILE_PARA_0, HOMEPAGE_LINK_CLASS } from "@/constants/homepageInternalLinks";
import { HOMEPAGE_SECTION_SEO_KEYWORD } from "@/constants/seoKeywordPlacement";
import { SeoKeywordParagraph } from "@/components/SeoKeywordParagraph";
import { RichTextParts } from "@/lib/richText";

export function HighProfileRussianSection() {
  const data = HIGH_PROFILE_RUSSIAN;

  return (
    <section className="relative overflow-hidden bg-black py-24 md:py-32">
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-white/[0.03] to-transparent"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 md:px-10 lg:grid-cols-12 lg:gap-20">
        {/* Copy — left */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
          className="order-2 lg:order-1 lg:col-span-7"
        >
          <motion.p
            variants={fadeUp}
            className="mb-5 font-sans text-xs uppercase tracking-[0.4em] text-white/45"
          >
            {data.eyebrow}
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className="mb-8 font-display text-3xl font-medium leading-[1.1] tracking-tight text-[#735c14] md:text-4xl lg:text-[2.85rem]"
          >
            {data.title}
          </motion.h2>

          <motion.div variants={fadeUp} className="mb-8 flex items-center gap-4">
            <span className="h-px w-12 bg-[#8C0D5A]" />
            <span className="font-display text-sm italic text-white/35">Classy · Sophisticated · Discreet</span>
          </motion.div>

          {data.paragraphs.map((p, i) => (
            <motion.p
              key={i}
              variants={fadeUp}
              className={`max-w-2xl text-sm leading-[1.85] text-white/65 md:text-base ${
                i === 0 ? "mb-6" : "mb-0"
              }`}
            >
              {i === 0 ? (
                <RichTextParts parts={HOMEPAGE_HIGH_PROFILE_PARA_0} className={HOMEPAGE_LINK_CLASS} />
              ) : i === 1 ? (
                <SeoKeywordParagraph as="span" text={p} keyword={HOMEPAGE_SECTION_SEO_KEYWORD.highProfile} />
              ) : (
                p
              )}
            </motion.p>
          ))}

          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-6">
            <a href="#contact" className="btn-gold inline-flex">
              {data.cta}
            </a>
            <a
              href="#portfolio"
              className="font-sans text-xs uppercase tracking-[0.3em] text-white/50 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              View Escorts
            </a>
          </motion.div>
        </motion.div>

        {/* Image — right */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={fadeIn}
          className="relative order-1 lg:order-2 lg:col-span-5"
        >
          <div className="relative">
            {/* Offset frame behind */}
            <div className="absolute -right-4 -top-4 hidden h-full w-full border border-white/15 md:block" />

            <div className="relative aspect-[4/5] overflow-hidden border border-white/20">
              <img
                src={data.image}
                alt="High profile Russian escorts in Chennai"
                width={900}
                height={1125}
                loading="lazy"
                className="h-full w-full object-cover object-center grayscale transition-transform duration-[1.2s] ease-out hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />

              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <p className="font-display text-2xl text-white md:text-3xl">Russian</p>
                <p className="mt-1 font-sans text-[0.65rem] uppercase tracking-[0.35em] text-white/50">
                  Escorts in Chennai
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
