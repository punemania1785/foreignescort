import { motion } from "framer-motion";
import { fadeUp, fadeIn } from "@/lib/section-motion";
import { RUSSIAN_DREAM_PLACE } from "@/constants/homepage";
import { HOMEPAGE_SECTION_SEO_KEYWORD } from "@/constants/seoKeywordPlacement";
import { SeoKeywordParagraph } from "@/components/SeoKeywordParagraph";

export function RussianDreamPlaceSection() {
  const data = RUSSIAN_DREAM_PLACE;

  return (
    <section className="relative overflow-hidden bg-black py-24 md:py-32">
      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Wide image band */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeIn}
            className="relative lg:col-span-5"
          >
            <div className="relative aspect-[4/5] overflow-hidden md:aspect-[3/4]">
              <img
                src={data.image}
                alt="Russian escort in Chennai"
                width={900}
                height={1200}
                loading="lazy"
                className="h-full w-full object-cover object-center grayscale"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/15" />
            </div>

            {/* Floating highlight chips */}
            <div className="mt-6 flex flex-wrap gap-3">
              {data.highlights.map((tag) => (
                <span
                  key={tag}
                  className="border border-white/25 px-4 py-2 font-sans text-[0.65rem] uppercase tracking-[0.28em] text-white/70"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Copy */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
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
              className="mb-8 font-display text-3xl font-medium leading-[1.12] tracking-tight text-[#735c14] md:text-4xl lg:text-[2.75rem]"
            >
              {data.title}
            </motion.h2>

            <motion.div
              variants={fadeUp}
              className="mb-8 h-px w-full max-w-xs bg-gradient-to-r from-[#8C0D5A] to-transparent"
            />

            {data.paragraphs.map((p, i) => (
              <motion.p
                key={i}
                variants={fadeUp}
                className={`max-w-2xl text-sm leading-[1.9] text-white/65 md:text-base ${
                  i === 0 ? "mb-6" : "mb-0"
                }`}
              >
                {i === 0 ? (
                  <SeoKeywordParagraph as="span" text={p} keyword={HOMEPAGE_SECTION_SEO_KEYWORD.russianDream} />
                ) : (
                  p
                )}
              </motion.p>
            ))}

            <motion.div variants={fadeUp} className="mt-10">
              <a href="#contact" className="btn-gold inline-flex">
                {data.cta}
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
