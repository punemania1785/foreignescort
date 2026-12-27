import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { BookTonightMarquee } from "@/components/sections/BookTonightMarquee";
import { FOOTER } from "@/constants/homepage";
import { HOTELS } from "@/constants/hotels";
import {
  ABOUT_CATEGORIES,
  ABOUT_COMPANIONS,
  ABOUT_DESK,
  ABOUT_EVENTS,
  ABOUT_EXPERIENCE,
  ABOUT_FAQ,
  ABOUT_HERO,
  ABOUT_HOTELS,
  ABOUT_IMAGES,
  ABOUT_LIMITED,
  ABOUT_LOCATIONS,
  ABOUT_PHILOSOPHY,
  ABOUT_PROCESS,
  ABOUT_PROMISE,
  ABOUT_ROSTER,
  ABOUT_STANDARD,
  ABOUT_VIP,
  ABOUT_WHY_CARDS,
  ABOUT_WHY_CLOSING,
  ABOUT_WHY_INTRO,
} from "@/constants/aboutPage";
import { fadeUp } from "@/lib/section-motion";
import { buildPageHead } from "@/lib/openGraph";
import { ABOUT_PAGE_META } from "@/constants/pageMeta";
import { ABOUT_PAGE_SEO_KEYWORD } from "@/constants/seoKeywordPlacement";
import { SeoKeywordParagraph } from "@/components/SeoKeywordParagraph";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema";

export const Route = createFileRoute("/about")({
  head: () =>
    buildPageHead({
      title: ABOUT_PAGE_META.title,
      description: ABOUT_PAGE_META.description,
      keywords: ABOUT_PAGE_META.keywords,
      path: "/about",
    }),
  component: AboutPage,
});

const CHENNAI_AREAS = [
  { name: "T Nagar", href: "/t-nagar-russian-escorts" },
  { name: "OMR", href: "/omr-russian-escorts" },
  { name: "Anna Nagar", href: "/anna-nagar-russian-escorts" },
  { name: "Nungambakkam", href: "/nungambakkam-russian-escorts" },
  { name: "Adyar", href: "/adyar-russian-escorts" },
  { name: "ECR", href: "/ecr-russian-escorts" },
  { name: "Mylapore", href: "/mylapore-russian-escorts" },
  { name: "Besant Nagar", href: "/besant-nagar-russian-escorts" },
  { name: "Alwarpet", href: "/alwarpet-russian-escorts" },
  { name: "Guindy", href: "/guindy-russian-escorts" },
  { name: "Velachery", href: "/velachery-russian-escorts" },
  { name: "Porur", href: "/porur-russian-escorts" },
];

const focus =
  "cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c9a96e]";

const SEO_IMAGE_ALTS = [
  "female escorts in chennai",
  "foreign escorts",
  "russian escorts in bangalore",
  "russian escorts in chennai",
] as const;

function seoImageAlt(index: number) {
  return SEO_IMAGE_ALTS[index % SEO_IMAGE_ALTS.length];
}

function AboutPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const reveal = {
    initial: "hidden" as const,
    whileInView: "visible" as const,
    viewport: { once: true, margin: "-40px" },
    variants: fadeUp,
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-black text-white selection:bg-[#c9a96e] selection:text-black">
      <JsonLd data={faqSchema(ABOUT_FAQ.map((item) => ({ question: item.q, answer: item.a })))} />
      <SiteHeader tone="beige" variant="solid" activeLabel="About" showActions />

      <main>
        {/* SECTION 1 — Hero */}
        <section className="bg-[#f3eee6] text-[#1c1915]">
          <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-6 pb-16 pt-28 sm:px-10 md:px-14 md:pb-24 md:pt-36 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <nav aria-label="Breadcrumb" className="text-xs uppercase tracking-[0.28em] text-[#6b4f2a]">
                <a href="/" className={`${focus} hover:text-[#1c1915]`}>
                  Home
                </a>
                <span className="mx-2 text-[#1c1915]/35" aria-hidden>
                  /
                </span>
                <span>About</span>
              </nav>
              <p className="mt-8 text-xs uppercase tracking-[0.42em] text-[#6b4f2a]">{ABOUT_HERO.eyebrow}</p>
              <h1 className="mt-4 max-w-xl font-display text-5xl leading-[0.95] text-[#1c1915] md:text-7xl">
                {ABOUT_HERO.title}
              </h1>
              <div className="mt-6 max-w-xl space-y-4 text-base leading-relaxed text-[#3d342b] md:text-lg">
                {ABOUT_HERO.paragraphs.map((paragraph, index) => (
                  <p key={paragraph.slice(0, 48)}>
                    {index === 0 ? (
                      <SeoKeywordParagraph as="span" text={paragraph} keyword={ABOUT_PAGE_SEO_KEYWORD} />
                    ) : (
                      paragraph
                    )}
                  </p>
                ))}
              </div>
              <ul className="mt-8 flex flex-wrap gap-2">
                {ABOUT_HERO.badges.map((point) => (
                  <li
                    key={point}
                    className="border border-[#1c1915]/15 bg-[#faf7f2] px-3 py-2 text-xs uppercase tracking-[0.16em] text-[#3d342b]"
                  >
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={FOOTER.contact.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 bg-[#1c1915] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#f3eee6] transition-colors hover:bg-[#2a241c] ${focus}`}
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  Speak with the desk
                </a>
                <a
                  href="/#portfolio"
                  className={`inline-flex items-center gap-2 border border-[#1c1915]/30 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#1c1915] transition-colors hover:border-[#1c1915] hover:bg-[#1c1915] hover:text-[#f3eee6] ${focus}`}
                >
                  View companions
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>

            <figure>
              <div className="overflow-hidden bg-[#e7dfd2] p-3 shadow-[0_30px_80px_-40px_rgba(28,25,21,0.45)]">
                <img
                  src={ABOUT_IMAGES.hero}
                  alt={seoImageAlt(0)}
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <figcaption className="mt-4 flex items-center justify-between text-[0.68rem] uppercase tracking-[0.28em] text-[#6b4f2a]">
                <span>Est. 2020</span>
                <span>Chennai · Bangalore · Pune</span>
              </figcaption>
            </figure>
          </div>
        </section>

        <AboutImageSection
          eyebrow={ABOUT_DESK.eyebrow}
          title={ABOUT_DESK.title}
          paragraphs={ABOUT_DESK.paragraphs}
          image={ABOUT_IMAGES.desk}
          imageAlt={seoImageAlt(1)}
          reverse={false}
          tone="dark"
        />
        <AboutImageSection
          eyebrow={ABOUT_COMPANIONS.eyebrow}
          title={ABOUT_COMPANIONS.title}
          paragraphs={ABOUT_COMPANIONS.paragraphs}
          image={ABOUT_IMAGES.companions}
          imageAlt={seoImageAlt(2)}
          reverse
          tone="elevated"
        />
        <AboutImageSection
          eyebrow={ABOUT_PROMISE.eyebrow}
          title={ABOUT_PROMISE.title}
          paragraphs={ABOUT_PROMISE.paragraphs}
          image={ABOUT_IMAGES.promise}
          imageAlt={seoImageAlt(3)}
          reverse={false}
          tone="dark"
        />

        {/* SECTION 2 — The standard */}
        <section className="border-b border-white/10 bg-black">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:px-10 md:py-28 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <motion.div {...reveal}>
              <p className="text-xs uppercase tracking-[0.4em] text-[#c9a96e]">{ABOUT_STANDARD.eyebrow}</p>
              <h2 className="mt-4 font-display text-4xl leading-tight text-white md:text-6xl">{ABOUT_STANDARD.title}</h2>
            </motion.div>
            <motion.div {...reveal} className="space-y-6 text-base leading-relaxed text-white/70 md:text-lg">
              <p className="font-display text-2xl leading-snug text-white md:text-3xl">{ABOUT_STANDARD.lead}</p>
              {ABOUT_STANDARD.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
              <p>
                Explore verified{" "}
                <a href="/" className={`font-medium text-[#c9a96e] underline-offset-4 hover:underline ${focus}`}>
                  foreign escorts
                </a>{" "}
                in Chennai, Bangalore, and Pune on our homepage — same desk, same discretion.
              </p>
            </motion.div>
          </div>
        </section>

        {/* SECTION 3 — The roster */}
        <section className="bg-[#0a0a0a]">
          <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.4em] text-white/45">{ABOUT_ROSTER.eyebrow}</p>
              <h2 className="mt-4 font-display text-4xl text-white md:text-5xl">{ABOUT_ROSTER.title}</h2>
              <p className="mt-5 text-base leading-relaxed text-white/65">
                {ABOUT_ROSTER.intro}{" "}
                <a
                  href="/"
                  className={`font-medium text-[#c9a96e] underline-offset-4 hover:underline ${focus}`}
                >
                  Visit our homepage
                </a>{" "}
                to browse the roster and book tonight.
              </p>
            </div>
            <ul className="mt-14 grid gap-6 sm:grid-cols-3 sm:items-start">
              {ABOUT_ROSTER.cards.map((card, index) => (
                <li key={card.label} className={index === 1 ? "sm:mt-10" : ""}>
                  <article className="border border-white/10 bg-black p-3">
                    <img
                      src={ABOUT_IMAGES.roster[index]}
                      alt={seoImageAlt(4 + index)}
                      className="aspect-[3/4] w-full object-cover"
                    />
                    <div className="px-1 pb-1 pt-4">
                      <div className="flex items-end justify-between gap-3">
                        <div>
                          <h3 className="font-display text-2xl text-white">{card.label}</h3>
                          <p className="mt-1 text-xs uppercase tracking-[0.22em] text-white/45">{card.detail}</p>
                        </div>
                        <span className="font-display text-3xl text-[#c9a96e]">0{index + 1}</span>
                      </div>
                      <p className="mt-4 text-sm leading-relaxed text-white/60">{card.body}</p>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
            <p className="mt-10 max-w-2xl text-base leading-relaxed text-white/65">{ABOUT_ROSTER.closing}</p>
          </div>
        </section>

        {/* SECTION 4 — Why the list stays limited */}
        <section className="border-y border-white/10">
          <div className="mx-auto max-w-3xl px-6 py-20 md:px-10 md:py-24">
            <h2 className="font-display text-3xl text-white md:text-4xl">{ABOUT_LIMITED.title}</h2>
            <div className="mt-5 space-y-5 text-base leading-relaxed text-white/70 md:text-lg">
              {ABOUT_LIMITED.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>

        {/* BONUS — Philosophy (image + content) */}
        <section className="border-b border-white/10 bg-black">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 md:px-10 md:py-28 lg:grid-cols-2 lg:gap-16">
            <motion.div {...reveal} className="lg:order-2">
              <div className="border border-[#c9a96e]/25 p-2">
                <img
                  src={ABOUT_IMAGES.philosophy}
                  alt={seoImageAlt(7)}
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            </motion.div>
            <motion.div {...reveal} className="lg:order-1">
              <p className="text-xs uppercase tracking-[0.4em] text-[#c9a96e]">{ABOUT_PHILOSOPHY.eyebrow}</p>
              <h2 className="mt-4 font-display text-4xl text-white md:text-5xl">{ABOUT_PHILOSOPHY.title}</h2>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-white/70">
                {ABOUT_PHILOSOPHY.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* BONUS — The experience */}
        <section className="border-b border-white/10 bg-[#0a0a0a]">
          <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
            <motion.div {...reveal} className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.4em] text-white/45">{ABOUT_EXPERIENCE.eyebrow}</p>
              <h2 className="mt-4 font-display text-4xl text-white md:text-5xl">{ABOUT_EXPERIENCE.title}</h2>
            </motion.div>
            <ul className="mt-14 grid gap-6 md:grid-cols-3">
              {ABOUT_EXPERIENCE.steps.map((step, index) => (
                <motion.li
                  key={step.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-40px" }}
                  variants={fadeUp}
                  transition={{ delay: index * 0.08 }}
                  className="border border-white/10 border-l-[#c9a96e] bg-black p-6 md:p-8"
                >
                  <span className="font-display text-3xl text-[#c9a96e]/80">0{index + 1}</span>
                  <h3 className="mt-4 font-display text-2xl text-white">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65 md:text-base">{step.body}</p>
                </motion.li>
              ))}
            </ul>
          </div>
        </section>

        {/* BONUS — VIP international packages */}
        <section className="border-b border-white/10 bg-black">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 md:px-10 md:py-28 lg:grid-cols-2 lg:gap-16">
            <motion.div {...reveal}>
              <div className="border border-white/10 p-2">
                <img
                  src={ABOUT_IMAGES.vip}
                  alt={seoImageAlt(8)}
                  className="aspect-[5/4] w-full object-cover"
                />
              </div>
            </motion.div>
            <motion.div {...reveal}>
              <p className="text-xs uppercase tracking-[0.4em] text-[#c9a96e]">{ABOUT_VIP.eyebrow}</p>
              <h2 className="mt-4 font-display text-3xl leading-tight text-white md:text-4xl">{ABOUT_VIP.title}</h2>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-white/70">
                {ABOUT_VIP.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>
              <a
                href={FOOTER.contact.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn-gold mt-8 inline-flex items-center gap-2 ${focus}`}
              >
                <MessageCircle size={16} aria-hidden="true" />
                Contact international concierge
              </a>
            </motion.div>
          </div>
        </section>

        {/* SECTION 5 — Why choose */}
        <section className="relative overflow-hidden border-y border-white/10 bg-black">
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c9a96e]/25 blur-[90px]"
            aria-hidden
          />
          <div className="relative mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24">
            <h2 className="text-center font-sans text-3xl font-semibold tracking-tight text-white md:text-5xl">
              Why Choose Our Escort Service in{" "}
              <span className="text-[#e0a100]">Chennai</span>,{" "}
              <span className="text-[#e0a100]">Bangalore</span> &{" "}
              <span className="text-[#e0a100]">Pune</span>
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-center text-sm leading-relaxed text-white/80 md:text-base">
              {ABOUT_WHY_INTRO}
            </p>

            <div className="mt-12 grid items-start gap-4 lg:grid-cols-[1fr_minmax(220px,320px)_1fr] lg:gap-6">
              <ul className="order-2 grid gap-4 lg:order-1">
                {ABOUT_WHY_CARDS.slice(0, 3).map((card) => (
                  <li key={card.title}>
                    <div className="border border-white/10 border-b-[#c9a96e] bg-[#141414] px-4 py-4">
                      <div className="flex items-start gap-3">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-dashed border-[#e0a100] text-[#e0a100]">
                          <card.icon size={18} strokeWidth={1.75} aria-hidden="true" />
                        </span>
                        <div>
                          <span className="font-sans text-sm font-semibold text-[#e0a100] md:text-base">{card.title}</span>
                          <p className="mt-2 text-xs leading-relaxed text-white/60 md:text-sm">{card.desc}</p>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <figure className="relative order-1 mx-auto w-full max-w-xs lg:order-2">
                <img
                  src={ABOUT_IMAGES.whyChoose}
                  alt={seoImageAlt(9)}
                  className="relative z-10 mx-auto aspect-[3/4] w-full object-cover object-top"
                />
              </figure>

              <ul className="order-3 grid gap-4">
                {ABOUT_WHY_CARDS.slice(3).map((card) => (
                  <li key={card.title}>
                    <div className="border border-white/10 border-b-[#c9a96e] bg-[#141414] px-4 py-4">
                      <div className="flex items-start gap-3">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-dashed border-[#e0a100] text-[#e0a100]">
                          <card.icon size={18} strokeWidth={1.75} aria-hidden="true" />
                        </span>
                        <div>
                          <span className="font-sans text-sm font-semibold text-[#e0a100] md:text-base">{card.title}</span>
                          <p className="mt-2 text-xs leading-relaxed text-white/60 md:text-sm">{card.desc}</p>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-white/70 md:text-base">
              {ABOUT_WHY_CLOSING}
            </p>
          </div>
        </section>

        {/* SECTION 6 — Booking process */}
        <section className="bg-black">
          <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.4em] text-[#c9a96e]">Booking</p>
              <h2 className="mt-4 font-display text-4xl text-white md:text-5xl">From enquiry to arrival.</h2>
            </div>
            <ol className="mt-14 grid gap-px bg-white/10 md:grid-cols-4">
              {ABOUT_PROCESS.map((step) => (
                <li key={step.n} className="bg-black p-6 md:p-8">
                  <p className="font-display text-4xl text-[#c9a96e]">{step.n}</p>
                  <h3 className="mt-6 font-display text-2xl text-white">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">{step.desc}</p>
                </li>
              ))}
            </ol>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-white/65">
              Four steps. Zero hassle. Complete discretion from start to finish.
            </p>
          </div>
        </section>

        {/* SECTION 7 — Events & social */}
        <section className="border-t border-white/10 bg-[#0a0a0a]">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 md:px-10 md:py-28 lg:grid-cols-2 lg:gap-16">
            <img
              src={ABOUT_IMAGES.events}
              alt={seoImageAlt(10)}
              className="aspect-[5/4] w-full object-cover"
            />
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-white/45">{ABOUT_EVENTS.eyebrow}</p>
              <h2 className="mt-4 font-display text-4xl text-white md:text-5xl">{ABOUT_EVENTS.title}</h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-white/70">
                {ABOUT_EVENTS.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>
              <a
                href={FOOTER.contact.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn-gold mt-8 inline-flex items-center gap-2 ${focus}`}
              >
                <MessageCircle size={16} aria-hidden="true" />
                {ABOUT_EVENTS.cta}
              </a>
            </div>
          </div>
        </section>

        {/* SECTION 8 — Categories */}
        <section className="border-t border-white/10 bg-[#070707]">
          <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
            <motion.div {...reveal} className="mx-auto max-w-2xl text-center">
              <p className="text-xs uppercase tracking-[0.4em] text-[#c9a96e]">Available now</p>
              <h2 className="mt-4 font-display text-4xl text-white md:text-5xl">Categories</h2>
              <p className="mt-4 text-sm leading-relaxed text-white/65 md:text-base">
                Four ways the desk is booked. Small cards, same standard — pick the shape of the evening and we match a
                companion to it.
              </p>
            </motion.div>

            <ul className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
              {ABOUT_CATEGORIES.map((category, index) => (
                <motion.li
                  key={category.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-40px" }}
                  variants={fadeUp}
                  transition={{ delay: index * 0.07 }}
                >
                  <a href="/#portfolio" className={`about-category-card group block ${focus}`}>
                    <div className="about-category-card__light" aria-hidden />
                    <div className="about-category-card__image-wrap">
                      <img
                        src={category.image}
                        alt={seoImageAlt(11 + index)}
                        loading="lazy"
                        className="about-category-card__image"
                      />
                      <div className="about-category-card__overlay" aria-hidden />
                      <span className="about-category-card__index">0{index + 1}</span>
                    </div>
                    <div className="about-category-card__body">
                      <h3 className="font-display text-lg leading-tight text-white transition-colors duration-300 group-hover:text-[#e0a100] md:text-xl">
                        {category.title}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-[0.68rem] leading-relaxed text-white/55 md:text-xs">
                        {category.desc}
                      </p>
                      <span className="about-category-card__cta">
                        View roster
                        <ArrowUpRight size={12} aria-hidden="true" />
                      </span>
                    </div>
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>
        </section>

        {/* SECTION 9 — Locations */}
        <section className="border-t border-white/10 bg-[#0a0a0a]">
          <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.4em] text-white/45">{ABOUT_LOCATIONS.eyebrow}</p>
              <h2 className="mt-4 font-display text-4xl text-white md:text-5xl">{ABOUT_LOCATIONS.title}</h2>
              <p className="mt-4 text-sm leading-relaxed text-white/65 md:text-base">{ABOUT_LOCATIONS.intro}</p>
            </div>
            <ul className="mt-12 grid gap-6 md:grid-cols-3">
              {ABOUT_LOCATIONS.cities.map((city) => (
                <li key={city.name}>
                  <a
                    href={city.href}
                    className={`flex h-full flex-col border border-[#c9a96e]/40 p-6 transition-colors hover:border-[#c9a96e] ${focus}`}
                  >
                    <span className="font-display text-3xl text-white">{city.name}</span>
                    <span className="mt-1 text-xs uppercase tracking-[0.22em] text-[#c9a96e]">{city.note}</span>
                    <p className="mt-4 text-sm leading-relaxed text-white/60">{city.areas}</p>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-8 max-w-3xl text-sm leading-relaxed text-white/60 md:text-base">{ABOUT_LOCATIONS.closing}</p>
            <p className="mt-10 text-xs uppercase tracking-[0.28em] text-white/45">Chennai neighbourhoods</p>
            <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {CHENNAI_AREAS.map((area) => (
                <li key={area.name}>
                  <a
                    href={area.href}
                    className={`flex items-center justify-between gap-2 border border-white/10 px-4 py-3 text-sm text-white/80 transition-colors hover:border-[#c9a96e]/50 hover:text-white ${focus}`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <MapPin size={14} className="shrink-0 text-[#c9a96e]" aria-hidden="true" />
                      {area.name}
                    </span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* SECTION 10 — Hotels */}
        <section className="border-t border-white/10">
          <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.4em] text-white/45">{ABOUT_HOTELS.eyebrow}</p>
              <h2 className="mt-4 font-display text-4xl text-white md:text-5xl">{ABOUT_HOTELS.title}</h2>
              <p className="mt-4 text-sm leading-relaxed text-white/65 md:text-base">{ABOUT_HOTELS.intro}</p>
            </div>
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {HOTELS.map((hotel, index) => {
                const light = (["sweep", "glow", "sheen", "trace"] as const)[index % 4];
                return (
                  <li key={hotel.slug}>
                    <a
                      href={`/${hotel.slug}`}
                      className={`about-hotel-card about-hotel-card--${light} ${focus}`}
                      style={{ ["--light-delay" as string]: `${index * 0.28}s` }}
                    >
                      <span className="about-hotel-card__light" aria-hidden="true" />
                      <span className="text-[0.65rem] uppercase tracking-[0.28em] text-[#c9a96e]">{hotel.area}</span>
                      <span className="mt-4 flex items-end justify-between gap-3">
                        <h3 className="font-display text-2xl leading-tight text-white md:text-3xl">{hotel.shortName}</h3>
                        <ArrowUpRight size={16} className="shrink-0 text-[#c9a96e]" aria-hidden="true" />
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
            <p className="mt-10 max-w-3xl text-sm leading-relaxed text-white/65 md:text-base">{ABOUT_HOTELS.footer}</p>
          </div>
        </section>

        {/* SECTION 11 — CTA */}
        <BookTonightMarquee />

        {/* SECTION 12 — FAQ */}
        <section className="border-t border-white/10 bg-[#0a0a0a]">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:px-10 md:py-28 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-white/45">Questions</p>
              <h2 className="mt-4 font-display text-4xl text-white md:text-5xl">Before you write.</h2>
            </div>
            <div className="border-t border-white/15">
              {ABOUT_FAQ.map((item, index) => {
                const open = openFaq === index;
                return (
                  <div key={item.q} className="border-b border-white/15">
                    <h3>
                      <button
                        type="button"
                        className={`flex w-full items-center justify-between gap-6 py-5 text-left font-display text-2xl text-white ${focus}`}
                        aria-expanded={open}
                        onClick={() => setOpenFaq(open ? null : index)}
                      >
                        {item.q}
                        <ChevronDown
                          size={18}
                          className={`shrink-0 text-[#c9a96e] transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>
                    <p className={`pb-5 text-sm leading-relaxed text-white/70 md:text-base ${open ? "" : "hidden"}`}>{item.a}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

type AboutImageSectionProps = {
  eyebrow: string;
  title: string;
  paragraphs: readonly string[];
  image: string;
  imageAlt: string;
  reverse?: boolean;
  tone?: "dark" | "elevated";
};

function AboutImageSection({
  eyebrow,
  title,
  paragraphs,
  image,
  imageAlt,
  reverse = false,
  tone = "dark",
}: AboutImageSectionProps) {
  const reveal = {
    initial: "hidden" as const,
    whileInView: "visible" as const,
    viewport: { once: true, margin: "-40px" },
    variants: fadeUp,
  };

  const bg = tone === "elevated" ? "bg-[#0a0a0a]" : "bg-black";

  return (
    <section className={`border-b border-white/10 ${bg}`}>
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 md:px-10 md:py-28 lg:grid-cols-2 lg:gap-16">
        <motion.div {...reveal} className={reverse ? "lg:order-2" : "lg:order-1"}>
          <p className="text-xs uppercase tracking-[0.4em] text-[#c9a96e]">{eyebrow}</p>
          <h2 className="mt-4 font-display text-3xl leading-tight text-white md:text-4xl lg:text-[2.65rem]">
            {title}
          </h2>
          <div className="mt-6 space-y-5 text-base leading-relaxed text-white/70">
            {paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
          </div>
        </motion.div>
        <motion.div {...reveal} className={reverse ? "lg:order-1" : "lg:order-2"}>
          <div className="border border-white/10 p-2 lg:p-3">
            <img
              src={image}
              alt={imageAlt}
              className="aspect-[4/5] w-full object-cover object-top"
              loading="lazy"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
