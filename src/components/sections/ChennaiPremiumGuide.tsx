import { motion } from "framer-motion";
import { Eye, Lock, MessageCircle, Sparkles } from "lucide-react";
import {
  CHENNAI_PREMIUM,
  CHENNAI_PREMIUM_ACCENT,
  CHENNAI_PREMIUM_COPY,
} from "@/constants/homepageChennaiPremium";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { HOMEPAGE_LINK_CLASS } from "@/constants/homepageInternalLinks";
import { fadeIn, fadeUp } from "@/lib/section-motion";
import { RichTextParts } from "@/lib/richText";
import { HOMEPAGE_SECTION_SEO_KEYWORD } from "@/constants/seoKeywordPlacement";
import { partsWithEmphasisKeyword, SEO_KEYWORD_EMPHASIS_CLASS } from "@/lib/seoKeywordEmphasis";

function premiumKeywordTail(key: keyof typeof HOMEPAGE_SECTION_SEO_KEYWORD) {
  const keyword = HOMEPAGE_SECTION_SEO_KEYWORD[key];
  return (
    <>
      {" "}
      <RichTextParts
        parts={partsWithEmphasisKeyword("Plan with confidence.", keyword)}
        emphasisClassName={SEO_KEYWORD_EMPHASIS_CLASS}
      />
    </>
  );
}

export function ChennaiPremiumGuide() {
  const meta = CHENNAI_PREMIUM;
  const copy = CHENNAI_PREMIUM_COPY;

  return (
    <div id="chennai-premium-guide" className="border-t border-white/10">
      {/* 1 — Image + editorial (text left, image right) */}
      <section className="relative overflow-hidden bg-black py-24 md:py-32">
        <div
          className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-[#8C0D5A]/10 blur-3xl"
          aria-hidden
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 md:px-10 lg:grid-cols-12 lg:gap-20">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={fadeUp}
            className="lg:col-span-7"
          >
            <p className="mb-4 text-xs uppercase tracking-[0.4em] text-gold">{meta.choosingHighClass.eyebrow}</p>
            <h2 className="mb-8 font-display text-3xl font-medium leading-tight text-[#735c14] md:text-4xl lg:text-5xl">
              {meta.choosingHighClass.title}
            </h2>
            <p className="max-w-2xl text-base leading-[1.85] text-offwhite/75 md:text-lg">
              <RichTextParts parts={copy.choosingHighClass} className={HOMEPAGE_LINK_CLASS} />
              {premiumKeywordTail("premiumChoosing")}
            </p>
            <a href={meta.choosingHighClass.ctaHref} className="btn-gold-outline mt-10 inline-flex">
              {meta.choosingHighClass.cta}
            </a>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={fadeIn}
            className="lg:col-span-5"
          >
            <div className="relative">
              <div className="absolute -bottom-5 -left-5 hidden h-full w-full border border-gold/30 md:block" />
              <div className="relative aspect-[4/5] overflow-hidden border border-white/15">
                <img
                  src={meta.choosingHighClass.image}
                  alt={meta.choosingHighClass.imageAlt}
                  width={800}
                  height={1000}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2 — No image: step strip */}
      <section className="border-y border-white/10 bg-surface/50 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mx-auto max-w-3xl text-center"
          >
            <p className="text-xs uppercase tracking-[0.4em] text-gold">{meta.browseCollection.eyebrow}</p>
            <h2 className="mt-4 font-display text-3xl text-[#d8c58b] md:text-5xl">{meta.browseCollection.title}</h2>
            <p className="mt-6 text-base leading-relaxed text-offwhite/70 md:text-lg">
              <RichTextParts parts={copy.browseCollection} className={HOMEPAGE_LINK_CLASS} />
              {premiumKeywordTail("premiumBrowse")}
            </p>
          </motion.div>
          <div className="mt-14 grid gap-6 md:grid-cols-3 md:gap-8">
            {meta.browseCollection.steps.map((step, i) => (
              <motion.div
                key={step.n}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                variants={fadeUp}
                transition={{ delay: i * 0.1 }}
                className="relative border border-[color:var(--border)] bg-black/40 p-8 md:p-10"
              >
                <span className="font-display text-4xl text-gold/50">{step.n}</span>
                <h3 className="mt-4 text-xl text-offwhite md:text-2xl">{step.label}</h3>
                <p className="mt-3 text-sm leading-relaxed text-offwhite/65 md:text-base">{step.desc}</p>
                {i < meta.browseCollection.steps.length - 1 && (
                  <span
                    className="pointer-events-none absolute -right-3 top-1/2 hidden h-px w-6 bg-gold/40 md:block"
                    aria-hidden
                  />
                )}
              </motion.div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <WhatsAppLink
              message="Hi, I would like to browse Chennai escorts"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-gold transition-colors hover:text-gold-soft"
            >
              <MessageCircle size={16} />
              WhatsApp the desk
            </WhatsAppLink>
          </div>
        </div>
      </section>

      {/* 3 — No image: centered quote panel */}
      <section className="relative py-24 md:py-32">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0a0a0a] to-black" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-6 text-center md:px-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <div className="mx-auto mb-8 flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 bg-gold/5">
              <Lock className="text-gold" size={22} strokeWidth={1.5} />
            </div>
            <p className="text-xs uppercase tracking-[0.45em] text-white/40">{meta.discreetByDesign.eyebrow}</p>
            <h2 className="mt-5 font-display text-3xl leading-snug text-white md:text-5xl">{meta.discreetByDesign.title}</h2>
            <p className="mt-8 text-lg leading-[1.9] text-offwhite/70 md:text-xl">
              <RichTextParts parts={copy.discreetByDesign} className={HOMEPAGE_LINK_CLASS} />
              {premiumKeywordTail("premiumDiscreet")}
            </p>
          </motion.div>
        </div>
      </section>

      {/* 4 — Image left, VIP copy right */}
      <section className="border-y border-white/10 bg-black py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:px-10 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="relative order-2 lg:order-1"
          >
            <img
              src={meta.vipInternational.image}
              alt={meta.vipInternational.imageAlt}
              width={1200}
              height={900}
              loading="lazy"
              className="h-[380px] w-full object-cover md:h-[520px]"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
            <div className="absolute bottom-6 left-6 border border-gold/50 bg-black/80 px-4 py-2">
              <span className="text-[0.65rem] uppercase tracking-[0.35em] text-gold">International VIP</span>
            </div>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="order-1 lg:order-2"
          >
            <p className="mb-4 text-xs uppercase tracking-[0.4em] text-gold">{meta.vipInternational.eyebrow}</p>
            <h2 className="mb-8 font-display text-3xl leading-tight text-[#735c14] md:text-4xl lg:text-5xl">
              {meta.vipInternational.title}
            </h2>
            <p className="text-base leading-[1.85] text-offwhite/75 md:text-lg">
              <RichTextParts parts={copy.vipInternational} className={HOMEPAGE_LINK_CLASS} />
              {premiumKeywordTail("premiumVip")}
            </p>
            <WhatsAppLink
              message="Hi, I would like to book a VIP escort in Chennai"
              className="btn-gold mt-10 inline-flex"
            >
              {meta.vipInternational.cta}
            </WhatsAppLink>
          </motion.div>
        </div>
      </section>

      {/* 5 — No image: split editorial */}
      <section className="py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:px-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <p className="text-xs uppercase tracking-[0.4em] text-gold">{meta.completePrivacy.eyebrow}</p>
            <h2 className="mt-4 font-display text-3xl leading-tight text-[#735c14] md:text-5xl">
              {meta.completePrivacy.title}
            </h2>
            <div className="mt-8 h-px w-24 bg-[#8C0D5A]" />
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="border-l border-white/10 pl-0 lg:pl-12"
          >
            <p className="text-base leading-[1.9] text-offwhite/75 md:text-lg">
              <RichTextParts parts={copy.completePrivacy} className={HOMEPAGE_LINK_CLASS} />
              {premiumKeywordTail("premiumPrivacy")}
            </p>
            <ul className="mt-8 space-y-3 text-sm text-offwhite/55">
              <li className="flex items-center gap-3">
                <Eye size={16} className="shrink-0 text-gold" />
                Secure WhatsApp-only coordination
              </li>
              <li className="flex items-center gap-3">
                <Lock size={16} className="shrink-0 text-gold" />
                No stored client files or follow-up spam
              </li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* 6 — Image + overlapping stat card */}
      <section className="relative overflow-hidden bg-surface/30 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              className="relative lg:col-span-6"
            >
              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-8 overflow-hidden border border-white/15">
                  <img
                    src={meta.exceptionalModel.image}
                    alt={meta.exceptionalModel.imageAlt}
                    width={700}
                    height={900}
                    loading="lazy"
                    className="aspect-[3/4] w-full object-cover"
                  />
                </div>
                <div className="col-span-4 flex flex-col justify-end">
                  <div className="border border-gold/30 bg-black p-4 md:p-5">
                    <p className="font-display text-3xl text-gold md:text-4xl">50+</p>
                    <p className="mt-1 text-[0.65rem] uppercase tracking-[0.3em] text-white/50">International profiles</p>
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="lg:col-span-6"
            >
              <p className="text-xs uppercase tracking-[0.4em] text-gold">{meta.exceptionalModel.eyebrow}</p>
              <h2 className="mt-4 font-display text-3xl leading-tight text-[#d8c58b] md:text-4xl">
                {meta.exceptionalModel.title}
              </h2>
              <p className="mt-6 text-base leading-[1.85] text-offwhite/75 md:text-lg">
                <RichTextParts parts={copy.exceptionalModel} className={HOMEPAGE_LINK_CLASS} />
                {premiumKeywordTail("premiumModel")}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 7 — No image: bento highlights */}
      <section className="border-y border-white/10 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="max-w-2xl"
          >
            <p className="text-xs uppercase tracking-[0.4em] text-gold">{meta.personalised.eyebrow}</p>
            <h2 className="mt-4 font-display text-3xl text-[#735c14] md:text-5xl">{meta.personalised.title}</h2>
            <p className="mt-6 text-base leading-relaxed text-offwhite/75 md:text-lg">
              <RichTextParts parts={copy.personalised} className={HOMEPAGE_LINK_CLASS} />
              {premiumKeywordTail("premiumPersonalised")}
            </p>
          </motion.div>
          <div className="mt-12 grid gap-4 md:grid-cols-3 md:gap-6">
            {meta.personalised.highlights.map((item, i) => (
              <motion.article
                key={item.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                variants={fadeUp}
                transition={{ delay: i * 0.08 }}
                className="group bg-gradient-to-br from-white/[0.06] to-transparent p-8 ring-1 ring-white/10 transition-colors hover:ring-gold/40 md:p-10"
              >
                <Sparkles className="mb-4 text-gold/70" size={20} />
                <h3 className="text-xl text-offwhite md:text-2xl">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-offwhite/65">{item.desc}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 8 — CTA band (no hero image; subtle accent only on large screens) */}
      <section className="relative overflow-hidden border-t border-white/10 bg-[#0d0d0d] py-20 md:py-24">
        <div
          className="pointer-events-none absolute right-0 top-0 hidden h-full w-1/3 opacity-20 lg:block"
          aria-hidden
        >
          <img src={CHENNAI_PREMIUM_ACCENT} alt="" className="h-full w-full object-cover object-top grayscale" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d0d] via-[#0d0d0d]/90 to-transparent" />
        </div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="relative mx-auto max-w-4xl px-6 text-center md:px-10"
        >
          <p className="text-xs uppercase tracking-[0.4em] text-gold">{meta.experienceDifference.eyebrow}</p>
          <h2 className="mt-4 font-display text-3xl text-[#f1d38a] md:text-5xl">{meta.experienceDifference.title}</h2>
          <p className="mt-6 text-base leading-relaxed text-offwhite/70 md:text-lg">
            <RichTextParts parts={copy.experienceDifference} className={HOMEPAGE_LINK_CLASS} />
            {premiumKeywordTail("premiumExperience")}
          </p>
          <a href="#contact" className="btn-gold mt-10 inline-flex">
            {meta.experienceDifference.cta}
          </a>
        </motion.div>
      </section>
    </div>
  );
}
