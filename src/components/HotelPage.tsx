import { motion } from "framer-motion";
import { ArrowRight, Building2, CheckCircle2 } from "lucide-react";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { Footer as SiteFooter } from "@/components/Footer";
import { SiteHeader } from "@/components/SiteHeader";
import { GlobalConciergeBooking } from "@/components/sections/booking/GlobalConciergeBooking";
import { ForeignArrivalBooking } from "@/components/sections/booking/ForeignArrivalBooking";
import { PassportBookingStrip } from "@/components/sections/booking/PassportBookingStrip";
import { ChennaiLocationsSection } from "@/components/sections/ChennaiLocationsSection";
import { HOTEL_BY_SLUG, HOTELS } from "@/constants/hotels";
import { fadeIn, fadeUp } from "@/lib/section-motion";
import {
    RichTextParts,
    LOCATION_KEYWORD_EMPHASIS_CLASS,
    LOCATION_KEYWORD_HIGHLIGHT_CLASS,
    LOCATION_KEYWORD_LINK_CLASS,
} from "@/lib/richText";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { TajBangaloreIndependentSection } from "@/components/sections/TajBangaloreIndependentSection";
import type { HotelContent } from "@/constants/hotels";
import { getPageSeoKeyword } from "@/constants/seoKeywordPlacement";
import { partsWithEmphasisKeyword, SEO_KEYWORD_EMPHASIS_CLASS } from "@/lib/seoKeywordEmphasis";

const HOTEL_RICH_TEXT = {
    className: LOCATION_KEYWORD_LINK_CLASS,
    emphasisClassName: LOCATION_KEYWORD_EMPHASIS_CLASS,
    highlightClassName: LOCATION_KEYWORD_HIGHLIGHT_CLASS,
} as const;

function HotelIntroText({ hotel }: { hotel: HotelContent }) {
    const pageKeyword = getPageSeoKeyword(hotel.slug);
    if (hotel.introParts) {
        return (
            <RichTextParts
                parts={hotel.introParts}
                emphasisClassName={HOTEL_RICH_TEXT.emphasisClassName}
                highlightClassName={HOTEL_RICH_TEXT.highlightClassName}
            />
        );
    }
    if (pageKeyword) {
        return (
            <RichTextParts
                parts={partsWithEmphasisKeyword(hotel.intro, pageKeyword)}
                emphasisClassName={SEO_KEYWORD_EMPHASIS_CLASS}
            />
        );
    }
    return hotel.intro;
}

function HotelSectionBody({ section, samePageSlug }: { section: HotelContent["sections"][number]; samePageSlug: string }) {
    if (section.bodyParts) {
        return (
            <RichTextParts
                parts={section.bodyParts}
                className={HOTEL_RICH_TEXT.className}
                emphasisClassName={HOTEL_RICH_TEXT.emphasisClassName}
                highlightClassName={HOTEL_RICH_TEXT.highlightClassName}
                samePageSlug={samePageSlug}
            />
        );
    }
    return section.body;
}

export function HotelPage({ slug }: { slug: string }) {
    const hotel = HOTEL_BY_SLUG[slug] ?? HOTELS[0];
    const otherHotels = HOTELS.filter((item) => item.slug !== hotel.slug);

    return (
        <div id="home" className="min-h-screen overflow-x-hidden bg-black text-white">
            <SiteHeader variant="solid" />

            <main>
                <section className="relative flex min-h-[78vh] items-end overflow-hidden bg-black pt-28">
                    <img src={hotel.image} alt={`${hotel.name} hotel concierge`} className="absolute inset-0 h-full w-full object-cover opacity-65" />
                    <div className="absolute inset-0 bg-gradient-to-r from-black via-black/65 to-black/10" /><div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30" />
                    <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.14 } } }} className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 md:px-10 md:pb-28">
                        <motion.div variants={fadeUp} className="mb-5">
                            <Breadcrumbs
                                items={[
                                    { label: "Home", href: "/" },
                                    { label: "Hotels", href: "/#hotels" },
                                    { label: hotel.shortName, href: `/${hotel.slug}` },
                                ]}
                            />
                        </motion.div>
                        <motion.p variants={fadeUp} className="mb-5 flex items-center gap-2 text-xs uppercase tracking-[0.42em] text-pink-300"><Building2 size={15} /> {hotel.area} · Hotel concierge</motion.p>
                        <motion.h1 variants={fadeUp} className="max-w-4xl font-display text-5xl leading-[1.03] text-[#d8c58b] sm:text-6xl md:text-8xl">{hotel.name} Escort Service</motion.h1>
                        <motion.p variants={fadeUp} className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">
                            <HotelIntroText hotel={hotel} />
                        </motion.p>
                        <motion.div variants={fadeUp} className="mt-8 flex flex-col gap-3 sm:flex-row">
                            <WhatsAppLink
                                message={`Hi, I would like to book near ${hotel.shortName}`}
                                className="btn-gold inline-flex items-center justify-center gap-2"
                            >
                                Book near {hotel.shortName} <ArrowRight size={16} />
                            </WhatsAppLink>
                            <a href="#hotel-details" className="btn-gold-outline inline-flex items-center justify-center">Explore details</a>
                        </motion.div>
                    </motion.div>
                </section>

                {slug === "taj-bangalore-nearby-escorts" && <TajBangaloreIndependentSection />}

                <section id="hotel-details" className="border-b border-white/10 py-20 md:py-28"><div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:px-10"><div><p className="mb-4 text-xs uppercase tracking-[0.4em] text-pink-300">{hotel.area} · {hotel.shortName}</p><h2 className="font-display text-4xl leading-tight text-[#b08c16] md:text-6xl">A more considered way to plan your hotel evening</h2></div><p className="max-w-2xl text-base leading-relaxed text-white/65 md:text-lg"><HotelIntroText hotel={hotel} /> Our concierge keeps profile selection, timing and location details clear from the first enquiry to the final confirmation.</p></div></section>

                {hotel.sections.map((section, index) => <section key={section.title} className="border-b border-white/10 py-20 md:py-28"><div className={`mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20 lg:px-10 ${index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}><motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="location-image-frame relative"><div className="location-image-frame__outer" aria-hidden="true" /><div className="location-image-frame__corner location-image-frame__corner--top" aria-hidden="true" /><div className="location-image-frame__corner location-image-frame__corner--bottom" aria-hidden="true" /><div className="relative overflow-hidden border border-white/20 bg-[#0b0b0b] p-2"><img src={section.image} alt={section.title} className="relative h-[420px] w-full object-cover md:h-[560px]" loading="lazy" /><div className="location-image-frame__scan" aria-hidden="true" /><span className="absolute bottom-5 left-5 border border-white/30 bg-black/70 px-3 py-1 text-[0.55rem] uppercase tracking-[0.28em] text-white/75">{hotel.shortName} · 0{index + 1}</span></div></motion.div><motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}><p className="mb-4 text-xs uppercase tracking-[0.38em] text-pink-300">{section.eyebrow}</p><h2 className="mb-6 font-display text-4xl leading-tight text-[#b08c16] md:text-5xl">{section.title}</h2><p className="max-w-xl text-base leading-relaxed text-white/65 md:text-lg"><HotelSectionBody section={section} samePageSlug={hotel.slug} /></p><a href="#contact" className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#d8b45c]">Enquire privately <ArrowRight size={15} /></a></motion.div></div></section>)}

                <section className="relative overflow-hidden border-b border-white/10 bg-[#080507] py-20 md:py-28"><div className="relative mx-auto max-w-5xl px-6 md:px-10"><motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mx-auto max-w-3xl text-center"><p className="mb-4 text-xs uppercase tracking-[0.42em] text-pink-300">Booking support</p><h3 className="font-display text-4xl text-[#b08c16] md:text-6xl">A simple, discreet hotel booking flow</h3><p className="mt-5 text-sm leading-relaxed text-white/60 md:text-base">Share your timing and preferred style of companionship, and our concierge will guide you through current availability near {hotel.name}.</p></motion.div><div className="mt-12 grid gap-4 sm:grid-cols-3">{["Share your date", "Review availability", "Confirm privately"].map((step, index) => <motion.div key={step} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: index * 0.1 }} className="border border-white/15 bg-black p-6"><span className="font-mono text-xs text-pink-300">0{index + 1}</span><h3 className="mt-7 font-display text-2xl text-white">{step}</h3><CheckCircle2 size={18} className="mt-8 text-[#d8b45c]" /></motion.div>)}</div><div className="mt-10 text-center"><a href="#contact" className="btn-gold inline-flex items-center gap-2">Start a booking <ArrowRight size={16} /></a></div></div></section>

                <GlobalConciergeBooking /><ForeignArrivalBooking /><PassportBookingStrip />

                <section className="border-b border-white/10 py-20 md:py-28"><div className="mx-auto max-w-7xl px-6 md:px-10"><div className="mb-12 flex items-end justify-between gap-5"><div><p className="mb-3 text-xs uppercase tracking-[0.38em] text-pink-300">More hotel pages</p><h2 className="font-display text-4xl text-[#b08c16] md:text-5xl">Explore other Chennai hotels</h2></div><a href="#contact" className="hidden text-xs uppercase tracking-[0.22em] text-[#d8b45c] sm:block">Ask concierge <ArrowRight size={15} className="ml-2 inline" /></a></div><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{otherHotels.slice(0, 4).map((item) => <a key={item.slug} href={`/${item.slug}`} className="group border border-white/15 bg-[#050505] p-5 transition-colors hover:border-[#d8b45c]/70"><Building2 size={17} className="text-[#d8b45c]" /><h3 className="mt-10 font-display text-2xl text-white group-hover:text-[#d8b45c]">{item.shortName}</h3><p className="mt-2 text-sm text-white/45">{item.area}</p></a>)}</div></div></section>

                <ChennaiLocationsSection />
            </main>
            <div id="contact"><SiteFooter /></div>
        </div>
    );
}
