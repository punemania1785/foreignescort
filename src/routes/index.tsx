import { createFileRoute } from "@tanstack/react-router";
import { buildPageHead } from "@/lib/openGraph";
import { HOME_PAGE_META } from "@/constants/pageMeta";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  Check,
  ArrowRight,
  Plus,
  Minus,
} from "lucide-react";
import { Footer as SiteFooter } from "@/components/Footer";
import { SiteHeader } from "@/components/SiteHeader";
import { BookTonightMarquee } from "@/components/sections/BookTonightMarquee";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SectionHeading } from "@/components/SectionHeading";
import { ChennaiLocationsSection } from "@/components/sections/ChennaiLocationsSection";
import { ChennaiHotelsSection } from "@/components/sections/ChennaiHotelsSection";
import { CityAvailabilitySection } from "@/components/sections/CityAvailabilitySection";
import { StatsSection } from "@/components/sections/StatsSection";
import { RatesSection } from "@/components/sections/RatesSection";
import { NationalitiesSection } from "@/components/sections/NationalitiesSection";
import { ModelsPortfolioSection } from "@/components/sections/ModelsPortfolioSection";
import { SafetySection } from "@/components/sections/SafetySection";
import { FeaturedCompanionSaysSection } from "@/components/sections/FeaturedCompanionSaysSection";
import { GlobalConciergeBooking } from "@/components/sections/booking/GlobalConciergeBooking";
import { ForeignArrivalBooking } from "@/components/sections/booking/ForeignArrivalBooking";
import { PassportBookingStrip } from "@/components/sections/booking/PassportBookingStrip";
import { HeroIntroSection } from "@/components/sections/HeroIntroSection";
import { IntroTextSection } from "@/components/sections/text/IntroTextSection";
import { ExperienceTextSection } from "@/components/sections/text/ExperienceTextSection";
import { PhilosophyTextSection } from "@/components/sections/text/PhilosophyTextSection";
import { RussianEscortsGuideSection } from "@/components/sections/text/RussianEscortsGuideSection";
import { HighProfileRussianSection } from "@/components/sections/text/HighProfileRussianSection";
import { CurvaceousRussianSection } from "@/components/sections/text/CurvaceousRussianSection";
import { RussianDreamPlaceSection } from "@/components/sections/text/RussianDreamPlaceSection";
import { EscortBenefitsSection } from "@/components/sections/EscortBenefitsSection";
import { ChennaiPremiumGuide } from "@/components/sections/ChennaiPremiumGuide";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { fadeUp, fadeIn } from "@/lib/section-motion";
import { SeoKeywordParagraph } from "@/components/SeoKeywordParagraph";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema";
import { HOMEPAGE_SECTION_SEO_KEYWORD } from "@/constants/seoKeywordPlacement";
import {
  BRAND,
  HERO,
  STATS,
  ABOUT,
  CATEGORIES,
  SERVICES,
  WHY_CHOOSE,
  RUNWAY_SECTION,
  EVENTS_SECTION,
  CAMPAIGN_SECTION,
  PROCESS,
  FAQ,
  TESTIMONIALS,
  CTA_BANNER,
} from "@/constants/homepage";

export const Route = createFileRoute("/")({
  head: () => {
    const seo = buildPageHead({
      title: HOME_PAGE_META.title,
      description: HOME_PAGE_META.description,
      ogTitle: HOME_PAGE_META.ogTitle,
      keywords: HOME_PAGE_META.keywords,
      path: "/",
    });
    return {
      ...seo,
      links: [
        ...seo.links,
        {
          rel: "preload",
          href: "/laptop-hero.webp",
          as: "image",
          fetchPriority: "high",
          type: "image/webp",
        },
      ],
    };
  },
  component: Index,
});

function Index() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [aboutExpanded, setAboutExpanded] = useState(false);

  return (
    <div id="home" className="min-h-screen bg-black text-white overflow-x-hidden">
      <JsonLd data={faqSchema(FAQ.map((item) => ({ question: item.q, answer: item.a })))} />
      <SiteHeader variant="overlay" anchorMode="scroll" activeLabel="Home" />

      {/* HERO — moody black, centered portrait, serif title */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-black">
        {/* Portrait — desktop / mobile different images */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="relative h-full w-full">
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="none"
              poster="/laptop-hero.webp"
              aria-hidden="true"
              className="h-full w-full object-cover object-center opacity-75 brightness-[0.82] contrast-[1.08]"
            >
              <source src="/hero-video.mp4" type="video/mp4" />
            </video>
            {/* Desktop/tablet overlays preserve the portrait while keeping the copy readable. */}
            <div className="absolute inset-0 hidden bg-gradient-to-r from-black/90 via-black/35 to-black/10 md:block" />
            <div className="absolute inset-0 hidden bg-gradient-to-t from-black/75 via-transparent to-black/25 md:block" />
            {/* Mobile overlays keep the portrait visible while protecting the copy. */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/45 to-black/5 md:hidden" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/35 md:hidden" />
          </div>
        </div>

        {/* Subtle line-art accent (right) */}
        <svg
          className="pointer-events-none absolute right-[8%] top-1/2 hidden h-[55vh] w-24 -translate-y-1/2 text-white/20 md:block lg:right-[12%]"
          viewBox="0 0 80 400"
          fill="none"
          aria-hidden
        >
          <path
            d="M40 20c0 40-28 55-28 95s28 55 28 95-28 55-28 95 28 55 28 75"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeLinecap="round"
          />
          <circle cx="40" cy="18" r="3.5" stroke="currentColor" strokeWidth="0.9" />
          <path d="M40 14V8M36 10l4-4 4 4" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>

        <div className="relative z-10 mx-auto w-full max-w-[1400px] px-6 sm:px-10 md:px-14 pt-28 pb-20">
          <motion.div
            initial={false}
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.18 } } }}
            className="max-w-xl"
          >
            <motion.div variants={fadeUp} className="mb-6">
              <Breadcrumbs items={[{ label: "Home", href: "/" }]} />
            </motion.div>
            <motion.h1
              variants={fadeUp}
              className="font-display text-[2.75rem] font-medium leading-[1.05] tracking-tight text-[#d8c58b] drop-shadow-[0_2px_18px_rgba(0,0,0,0.55)] sm:text-6xl md:text-7xl lg:text-[5.25rem]"
            >
              Foreign Escorts in Chennai, Bangalore & Pune
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="mt-5 max-w-md font-display text-base font-normal leading-snug text-white/45 sm:text-lg md:mt-6 md:text-xl"
            >
              {HERO.headline}
            </motion.p>
          </motion.div>
        </div>
      </section>

      <HeroIntroSection />

      {/* STATS */}
      <StatsSection />

      {/* ABOUT — image left, text right */}
      <section id="about" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="relative">
            <div className="absolute -inset-3 border border-gold/40 pointer-events-none" />
            <img
              src={ABOUT.image}
              alt="Foreign escorts services in Chennai"
              width={1200}
              height={1024}
              loading="lazy"
              className="relative w-full h-[500px] md:h-[600px] object-cover"
            />
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <p className="text-gold text-xs uppercase tracking-[0.4em] mb-4">{ABOUT.eyebrow}</p>
            <h2 className="text-4xl md:text-5xl mb-8 leading-tight text-[#735c14]">{ABOUT.title}</h2>
            <SeoKeywordParagraph
              className="text-offwhite/75 leading-relaxed mb-5"
              text={ABOUT.body[0]}
              keyword={HOMEPAGE_SECTION_SEO_KEYWORD.about}
            />
            {aboutExpanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="overflow-hidden"
              >
                {ABOUT.body.slice(1).map((p, i) => (
                  <p key={i} className="text-offwhite/75 leading-relaxed mb-5">{p}</p>
                ))}
              </motion.div>
            )}
            <button
              type="button"
              onClick={() => setAboutExpanded((expanded) => !expanded)}
              aria-expanded={aboutExpanded}
              className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-gold transition-colors hover:text-gold-soft"
            >
              {aboutExpanded ? "Show Less" : "Learn More"}
            </button>
            <ul className="mt-8 space-y-4">
              {ABOUT.points.map((pt) => (
                <li key={pt} className="flex items-start gap-3">
                  <Check size={18} className="text-gold mt-1 shrink-0" />
                  <span className="text-offwhite">{pt}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>



      <ModelsPortfolioSection />

      <ChennaiLocationsSection />

      <IntroTextSection />

      <RussianEscortsGuideSection />

      <HighProfileRussianSection />

      <CurvaceousRussianSection />

      <RussianDreamPlaceSection />

      <ChennaiHotelsSection />

      <ChennaiPremiumGuide />

      <CityAvailabilitySection />

      <RatesSection />

      <ExperienceTextSection />

      {/* CATEGORIES */}
      <section className="py-24 md:py-32 bg-surface/40 border-y border-[color:var(--border)]">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <SectionHeading eyebrow="Our Services" title="VIP escorts for discreet companionship" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {CATEGORIES.map((c, i) => (
              <motion.a
                href="#contact"
                key={c.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeUp}
                transition={{ delay: i * 0.08 }}
                className="group relative aspect-[3/4] overflow-hidden border border-[color:var(--border)] hover:border-gold transition-colors"
              >
                <img
                  src={c.image}
                  alt={c.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                  <h3 className="text-2xl md:text-3xl text-gold mb-1">{c.title}</h3>
                  <p className="text-xs md:text-sm text-offwhite/80">{c.desc}</p>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      <GlobalConciergeBooking />

      {/* ESCORT BENEFITS */}
      <EscortBenefitsSection />

      <NationalitiesSection />

      <ForeignArrivalBooking />

      {/* RUNWAY — text left / image right */}
      <ImageTextSection data={RUNWAY_SECTION} reverse={false} seoKeyword={HOMEPAGE_SECTION_SEO_KEYWORD.runway} />

      {/* WHY CHOOSE US */}
      <section className="py-24 md:py-32 bg-surface/40 border-y border-[color:var(--border)]">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <SectionHeading eyebrow="Why Us" title="Why Clients Choose Our Foreign Escorts" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-12">
            {WHY_CHOOSE.map((item, i) => (
              <motion.div
                key={item.n}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeUp}
                transition={{ delay: (i % 2) * 0.1 }}
                className="grid grid-cols-[auto_minmax(0,1fr)] gap-6 items-start"
              >
                <div className="font-display italic text-5xl text-gold/60 shrink-0 leading-none">
                  {item.n}
                </div>
                <div className="min-w-0">
                  <h3 className="text-2xl md:text-3xl text-offwhite mb-3">{item.title}</h3>
                  {i === 0 ? (
                    <SeoKeywordParagraph
                      className="text-offwhite/70 leading-relaxed"
                      text={item.desc}
                      keyword={HOMEPAGE_SECTION_SEO_KEYWORD.whyChoose0}
                    />
                  ) : (
                    <p className="text-offwhite/70 leading-relaxed">{item.desc}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>



      <PhilosophyTextSection />

      {/* EVENTS — image left / text right */}
      <ImageTextSection data={EVENTS_SECTION} reverse={true} />

      <PassportBookingStrip />

      {/* SERVICES */}
      <section id="services" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <SectionHeading eyebrow="Services" title="Foreign Escorts Services in Chennai" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
            {SERVICES.map((s, i) => (
              <motion.div
                key={s.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeUp}
                transition={{ delay: i * 0.12 }}
                className="p-8 md:p-10 border border-[color:var(--border)] bg-surface hover:border-gold transition-colors"
              >
                <div className="text-gold text-3xl mb-6 font-display">✦</div>
                <h3 className="text-2xl md:text-3xl text-offwhite mb-4">{s.title}</h3>
                {i === 0 ? (
                  <SeoKeywordParagraph
                    className="text-offwhite/70 leading-relaxed"
                    text={s.description}
                    keyword={HOMEPAGE_SECTION_SEO_KEYWORD.servicesCol0}
                  />
                ) : (
                  <p className="text-offwhite/70 leading-relaxed">{s.description}</p>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CAMPAIGN — text left / image right */}
      <ImageTextSection data={CAMPAIGN_SECTION} reverse={false} />

      {/* PROCESS */}
      <section className="py-24 md:py-32 bg-surface/40 border-y border-[color:var(--border)]">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <SectionHeading eyebrow="How It Works" title="How to Book a Foreign Escort" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6">
            {PROCESS.map((p, i) => (
              <motion.div
                key={p.n}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeUp}
                transition={{ delay: i * 0.1 }}
                className="relative pt-6"
              >
                <div className="text-xs uppercase tracking-[0.3em] text-gold mb-4">Step {p.n}</div>
                <h3 className="text-2xl md:text-3xl text-offwhite mb-3">{p.title}</h3>
                <p className="text-offwhite/70 leading-relaxed">{p.desc}</p>
                {i < PROCESS.length - 1 && (
                  <ArrowRight className="hidden lg:block absolute -right-3 top-8 text-gold/40" size={20} />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <SafetySection />

      <FeaturedCompanionSaysSection />

      {/* TESTIMONIALS */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <SectionHeading eyebrow="Reviews" title="What Our Clients Say" />
          <div className="testimonial-marquee" aria-label="Client testimonials">
            <div className="testimonial-marquee-track">
              {[0, 1].map((set) => (
                <div className="testimonial-marquee-group" key={set} aria-hidden={set === 1}>
                  {TESTIMONIALS.map((t, i) => (
                    <motion.figure
                      key={`${set}-${i}`}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: "-50px" }}
                      variants={fadeUp}
                      className="testimonial-marquee-card border border-[color:var(--border)] bg-surface p-8 md:p-10"
                    >
                      <div className="mb-4 font-display text-6xl leading-none italic text-gold">&quot;</div>
                      <blockquote className="mb-6 font-display text-lg leading-relaxed italic text-offwhite md:text-xl">
                        {t.quote}
                      </blockquote>
                      <figcaption className="text-xs uppercase tracking-[0.25em] text-gold">— {t.author}</figcaption>
                    </motion.figure>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <BookTonightMarquee />

      {/* FAQ */}
      <section className="py-24 md:py-32 bg-surface/40 border-y border-[color:var(--border)]">
        <div className="max-w-3xl mx-auto px-6 md:px-10">
          <SectionHeading eyebrow="FAQ" title="Foreign Escorts — Common Questions" />
          <div className="divide-y divide-[color:var(--border)] border-y border-[color:var(--border)]">
            {FAQ.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={f.q}>
                  <button
                    onClick={() => setOpenFaq(open ? null : i)}
                    className="w-full flex items-center justify-between py-6 text-left group"
                  >
                    <span className="text-lg md:text-xl text-offwhite pr-4 group-hover:text-gold transition-colors">
                      {f.q}
                    </span>
                    <span className="text-gold shrink-0">
                      {open ? <Minus size={20} /> : <Plus size={20} />}
                    </span>
                  </button>
                  <div className={`pb-6 pr-10 text-offwhite/70 leading-relaxed ${open ? "" : "hidden"}`}>
                    {i === 0 ? (
                      <SeoKeywordParagraph as="span" text={f.a} keyword={HOMEPAGE_SECTION_SEO_KEYWORD.faq0} />
                    ) : (
                      f.a
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section id="contact" className="relative py-24 md:py-32 overflow-hidden bg-black border-t border-white/15">
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 30%, #fff 1px, transparent 1px), radial-gradient(circle at 70% 60%, #fff 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="relative z-10 max-w-4xl mx-auto px-6 md:px-10 text-center"
        >
          <h2 className="font-display text-4xl md:text-6xl text-[#735c14] mb-6">{CTA_BANNER.headline}</h2>
          <p className="text-white/50 text-lg mb-10 tracking-wide">{CTA_BANNER.subtext}</p>
          <WhatsAppLink
            message="Hi, I would like to reserve a foreign companion in Chennai"
            className="inline-flex items-center justify-center px-10 py-4 bg-white text-black uppercase tracking-[0.25em] text-sm font-semibold hover:bg-white/85 transition-all"
          >
            {CTA_BANNER.button}
          </WhatsAppLink>
        </motion.div>
      </section>

      <SiteFooter />
    </div>
  );
}

/* ---------- Reusable sub-components ---------- */

function ImageTextSection({
  data,
  reverse,
  seoKeyword,
}: {
  data:
    | { eyebrow: string; title: string; body: string; cta: string; image: string }
    | {
        eyebrow: string;
        title: string;
        paragraphs: string[];
        learnMoreLabel?: string;
        cta: string;
        image: string;
      };
  reverse: boolean;
  seoKeyword?: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const hasExpandableCopy = "paragraphs" in data && data.paragraphs.length > 2;

  return (
    <section className="py-24 md:py-32">
      <div className={`max-w-7xl mx-auto px-6 md:px-10 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${reverse ? "" : ""}`}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className={`relative ${reverse ? "lg:order-1" : "lg:order-2"}`}
        >
          <div className="absolute -inset-3 border border-gold/40 pointer-events-none" />
          <img
            src={data.image}
            alt={data.title}
            width={1200}
            height={1024}
            loading="lazy"
            className="relative w-full h-[420px] md:h-[560px] object-cover"
          />
        </motion.div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className={reverse ? "lg:order-2" : "lg:order-1"}
        >
          <p className="text-gold text-xs uppercase tracking-[0.4em] mb-4">{data.eyebrow}</p>
          <h2 className="text-4xl md:text-5xl mb-8 leading-tight text-[#735c14]">{data.title}</h2>

          {hasExpandableCopy ? (
            <div className="space-y-5 text-offwhite/75 leading-relaxed text-base md:text-lg">
              {data.paragraphs.slice(0, 2).map((paragraph, pi) => (
                <p key={paragraph.slice(0, 48)}>
                  {seoKeyword && pi === 0 ? (
                    <SeoKeywordParagraph as="span" text={paragraph} keyword={seoKeyword} />
                  ) : (
                    paragraph
                  )}
                </p>
              ))}
              {!expanded ? (
                <button
                  type="button"
                  onClick={() => setExpanded(true)}
                  className="mt-2 inline-flex items-center justify-center border border-[#c9a96e] bg-[#c9a96e]/10 px-8 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#e0a100] transition-colors hover:bg-[#c9a96e]/20"
                >
                  {data.learnMoreLabel ?? "Learn more"}
                </button>
              ) : (
                data.paragraphs.slice(2).map((paragraph) => (
                  <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                ))
              )}
            </div>
          ) : (
            <p className="text-offwhite/75 leading-relaxed mb-10 text-base md:text-lg">
              {"body" in data ? data.body : null}
            </p>
          )}

          <WhatsAppLink
            message="Hi, I would like to reserve a foreign companion in Chennai"
            className={`btn-gold-outline ${hasExpandableCopy ? "mt-10 inline-flex" : "inline-flex"}`}
          >
            {data.cta}
          </WhatsAppLink>
        </motion.div>
      </div>
    </section>
  );
}
