import { motion } from "framer-motion";
import { fadeUp, fadeIn } from "@/lib/section-motion";
import { CURVACEOUS_RUSSIAN } from "@/constants/homepage";
import { HOMEPAGE_SECTION_SEO_KEYWORD } from "@/constants/seoKeywordPlacement";
import { SeoKeywordParagraph } from "@/components/SeoKeywordParagraph";

export function CurvaceousRussianSection() {
  const data = CURVACEOUS_RUSSIAN;
  const { profile } = data;

  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-black py-24 md:py-32">
      <div
        className="pointer-events-none absolute left-0 top-1/2 h-[480px] w-[480px] -translate-y-1/2 rounded-full bg-white/[0.025] blur-[100px]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
          className="mb-14 max-w-3xl md:mb-20"
        >
          <motion.p
            variants={fadeUp}
            className="mb-5 font-sans text-xs uppercase tracking-[0.4em] text-white/45"
          >
            {data.eyebrow}
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="mb-4 font-display text-3xl font-medium leading-[1.1] tracking-tight text-[#735c14] md:text-5xl"
          >
            {data.title}
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="font-display text-lg italic text-white/40 md:text-xl"
          >
            {data.subtitle}
          </motion.p>
        </motion.div>

        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Profile image + meta */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeIn}
            className="lg:col-span-4"
          >
            <div className="relative aspect-[3/4] overflow-hidden border border-white/20">
              <img
                src={data.image}
                alt={profile.name}
                width={800}
                height={1067}
                loading="lazy"
                className="h-full w-full object-cover object-center grayscale"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
            </div>

            {/* Profile meta card */}
            <div className="mt-0 border border-t-0 border-white/20 bg-white/[0.03] px-6 py-6">
              <p className="font-display text-3xl text-white md:text-4xl">{profile.name}</p>
              <div className="mt-5 space-y-3 border-t border-white/15 pt-5">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-sans text-[0.65rem] uppercase tracking-[0.3em] text-white/40">
                    Profession
                  </span>
                  <span className="font-display text-lg text-white/90">{profile.profession}</span>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-sans text-[0.65rem] uppercase tracking-[0.3em] text-white/40">
                    Age
                  </span>
                  <span className="font-display text-lg text-white/90">{profile.age}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Body copy */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
            className="lg:col-span-8 lg:pt-2"
          >
            <motion.div variants={fadeUp} className="mb-8 h-px w-20 bg-[#8C0D5A]" />

            {data.paragraphs.map((p, i) => (
              <motion.p
                key={i}
                variants={fadeUp}
                className={`max-w-2xl text-sm leading-[1.9] text-white/65 md:text-base ${i === 0
                    ? "mb-7 first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-5xl first-letter:leading-none first-letter:text-white"
                    : "mb-0"
                  }`}
              >
                {i === 0 ? (
                  <SeoKeywordParagraph as="span" text={p} keyword={HOMEPAGE_SECTION_SEO_KEYWORD.curvaceous} />
                ) : (
                  p
                )}
              </motion.p>
            ))}

            <motion.div variants={fadeUp} className="mt-12">
              <a href="#contact" className="btn-gold-outline inline-flex">
                {data.cta}
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
