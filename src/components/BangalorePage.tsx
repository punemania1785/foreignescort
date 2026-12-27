import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { Footer as SiteFooter } from "@/components/Footer";
import { SiteHeader } from "@/components/SiteHeader";
import { GlobalConciergeBooking } from "@/components/sections/booking/GlobalConciergeBooking";
import { PassportBookingStrip } from "@/components/sections/booking/PassportBookingStrip";
import { BangaloreEditorialSections, BangaloreRichText } from "./sections/BangaloreEditorialSections";
import { RichTextParts, LOCATION_KEYWORD_EMPHASIS_CLASS, LOCATION_KEYWORD_HIGHLIGHT_CLASS } from "@/lib/richText";
import { BangaloreLocationsSection } from "@/components/sections/BangaloreLocationsSection";
import { BangaloreMoodRefreshSection } from "@/components/sections/BangaloreMoodRefreshSection";
import { BangaloreDinnerDatesSection } from "@/components/sections/BangaloreDinnerDatesSection";
import { PuneStandardSection } from "@/components/sections/PuneStandardSection";
import { PuneLuxuryTravelSection } from "@/components/sections/PuneLuxuryTravelSection";
import { BangalorePremiumSpotlightSections } from "@/components/sections/BangalorePremiumSpotlightSections";
import { BangaloreTajAirportSection } from "@/components/sections/BangaloreTajAirportSection";
import { BangaloreInternationalGuideSection } from "@/components/sections/BangaloreInternationalGuideSection";
import { BangaloreGirlsBureauSection } from "@/components/sections/BangaloreGirlsBureauSection";
import { BANGALORE_EDITORIAL_SECTIONS, BANGALORE_PAGE, BANGALORE_STEPS } from "@/constants/bangalore";
import { NAV_LINKS } from "@/constants/homepage";
import { fadeIn, fadeUp } from "@/lib/section-motion";
import { Breadcrumbs } from "@/components/Breadcrumbs";

type ConciergePageProps = {
    page?: typeof BANGALORE_PAGE | typeof import("@/constants/pune").PUNE_PAGE;
    steps?: typeof BANGALORE_STEPS;
    editorialSections?: typeof BANGALORE_EDITORIAL_SECTIONS;
};

const BANGALORE_LOCATIONS_NAV = "#bangalore-locations";

export function BangalorePage({ page = BANGALORE_PAGE, steps = BANGALORE_STEPS, editorialSections = BANGALORE_EDITORIAL_SECTIONS }: ConciergePageProps) {
    const isBangaloreHub = page.slug === "russian-escorts-in-bangalore";
    const isPuneHub = page.slug === "russian-escorts-in-pune";
    const headerLinks = isBangaloreHub
        ? NAV_LINKS.map((link) =>
              link.label === "Locations" ? { ...link, href: BANGALORE_LOCATIONS_NAV } : link,
          )
        : NAV_LINKS;

    return (
        <div id="home" className="min-h-screen overflow-x-hidden bg-black text-white">
            <SiteHeader
                variant="solid"
                links={headerLinks}
                pageScrollAnchors={isBangaloreHub ? [BANGALORE_LOCATIONS_NAV] : undefined}
            />

            <main>
                <section className="bangalore-hero relative overflow-hidden pt-32 md:pt-40">

                    <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 md:px-10 md:pb-28 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
                        <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.14 } } }}>
                            <motion.div variants={fadeUp} className="mb-5">
                                <Breadcrumbs
                                    items={[
                                        { label: "Home", href: "/" },
                                        { label: page.city, href: `/${page.slug}` },
                                        { label: "Russian Escorts", href: `/${page.slug}` },
                                    ]}
                                />
                            </motion.div>
                            <motion.p variants={fadeUp} className="bangalore-kicker mb-5">{page.heroEyebrow}</motion.p>
                            <motion.h1 variants={fadeUp} className="max-w-3xl font-display text-3xl leading-[0.98] text-blue-300 sm:text-4xl md:text-5xl">{page.heroTitle}</motion.h1>
                            <motion.p variants={fadeUp} className="mt-7 max-w-xl text-base leading-relaxed text-white/65 md:text-lg">
                                {"heroIntroParts" in page && page.heroIntroParts ? (
                                    <RichTextParts
                                        parts={page.heroIntroParts}
                                        className="bangalore-editorial__link"
                                        emphasisClassName={LOCATION_KEYWORD_EMPHASIS_CLASS}
                                        highlightClassName={LOCATION_KEYWORD_HIGHLIGHT_CLASS}
                                    />
                                ) : (
                                    "heroIntro" in page && page.heroIntro
                                )}
                            </motion.p>
                            <motion.div variants={fadeUp} className="mt-8 flex flex-col gap-3 sm:flex-row">
                                <WhatsAppLink
                                    message={`Hi, I would like to book a companion in ${page.city}`}
                                    className="bangalore-hero__cta inline-flex items-center justify-center gap-2"
                                >
                                    Book in {page.city} <ArrowRight size={16} />
                                </WhatsAppLink>
                                <a href="#bangalore-details" className="btn-gold-outline inline-flex items-center justify-center">Explore the page</a>
                            </motion.div>
                        </motion.div>
                        <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="bangalore-hero__portrait">
                            <img
                                src={page.heroImage}
                                alt={`Russian escorts in ${page.city}`}
                                width={900}
                                height={560}
                                decoding="async"
                                fetchPriority="high"
                                className="h-[460px] w-full object-cover sm:h-[560px]"
                            />
                            <div className="bangalore-hero__portrait-label"><span>{page.city === "Pune" ? "PNQ / 01" : "BGLR / 01"}</span><span>PRIVATE CONCIERGE</span></div>
                        </motion.div>
                    </div>
                </section>

                {isBangaloreHub && <BangaloreInternationalGuideSection />}

                {isBangaloreHub && <BangaloreGirlsBureauSection />}

                <section id="bangalore-details" className="bangalore-intro border-b border-white/10 py-20 md:py-28"><div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:px-10"><div><p className="bangalore-kicker mb-4">{page.city} private concierge</p><h2 className="font-display text-4xl leading-tight text-blue-500 md:text-6xl">{page.introTitle}</h2></div><div className="max-w-2xl space-y-5 text-base leading-relaxed text-white/65 md:text-lg">{page.introBody.map((paragraph, index) => <p key={index}><BangaloreRichText parts={paragraph} /></p>)}</div></div></section>

                {page.sections.map((section, index) => <section key={section.title} className="bangalore-story border-b border-white/10 py-20 md:py-28"><div className={`mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20 lg:px-10 ${index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}><motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="bangalore-story__image relative"><img src={section.image} alt={section.title} className="h-[400px] w-full object-cover md:h-[540px]" loading="lazy" /><span className="bangalore-story__index">0{index + 1}</span></motion.div><motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bangalore-story__copy"><p className="bangalore-kicker mb-4">{section.eyebrow}</p><h2 className="mb-6 font-display text-4xl leading-tight text-[#f1d38a] md:text-5xl">{section.title}</h2><p className="max-w-xl text-base leading-relaxed text-white/65 md:text-lg">
                                    {"bodyParts" in section && section.bodyParts ? (
                                        <BangaloreRichText parts={section.bodyParts} />
                                    ) : (
                                        "body" in section && section.body
                                    )}
                                </p><a href="#contact" className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-pink-300">Enquire privately <ArrowRight size={15} /></a></motion.div></div></section>)}

                {isBangaloreHub && <BangaloreMoodRefreshSection />}

                {isBangaloreHub && <BangaloreDinnerDatesSection />}

                {isBangaloreHub && <BangalorePremiumSpotlightSections />}

                {isBangaloreHub && <BangaloreTajAirportSection />}

                {isPuneHub && <PuneStandardSection />}

                {isPuneHub && <PuneLuxuryTravelSection />}

                <BangaloreEditorialSections sections={editorialSections} />

                {page.slug === "russian-escorts-in-bangalore" && <BangaloreLocationsSection />}

                <section className="bangalore-feature-band border-b border-white/10 py-16 md:py-20"><div className="mx-auto grid max-w-7xl gap-7 px-6 md:grid-cols-[0.55fr_1.45fr] md:px-10"><div><p className="bangalore-kicker">A {page.city} note</p><h3 className="mt-3 font-display text-3xl text-blue-400 md:text-4xl">Make space for a better evening.</h3></div><p className="max-w-3xl text-base leading-relaxed text-white/60 md:text-lg">Every booking is planned around your comfort, timing and preferred setting. The result is a calmer, more personal experience with a concierge team that stays attentive without getting in the way.</p></div></section>

                <section className="relative overflow-hidden border-b border-white/10 bg-[#080507] py-20 md:py-28"><div className="relative mx-auto max-w-6xl px-6 md:px-10"><motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mx-auto max-w-3xl text-center"><p className="mb-4 text-xs uppercase tracking-[0.42em] text-pink-300">{page.city} booking flow</p><h3 className="font-display text-4xl text-[#b08c16] md:text-6xl">Simple, private, coordinated</h3><p className="mt-5 text-sm leading-relaxed text-white/60 md:text-base">From your first message to final confirmation, our concierge keeps the experience clear, flexible and tailored to your plans in {page.city}.</p></motion.div><div className="mt-12 grid gap-4 md:grid-cols-3">{steps.map((step, index) => <motion.div key={step.number} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: index * 0.1 }} className="location-package-card group relative overflow-hidden border border-white/15 bg-black/80 p-7"><div className="location-package-card__shine" aria-hidden="true" /><span className="relative font-mono text-xs text-pink-300">{step.number}</span><h3 className="relative mt-7 font-display text-2xl text-white">{step.title}</h3><p className="relative mt-3 text-sm leading-relaxed text-white/50">{step.body}</p><CheckCircle2 size={18} className="relative mt-8 text-[#d8b45c]" /></motion.div>)}</div><div className="mt-10 text-center"><a href="#contact" className="btn-gold inline-flex items-center gap-2">Start a {page.city} booking <ArrowRight size={16} /></a></div></div></section>

                <GlobalConciergeBooking />
                <PassportBookingStrip city={page.city} />
                <section className="border-b border-white/10 py-20 md:py-28"><div className="mx-auto max-w-5xl px-6 text-center md:px-10"><p className="mb-4 text-xs uppercase tracking-[0.42em] text-pink-300">{page.city} concierge</p><h3 className="font-display text-4xl text-[#b08c16] md:text-6xl">{page.finalTitle}</h3><p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/60">{page.finalBody}</p><a href="#contact" className="btn-gold mt-8 inline-flex items-center gap-2">Contact the concierge <ArrowRight size={16} /></a></div></section>
            </main>
            <div id="contact"><SiteFooter /></div>
        </div>
    );
}
