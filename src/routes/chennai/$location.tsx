import { createFileRoute, notFound, redirect, useParams } from "@tanstack/react-router";
import { resolveCanonicalLocationSlug } from "@/constants/redirects";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { ChennaiLocationsSection } from "@/components/sections/ChennaiLocationsSection";
import { Footer as SiteFooter } from "@/components/Footer";
import { SiteHeader } from "@/components/SiteHeader";

import { getPageSeo } from "@/constants/seo";
import { buildPageHead, getPageOgImage } from "@/lib/openGraph";
import { ChennaiLocationPackagesSection } from "@/components/chennai-location/ChennaiLocationPackagesSection";
import { getChennaiLocationPage } from "@/constants/chennaiLocationPages/registry";
import type {
    ChennaiChecklistSection,
    ChennaiFaqBlock,
    ChennaiGuideBlock,
    ChennaiHotelsBlock,
    ChennaiLocationSection,
    ChennaiPortalSection,
} from "@/constants/chennaiLocationPages/types";
import { ChennaiLocationPortalSection } from "@/components/chennai-location/ChennaiLocationPortalSection";
import { ChennaiLocationChecklistSection } from "@/components/chennai-location/ChennaiLocationChecklistSection";
import { ChennaiLocationFaqSection } from "@/components/chennai-location/ChennaiLocationFaqSection";
import { ChennaiLocationGuideSection } from "@/components/chennai-location/ChennaiLocationGuideSection";
import { CityAreaProfilesSection } from "@/components/city-area/CityAreaProfilesSection";
import { ChennaiLocationHotelsSection } from "@/components/chennai-location/ChennaiLocationHotelsSection";
import { ChennaiLocationStorySection } from "@/components/chennai-location/ChennaiLocationStorySection";
import { buildAreaIntroBody, buildChennaiHeroInternalLinks } from "@/lib/areaInternalLinks";
import { buildSeoRichParagraphs, getChennaiSeoHighlightConfig } from "@/lib/keywordHighlight";
import { getPageSeoKeyword } from "@/constants/seoKeywordPlacement";
import { partsWithEmphasisKeyword, SEO_KEYWORD_EMPHASIS_CLASS } from "@/lib/seoKeywordEmphasis";
import type { RichTextPart } from "@/lib/richText";
import {
    LOCATION_KEYWORD_EMPHASIS_CLASS,
    LOCATION_KEYWORD_HIGHLIGHT_CLASS,
    LOCATION_KEYWORD_LINK_CLASS,
    RichTextParts,
} from "@/lib/richText";
import { fadeUp } from "@/lib/section-motion";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import model1 from "@/assets/models/1.jpg";
import model2 from "@/assets/models/2.jpg";
import model3 from "@/assets/models/3.jpg";
import model4 from "@/assets/models/4.jpg";
import tNagar1 from "@/assets/t nagar/1.jpeg";
import tNagar2 from "@/assets/t nagar/2.jpeg";
import tNagar3 from "@/assets/t nagar/3.jpeg";
import tNagar4 from "@/assets/t nagar/4.jpeg";
import tNagar5 from "@/assets/t nagar/5.jpeg";

type LocationContent = {
    name: string;
    shortName: string;
    areaType: string;
    heroImage: string;
    intro: string;
    heroTitle?: string;
    heroParagraphs?: string[];
    heroParagraphsRich?: RichTextPart[][];
    skipIntroBand?: boolean;
    skipHeroInternalLinks?: boolean;
    seoKeywordHighlights?: boolean;
    sections: ChennaiLocationSection[];
    portalSection?: ChennaiPortalSection;
    checklistSection?: ChennaiChecklistSection;
    faq?: ChennaiFaqBlock;
    hotels?: ChennaiHotelsBlock;
    sightseeing?: ChennaiGuideBlock;
    dining?: ChennaiGuideBlock;
    romanticSections?: ChennaiLocationSection[];
};

const LOCATION_CONTENT: Record<string, LocationContent> = {
    omr: {
        name: "OMR and IT Corridor",
        shortName: "OMR",
        areaType: "Business hotels · Tech parks · Private residences",
        heroImage: model2,
        intro: "Book discreet foreign escort companionship in OMR with a concierge team that understands business travel, late arrivals and the privacy expected around Chennai's IT corridor.",
        sections: [
            { title: "Foreign Escorts Near OMR Hotels", body: "From Sholinganallur to Siruseri, our verified companions are available for dinner dates, hotel outcall and relaxed overnight bookings. We coordinate the timing and arrival details around your schedule.", image: model1 },
            { title: "A Smooth OMR Booking Experience", body: "Tell us your preferred date, duration and companion profile. Our team shares current availability, confirms the location privately and stays available until your booking is complete.", image: model3 },
            { title: "Companionship for Work Trips and Weekends", body: "Whether you are visiting for a project, staying near ECR or planning a quiet weekend away, choose a companion who fits the pace of your time in OMR.", image: model4 },
            { title: "Flexible Plans Around Your Schedule", body: "Early dinner, a late check-in or a full evening after work, our OMR concierge helps you find an option that fits your timing without unnecessary back and forth.", image: model2 },
            { title: "A Private Chennai Night, Your Way", body: "Keep the experience relaxed and personal. We coordinate the meeting details, answer your questions and leave you free to enjoy your time together.", image: model1 },
        ],
    },
    "t-nagar": {
        name: "T Nagar",
        shortName: "T Nagar",
        areaType: "Luxury hotels · Shopping district · Central Chennai",
        heroImage: tNagar1,
        intro: "Discover premium foreign escort companionship in T Nagar, coordinated with discretion for hotel stays, fine dining and private evenings in the heart of Chennai.",
        sections: [
            { title: "Premium Companions in T Nagar", body: "Our T Nagar bookings are designed for clients who value elegance, punctual coordination and complete discretion. Choose from verified Russian, European, Latin and Asian companions.", image: tNagar1 },
            { title: "Private Hotel and Dinner Dates", body: "Enjoy a seamless evening near Chennai's finest hotels and restaurants. Share your timing and preferences, and our concierge team handles the details from first message to arrival.", image: tNagar2 },
            { title: "A More Personal Chennai Experience", body: "From a polished social companion to a relaxed private booking, every T Nagar enquiry is matched carefully so the experience feels natural, comfortable and entirely yours.", image: tNagar3 },
            { title: "Evenings Designed Around T Nagar", body: "Plan a refined dinner, a private hotel visit or an unhurried evening in central Chennai. Your preferences guide the recommendation from the first conversation.", image: tNagar4 },
            { title: "Concierge Support From First Message", body: "Our booking desk keeps availability, timing and location details organised so your T Nagar plans feel simple, clear and discreet.", image: tNagar5 },
        ],
    },
    "anna-nagar": {
        name: "Anna Nagar",
        shortName: "Anna Nagar",
        areaType: "Upscale residences · Dining · North Chennai",
        heroImage: model3,
        intro: "Arrange a discreet foreign escort in Anna Nagar with a responsive booking team, verified profiles and flexible companionship for private residences, hotels and social occasions.",
        sections: [
            { title: "Foreign Escorts in Anna Nagar", body: "Our curated roster brings international beauty and polished conversation to Anna Nagar. Every profile is reviewed before availability is shared with you.", image: model4 },
            { title: "Discreet Outcall Across Anna Nagar", body: "We coordinate hotel visits, dinner dates and private bookings around your preferred time. Our team keeps communication clear, respectful and confidential throughout.", image: model1 },
            { title: "Companionship That Fits Your Evening", body: "Make space for a companion who matches the occasion, whether you are hosting a private dinner, travelling through Chennai or looking for a calm night close to home.", image: model2 },
            { title: "A Thoughtful Match for Anna Nagar", body: "Tell us what kind of company you prefer and we will guide you towards profiles suited to your pace, setting and plans in Anna Nagar.", image: model3 },
            { title: "Reliable Coordination Across the Area", body: "From first enquiry to arrival, our team keeps the details private and the communication direct, giving you a more comfortable booking experience.", image: model4 },
        ],
    },
};

const LOCATION_NAMES: Record<string, string> = {
    "t-nagar-russian-escorts": "T Nagar",
    "anna-nagar-russian-escorts": "Anna Nagar",
    "adyar-russian-escorts": "Adyar",
    "nungambakkam-russian-escorts": "Nungambakkam",
    "omr-russian-escorts": "OMR",
    "sholinganallur-russian-escorts": "Sholinganallur",
    "guduvanchery-russian-escorts": "Guduvanchery",
    "mahabalipuram-russian-escorts": "Mahabalipuram",
    "ecr-russian-escorts": "ECR",
    "velachery-russian-escorts": "Velachery",
    "porur-russian-escorts": "Porur",
    "mylapore-russian-escorts": "Mylapore",
    "besant-nagar-russian-escorts": "Besant Nagar",
    "guindy-russian-escorts": "Guindy",
    "alwarpet-russian-escorts": "Alwarpet",
};

function heroParagraphsRichForSlug(
    editorial: { heroParagraphs?: string[]; heroParagraphsRich?: RichTextPart[][] },
    slug: string,
): RichTextPart[][] | undefined {
    if (editorial.heroParagraphsRich?.length) return editorial.heroParagraphsRich;
    const keyword = getPageSeoKeyword(slug);
    const paragraphs = editorial.heroParagraphs ?? [];
    if (!keyword || paragraphs.length === 0) return undefined;
    const emphasizeIndex = paragraphs.length > 1 ? 1 : 0;
    return paragraphs.map((paragraph, index) =>
        index === emphasizeIndex ? partsWithEmphasisKeyword(paragraph, keyword) : [{ text: paragraph }],
    );
}

function getLocationContent(location: string) {
    const canonical = resolveCanonicalLocationSlug(location);
    const editorial = getChennaiLocationPage(canonical);
    if (editorial) {
        const heroParagraphsRich =
            editorial.heroParagraphsRich ??
            (!editorial.seoKeywordHighlights ? heroParagraphsRichForSlug(editorial, canonical) : undefined);
        return {
            name: editorial.name,
            shortName: editorial.shortName,
            areaType: editorial.areaType,
            heroImage: editorial.heroImage,
            intro: editorial.heroParagraphs?.[0] ?? editorial.heroIntro ?? "",
            heroTitle: editorial.heroTitle,
            heroParagraphs: editorial.heroParagraphs,
            heroParagraphsRich,
            skipIntroBand: editorial.skipIntroBand,
            skipHeroInternalLinks: editorial.skipHeroInternalLinks,
            seoKeywordHighlights: editorial.seoKeywordHighlights,
            sections: editorial.sections,
            portalSection: editorial.portalSection,
            checklistSection: editorial.checklistSection,
            faq: editorial.faq,
            hotels: editorial.hotels,
            sightseeing: editorial.sightseeing,
            dining: editorial.dining,
            romanticSections: editorial.romanticSections,
        } satisfies LocationContent;
    }

    const legacyLocation = location.replace(/-russian-escorts$/, "");
    if (LOCATION_CONTENT[location]) return LOCATION_CONTENT[location];
    if (LOCATION_CONTENT[legacyLocation]) return LOCATION_CONTENT[legacyLocation];

    const name = LOCATION_NAMES[location] ?? "Chennai";
    return {
        ...LOCATION_CONTENT.omr,
        name,
        shortName: name,
        areaType: "Hotels · Private residences · Chennai outcall",
        intro: `Arrange a discreet foreign escort in ${name} with verified profiles, flexible booking and a responsive Chennai concierge team.`,
    };
}

export const Route = createFileRoute("/chennai/$location")({
    beforeLoad: ({ params }) => {
        if (params.location.toLowerCase().includes("goa")) {
            throw redirect({
                to: "/",
                statusCode: 301,
                replace: true,
            });
        }
        const canonical = resolveCanonicalLocationSlug(params.location);
        throw redirect({
            to: "/$location",
            params: { location: canonical },
            statusCode: 301,
            replace: true,
        });
    },
    head: ({ params }) => {
        if (params.location.toLowerCase().includes("goa")) {
            return {
                meta: [
                    { title: "404 - Page Not Found" },
                    { name: "robots", content: "noindex, nofollow" },
                ],
            };
        }
        const slug = resolveCanonicalLocationSlug(params.location);
        const seo = getPageSeo(slug);
        return buildPageHead({
            title: seo.title,
            description: seo.description,
            keywords: seo.keywords,
            robots: seo.robots,
            path: `/${slug}`,
            image: getPageOgImage(slug),
            imageAlt: seo.title,
        });
    },
    component: ChennaiLocationPage,
});

export function ChennaiLocationPage() {
    const { location } = useParams({ strict: false });
    if (location?.toLowerCase().includes("goa")) {
        throw notFound();
    }
    const content = getLocationContent(location ?? "");
    const canonicalSlug = resolveCanonicalLocationSlug(location ?? "");
    const introBody = buildAreaIntroBody([content.intro], {
        slug: canonicalSlug,
        areaName: content.shortName,
        crossHubSlug: "russian-escorts-in-bangalore",
        crossHubLabel: "Russian escorts in Bangalore",
    });
    const seoHighlight = content.seoKeywordHighlights ? getChennaiSeoHighlightConfig(canonicalSlug) : null;
    const heroBodyRich =
        content.heroParagraphsRich?.length
            ? content.heroParagraphsRich
            : content.heroParagraphs?.length && content.skipIntroBand && !content.skipHeroInternalLinks
              ? seoHighlight
                  ? buildSeoRichParagraphs(content.heroParagraphs, seoHighlight, canonicalSlug, {
                        samePageParagraphIndex: seoHighlight.samePageParagraphIndex ?? 0,
                    })
                  : buildChennaiHeroInternalLinks(content.heroParagraphs, {
                        slug: canonicalSlug,
                        areaName: content.shortName,
                    })
              : content.heroParagraphsRich ?? null;
    const linkClass = LOCATION_KEYWORD_LINK_CLASS;

    return (
        <div id="home" className="min-h-screen overflow-x-hidden bg-black text-white">
            <SiteHeader variant="solid" />

            <main>
                <section className="relative flex min-h-[78vh] items-end overflow-hidden bg-black pt-28">
                    <img src={content.heroImage} alt={`Foreign escorts in ${content.name}`} className="absolute inset-0 h-full w-full object-cover object-center opacity-65" />
                    <div className="absolute inset-0 bg-gradient-to-r from-black via-black/55 to-black/10" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30" />
                    <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.14 } } }} className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 md:px-10 md:pb-28">
                        <motion.div variants={fadeUp} className="mb-5">
                            <Breadcrumbs
                                items={[
                                    { label: "Home", href: "/" },
                                    { label: "Chennai", href: "/#locations" },
                                    { label: content.shortName, href: `/${canonicalSlug}` },
                                ]}
                            />
                        </motion.div>
                        <motion.p variants={fadeUp} className="mb-5 text-xs uppercase tracking-[0.42em] text-gold">Chennai · {content.shortName}</motion.p>
                        <motion.h1 variants={fadeUp} className="max-w-4xl font-display text-5xl leading-[1.03] text-[#d8c58b] sm:text-6xl md:text-8xl">{content.heroTitle ?? `Foreign Escorts in ${content.name}`}</motion.h1>
                        <motion.div variants={fadeUp} className="mt-6 max-w-2xl space-y-4">
                            {heroBodyRich
                                ? heroBodyRich.map((parts, index) => (
                                      <p key={index} className="text-base leading-relaxed text-white/70 md:text-lg">
                                          <RichTextParts
                                              parts={parts}
                                              className={content.heroParagraphsRich ? undefined : linkClass}
                                              emphasisClassName={
                                                  content.heroParagraphsRich
                                                      ? SEO_KEYWORD_EMPHASIS_CLASS
                                                      : LOCATION_KEYWORD_EMPHASIS_CLASS
                                              }
                                              highlightClassName={LOCATION_KEYWORD_HIGHLIGHT_CLASS}
                                              samePageSlug={content.heroParagraphsRich ? undefined : canonicalSlug}
                                          />
                                      </p>
                                  ))
                                : (content.heroParagraphs?.length ? content.heroParagraphs : [content.intro]).map((paragraph) => (
                                      <p key={paragraph.slice(0, 48)} className="text-base leading-relaxed text-white/70 md:text-lg">
                                          {paragraph}
                                      </p>
                                  ))}
                        </motion.div>
                        <motion.div variants={fadeUp} className="mt-8 flex flex-col gap-3 sm:flex-row">
                            <WhatsAppLink
                                message={`Hi, I would like to book a companion in ${content.shortName}`}
                                className="btn-gold inline-flex items-center justify-center gap-2"
                            >
                                Book in {content.shortName} <ArrowRight size={16} />
                            </WhatsAppLink>
                            <a href="#profiles" className="btn-gold-outline inline-flex items-center justify-center">View Profiles</a>
                        </motion.div>
                    </motion.div>
                </section>

                {!content.skipIntroBand && (
                <section className="border-b border-white/10 py-20 md:py-28">
                    <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-end lg:px-10">
                        <div><p className="mb-4 text-xs uppercase tracking-[0.38em] text-gold">{content.areaType}</p><h2 className="font-display text-4xl leading-tight text-[#735c14] md:text-6xl">A considered way to book in {content.shortName}</h2></div>
                        <div className="max-w-2xl space-y-5 text-base leading-relaxed text-white/65 md:text-lg">
                            {introBody.map((paragraph, index) => (
                                <p key={index}>
                                    <RichTextParts
                                        parts={paragraph}
                                        className={linkClass}
                                        emphasisClassName={LOCATION_KEYWORD_EMPHASIS_CLASS}
                                        highlightClassName={LOCATION_KEYWORD_HIGHLIGHT_CLASS}
                                    />
                                </p>
                            ))}
                        </div>
                    </div>
                </section>
                )}

                {(() => {
                    const hasStructuredTail =
                        content.checklistSection ||
                        content.faq ||
                        content.hotels ||
                        content.sightseeing ||
                        content.dining ||
                        content.portalSection ||
                        (content.romanticSections?.length ?? 0) > 0;
                    const checklistSplitIndex = content.checklistSection ? 4 : content.sections.length;
                    const mainBefore = hasStructuredTail ? content.sections.slice(0, checklistSplitIndex) : content.sections;
                    const mainAfter = hasStructuredTail ? content.sections.slice(checklistSplitIndex) : [];
                    let sectionIndex = 0;

                    const storyBlock = (section: ChennaiLocationSection, index: number, sectionLabel?: string) => (
                        <ChennaiLocationStorySection
                            key={section.title}
                            title={section.title}
                            body={section.body}
                            bodyParagraphsRich={section.bodyParagraphsRich}
                            pageSlug={canonicalSlug}
                            image={section.image}
                            imageAlt={section.title}
                            shortName={content.shortName}
                            index={index}
                            sectionLabel={sectionLabel}
                        />
                    );

                    return (
                        <>
                            {mainBefore.map((section, i) => (
                                <span key={section.title} className="contents">
                                    {storyBlock(section, sectionIndex++)}
                                    {i === 3 && content.portalSection ? (
                                        <ChennaiLocationPortalSection
                                            portal={content.portalSection}
                                            shortName={content.shortName}
                                            areaName={content.name}
                                            index={sectionIndex++}
                                        />
                                    ) : null}
                                </span>
                            ))}
                            {content.checklistSection ? (
                                <ChennaiLocationChecklistSection
                                    content={content.checklistSection}
                                    shortName={content.shortName}
                                    areaName={content.name}
                                    index={sectionIndex++}
                                />
                            ) : null}
                            {mainAfter.map((section) => storyBlock(section, sectionIndex++))}
                            {content.hotels ? (
                                <ChennaiLocationHotelsSection hotels={content.hotels} shortName={content.shortName} pageSlug={canonicalSlug} />
                            ) : null}
                            {content.sightseeing ? (
                                <ChennaiLocationGuideSection
                                    block={content.sightseeing}
                                    shortName={content.shortName}
                                    pageSlug={canonicalSlug}
                                    variant="sightseeing"
                                />
                            ) : null}
                            {content.dining ? (
                                <ChennaiLocationGuideSection
                                    block={content.dining}
                                    shortName={content.shortName}
                                    pageSlug={canonicalSlug}
                                    variant="dining"
                                />
                            ) : null}
                            {content.romanticSections?.map((section, i) =>
                                storyBlock(section, sectionIndex + i, `${content.shortName} · Romance ${String(i + 1).padStart(2, "0")}`),
                            )}
                        </>
                    );
                })()}

                <section className="relative overflow-hidden border-y border-white/10 bg-[#090609] py-20 md:py-28">
                    <div className="pointer-events-none absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle at 15% 20%, rgba(236, 72, 153, 0.12), transparent 28%), radial-gradient(circle at 85% 80%, rgba(236, 72, 153, 0.09), transparent 30%)" }} />
                    <div className="relative mx-auto max-w-6xl px-6 md:px-10">
                        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mx-auto max-w-3xl text-center">
                            <p className="mb-4 text-xs uppercase tracking-[0.42em] text-pink-300">The booking flow</p>
                            <h3 className="font-display text-4xl leading-tight text-[#b08c16] md:text-6xl">Simple, discreet, coordinated</h3>
                            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-white/60 md:text-base">From your first message to the final confirmation, our concierge keeps everything clear and private. Tell us where you are in {content.shortName}, what kind of evening you have in mind, and we will coordinate the rest with care.</p>
                        </motion.div>

                        <div className="relative mt-12 md:mt-16">
                            <div className="booking-flow-line" aria-hidden="true"><span /></div>
                            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                                {["Share your date and area", "See verified availability", "Confirm privately", "Meet on your terms"].map((step, index) => (
                                    <motion.div key={step} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }} variants={fadeUp} transition={{ delay: index * 0.1 }} className="booking-flow-card group relative min-h-[220px] border border-white/15 bg-black/80 p-6 backdrop-blur-sm transition-transform duration-500 hover:-translate-y-2 hover:border-pink-400/70">
                                        <div className="flex items-center justify-between"><span className="font-mono text-xs tracking-[0.2em] text-pink-300">0{index + 1}</span><span className="flex h-8 w-8 items-center justify-center border border-pink-300/40 text-pink-200 transition-colors group-hover:bg-pink-400 group-hover:text-black"><CheckCircle2 size={16} /></span></div>
                                        <p className="mt-8 max-w-[12rem] font-display text-2xl leading-tight text-white">{step}</p>
                                        <p className="mt-4 text-xs leading-relaxed text-white/45">{["Tell us your preferred time and neighbourhood.", "Choose from current profiles matched to your request.", "We confirm the details discreetly and clearly.", "Your companion arrives coordinated and on time."][index]}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mt-10 flex flex-col items-center justify-between gap-5 border-t border-pink-300/20 pt-7 sm:flex-row">
                            <p className="text-center text-sm text-white/55 sm:text-left">Ready to make plans in {content.shortName}? Our booking desk is available around the clock.</p>
                            <a href="#contact" className="btn-gold inline-flex shrink-0 items-center gap-2">Start your booking <ArrowRight size={16} /></a>
                        </motion.div>
                    </div>
                </section>

                <CityAreaProfilesSection
                    areaShortName={content.shortName}
                    areaName={content.name}
                    sectionTitle={`Choose your companion in ${content.shortName}`}
                    sectionIntro={`Browse eight verified international companions available for discreet bookings across ${content.name}.`}
                />
                <ChennaiLocationPackagesSection shortName={content.shortName} areaName={content.name} />

                <ChennaiLocationsSection key={canonicalSlug} defaultSlug={canonicalSlug} />

                {(() => {
                    const items = [
                        ...(content.faq?.items ?? []),
                        ...(content.hotels?.hotelFaq?.items ?? []),
                    ];
                    const title =
                        content.faq?.title ??
                        content.hotels?.hotelFaq?.title ??
                        `Frequently Asked Questions`;
                    return items.length > 0 ? (
                        <ChennaiLocationFaqSection title={title} shortName={content.shortName} items={items} />
                    ) : null;
                })()}
            </main>

            <div id="contact"><SiteFooter /></div>
        </div>
    );
}