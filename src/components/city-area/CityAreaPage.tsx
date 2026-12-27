import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { Footer as SiteFooter } from "@/components/Footer";
import { SiteHeader } from "@/components/SiteHeader";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ChennaiLocationFaqSection } from "@/components/chennai-location/ChennaiLocationFaqSection";
import { ChennaiLocationGuideSection } from "@/components/chennai-location/ChennaiLocationGuideSection";
import { ChennaiLocationHotelsSection } from "@/components/chennai-location/ChennaiLocationHotelsSection";
import { CityAreaInfoSidebar } from "@/components/city-area/CityAreaInfoSidebar";
import { CityAreaProfilesSection } from "@/components/city-area/CityAreaProfilesSection";
import { PageCategoriesSection } from "@/components/sections/PageCategoriesSection";
import { BangaloreLocationsSection } from "@/components/sections/BangaloreLocationsSection";
import { ChennaiLocationsSection } from "@/components/sections/ChennaiLocationsSection";
import { getCityAreaPageBySlug } from "@/constants/cityAreaPages/registry";
import type { CityAreaStorySection, CityAreaStorySubsection } from "@/constants/cityAreaPages/types";
import { FOOTER } from "@/constants/homepage";
import { buildAreaIntroBody } from "@/lib/areaInternalLinks";
import { getPageSeoKeyword } from "@/constants/seoKeywordPlacement";
import { partsWithEmphasisKeyword, SEO_KEYWORD_EMPHASIS_CLASS } from "@/lib/seoKeywordEmphasis";
import {
  RichTextParts,
  LOCATION_KEYWORD_EMPHASIS_CLASS,
  LOCATION_KEYWORD_EMPHASIS_CLASS_ON_BEIGE,
  LOCATION_KEYWORD_HIGHLIGHT_CLASS,
  LOCATION_KEYWORD_HIGHLIGHT_CLASS_ON_BEIGE,
  LOCATION_KEYWORD_LINK_CLASS,
  LOCATION_KEYWORD_LINK_CLASS_ON_BEIGE,
} from "@/lib/richText";
import { fadeIn, fadeUp } from "@/lib/section-motion";
import { notFound } from "@tanstack/react-router";

type CityAreaPageProps = {
  slug: string;
};

const INLINE_SUBSECTIONS_WITH_IMAGE = 2;
const INLINE_BULLETS_WITH_IMAGE = 2;

type SectionTone = ReturnType<typeof sectionSurface>;

function SubsectionBlocks({
  items,
  tone,
  className = "mt-8 space-y-8",
  center = false,
}: {
  items: CityAreaStorySubsection[];
  tone: SectionTone;
  className?: string;
  center?: boolean;
}) {
  if (items.length === 0) return null;
  return (
    <div className={className}>
      {items.map((sub) => (
        <div key={sub.title}>
          <h3 className={`font-display text-xl leading-snug md:text-2xl ${tone.title}${center ? " text-center" : ""}`}>
            {sub.title}
          </h3>
          <p className={`mt-3 text-base leading-relaxed ${tone.body}${center ? " text-center" : ""}`}>{sub.body}</p>
        </div>
      ))}
    </div>
  );
}

function BulletList({ items, tone }: { items: CityAreaStorySubsection[]; tone: SectionTone }) {
  if (items.length === 0) return null;
  return (
    <ul className={`mt-8 space-y-5 ${tone.body}`}>
      {items.map((item) => (
        <li key={item.title} className="border-l-2 border-[#c9a96e]/40 pl-4">
          <span className={`font-medium ${tone.title}`}>{item.title}</span>
          <span className={tone.variant === "beige" ? "text-[#1c1915]/45" : "text-white/50"}> — </span>
          <span>{item.body}</span>
        </li>
      ))}
    </ul>
  );
}

function sectionSurface(variant: CityAreaStorySection["variant"]) {
  if (variant === "beige") {
    return {
      variant,
      section: "bg-[#f3eee6] text-[#1c1915] border-[#1c1915]/10",
      eyebrow: "text-[#9a7b3c]",
      title: "text-[#1c1915]",
      body: "text-[#1c1915]/75",
      link: "text-[#735c14] hover:text-[#1c1915]",
      keywordEmphasis: LOCATION_KEYWORD_EMPHASIS_CLASS_ON_BEIGE,
      keywordHighlight: LOCATION_KEYWORD_HIGHLIGHT_CLASS_ON_BEIGE,
      moreBtn:
        "border-[#1c1915]/20 bg-[#1c1915]/[0.04] text-[#735c14] hover:border-[#735c14]/40 hover:bg-[#1c1915]/[0.07]",
    };
  }
  if (variant === "pink") {
    return {
      variant,
      section: "bg-[#0a0608] text-white border-pink-500/15",
      eyebrow: "text-pink-300",
      title: "text-[#f1d38a]",
      body: "text-white/70",
      link: "text-pink-200 hover:text-white",
      keywordEmphasis: LOCATION_KEYWORD_EMPHASIS_CLASS,
      keywordHighlight: LOCATION_KEYWORD_HIGHLIGHT_CLASS,
      moreBtn: "border-pink-500/25 bg-pink-500/[0.06] text-pink-200 hover:border-pink-400/50",
    };
  }
  return {
    variant,
    section: "bg-black text-white border-white/10",
    eyebrow: "text-[#d8c58b]/80",
    title: "text-[#d8c58b]",
    body: "text-white/65",
    link: "text-[#d8c58b] hover:text-white",
    keywordEmphasis: LOCATION_KEYWORD_EMPHASIS_CLASS,
    keywordHighlight: LOCATION_KEYWORD_HIGHLIGHT_CLASS,
    moreBtn: "border-white/15 bg-white/[0.03] text-[#d8c58b] hover:border-[#d8c58b]/40",
  };
}

function StorySection({
  section,
  index,
  areaShortName,
  pageSlug,
  layout = "default",
  embedInBand = false,
  showBottomBorder = true,
}: {
  section: CityAreaStorySection;
  index: number;
  areaShortName: string;
  pageSlug: string;
  layout?: "default" | "full";
  embedInBand?: boolean;
  showBottomBorder?: boolean;
}) {
  const tone = sectionSurface(section.variant);
  const hasImage = Boolean(section.image);
  const centeredCopy = Boolean(section.centerContent && !hasImage);
  const innerMax = layout === "full" ? "max-w-7xl" : "max-w-none";
  const sectionPad = embedInBand ? "py-10 md:py-12" : "py-16 md:py-24";
  const sectionBorder = showBottomBorder ? "border-b" : "";
  const [moreOpen, setMoreOpen] = useState(false);

  const allSubsections = section.subsections ?? [];
  const allBullets = section.bullets ?? [];
  const capSubs = hasImage ? INLINE_SUBSECTIONS_WITH_IMAGE : allSubsections.length;
  const capBullets = hasImage ? INLINE_BULLETS_WITH_IMAGE : allBullets.length;
  const splitSubs = allSubsections.length > capSubs;
  const splitBullets = allBullets.length > capBullets;
  const inlineSubsections = splitSubs ? allSubsections.slice(0, capSubs) : allSubsections;
  const overflowSubsections = splitSubs ? allSubsections.slice(capSubs) : [];
  const inlineBullets = splitBullets ? allBullets.slice(0, capBullets) : allBullets;
  const overflowBullets = splitBullets ? allBullets.slice(capBullets) : [];
  const hasDeferredContent = overflowSubsections.length > 0 || overflowBullets.length > 0;

  return (
    <section className={`relative ${sectionBorder} ${sectionPad} ${tone.section}`}>
      {section.variant === "pink" && (
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle at 12% 20%, rgba(236,72,153,0.14), transparent 28%), radial-gradient(circle at 88% 75%, rgba(236,72,153,0.1), transparent 32%)",
          }}
          aria-hidden
        />
      )}
      <div
        className={`relative mx-auto ${innerMax} px-6 md:px-10 ${
          hasImage
            ? `grid items-start gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16 ${index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`
            : centeredCopy
              ? "max-w-3xl text-center"
              : layout === "full"
                ? "max-w-3xl"
                : "max-w-3xl"
        }`}
      >
        {hasImage && section.image && (
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            variants={fadeIn}
            className="relative flex flex-col"
          >
            <div className="relative">
              <div className="absolute -inset-2 border border-[#c9a96e]/25" aria-hidden />
              <img
                src={section.image}
                alt={section.imageAlt ?? section.title}
                className="relative h-[280px] w-full object-cover sm:h-[340px] md:h-[380px]"
                loading="lazy"
                width={960}
                height={720}
              />
              <span className="absolute bottom-4 left-4 bg-black/70 px-3 py-1 text-[0.6rem] uppercase tracking-[0.28em] text-white/80">
                {areaShortName} · {String(index + 1).padStart(2, "0")}
              </span>
            </div>
            {section.leftAside && (
              <div className="mt-8 border-t border-white/10 pt-8">
                <h3 className={`font-display text-2xl leading-snug md:text-3xl ${tone.title}`}>{section.leftAside.heading}</h3>
                <p className={`mt-4 text-base leading-relaxed ${tone.body}`}>{section.leftAside.body}</p>
                {section.leftAside.highlights && section.leftAside.highlights.length > 0 && (
                  <ul className="mt-6 space-y-0 rounded-lg border border-white/10 bg-white/[0.03]">
                    {section.leftAside.highlights.map((row, hi) => (
                      <li
                        key={row.label}
                        className={`flex items-center justify-between gap-3 px-4 py-3 text-sm ${
                          hi < section.leftAside!.highlights!.length - 1 ? "border-b border-white/[0.06]" : ""
                        }`}
                      >
                        <span className="text-white/45">{row.label}</span>
                        <span className="text-right font-medium text-white/90">{row.value}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <WhatsAppLink
                  message={`Hi, I would like to book a companion in ${areaShortName}`}
                  className="btn-gold mt-6 inline-flex w-full items-center justify-center gap-2 sm:w-auto"
                >
                  {section.leftAside.ctaLabel ?? "WhatsApp Booking"} <ArrowRight size={16} />
                </WhatsAppLink>
              </div>
            )}
          </motion.div>
        )}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={fadeUp}
          className={hasImage ? "" : centeredCopy ? "text-center" : "text-center md:text-left"}
        >
          <p className={`mb-3 text-xs uppercase tracking-[0.38em] ${tone.eyebrow}`}>{section.eyebrow}</p>
          <h2 className={`mb-5 font-display text-3xl leading-tight md:text-4xl lg:text-5xl ${tone.title}`}>
            {section.title}
          </h2>
          {section.body ? (
            <p className={`mx-auto text-base leading-relaxed md:text-lg ${tone.body}${centeredCopy ? " max-w-2xl" : ""}`}>
              {section.body}
            </p>
          ) : null}
          <SubsectionBlocks items={inlineSubsections} tone={tone} center={centeredCopy} />
          <BulletList items={inlineBullets} tone={tone} />
          {hasDeferredContent && !moreOpen && (
            <button
              type="button"
              onClick={() => setMoreOpen(true)}
              className={`mt-8 inline-flex items-center gap-2 rounded-sm border px-5 py-3 text-xs uppercase tracking-[0.22em] transition-colors ${tone.moreBtn}`}
            >
              Learn more <ChevronDown size={14} />
            </button>
          )}
          {section.bodyRich && !hasDeferredContent ? (
            <p className={`mt-4 text-base leading-relaxed md:text-lg ${tone.body}`}>
              <RichTextParts
                parts={section.bodyRich}
                className={tone.link}
                emphasisClassName={tone.keywordEmphasis}
                highlightClassName={tone.keywordHighlight}
                samePageSlug={pageSlug}
              />
            </p>
          ) : null}
          {embedInBand && index === 0 && (
            <ul className={`mt-6 space-y-3 text-sm ${tone.body}`}>
              {[
                `Verified Russian & international profiles for ${areaShortName} outcall`,
                "Coordination for business hotels, residences and late-evening plans",
                "Flexible dinner, short date and overnight packages",
              ].map((item) => (
                <li key={item} className="flex gap-2">
                  <span className={`mt-1.5 h-1 w-1 shrink-0 rounded-full ${section.variant === "beige" ? "bg-[#735c14]" : "bg-[#d8c58b]"}`} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
          {!hasDeferredContent && (
            <a
              href={FOOTER.contact.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] transition-colors ${tone.link}`}
            >
              Enquire privately <ArrowRight size={14} />
            </a>
          )}
        </motion.div>
      </div>

      <AnimatePresence initial={false}>
        {moreOpen && hasDeferredContent && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div
              className={`relative mx-auto ${innerMax} border-t px-6 pb-4 pt-10 md:px-10 ${
                tone.variant === "beige" ? "border-[#1c1915]/10" : "border-white/10"
              }`}
            >
              <SubsectionBlocks
                items={overflowSubsections}
                tone={tone}
                className="grid gap-8 md:grid-cols-2 md:gap-x-12 md:gap-y-10"
              />
              <BulletList items={overflowBullets} tone={tone} />
              {section.bodyRich ? (
                <p className={`mt-8 max-w-3xl text-base leading-relaxed md:text-lg ${tone.body}`}>
                  <RichTextParts
                parts={section.bodyRich}
                className={tone.link}
                emphasisClassName={tone.keywordEmphasis}
                highlightClassName={tone.keywordHighlight}
                samePageSlug={pageSlug}
              />
                </p>
              ) : null}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setMoreOpen(false)}
                  className={`inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] transition-colors ${tone.link}`}
                >
                  Show less <ChevronDown size={14} className="rotate-180" />
                </button>
                <a
                  href={FOOTER.contact.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] transition-colors ${tone.link}`}
                >
                  Enquire privately <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export function CityAreaPage({ slug }: CityAreaPageProps) {
  const page = getCityAreaPageBySlug(slug);
  if (!page) throw notFound();

  const hubHref = page.parentHubHref ?? `/${page.parentHubSlug}`;
  const [sidebarLeadSection, sidebarFillSection, ...restFullWidthSections] = page.sections;
  const guideAnchor = page.guideBlocksAfterTitle;
  const guideSplit = guideAnchor
    ? restFullWidthSections.findIndex((s) => s.title === guideAnchor)
    : -1;
  const sectionsBeforeGuides =
    guideSplit >= 0 ? restFullWidthSections.slice(0, guideSplit + 1) : restFullWidthSections;
  const sectionsAfterGuides = guideSplit >= 0 ? restFullWidthSections.slice(guideSplit + 1) : [];
  const guideBlocks = page.hotels || page.diningGuide || page.placesGuide || page.nearbyGuide || page.localGuideTopics;
  const introBody =
    page.introRich ??
    buildAreaIntroBody(page.introBody, {
      slug: page.slug,
      areaName: page.areaShortName,
      crossHubSlug: page.parentHubSlug,
      crossHubLabel: `Russian escorts in ${page.city}`,
    });
  const introLinkClass = "font-medium text-[#735c14] underline-offset-4 hover:underline";

  return (
    <div
      id="home"
      className={`min-h-screen overflow-x-hidden bg-black text-white ${page.pageClass ?? ""}`}
    >
      <SiteHeader variant="solid" />

      <main>
        <section className="city-area-hero relative flex min-h-[82vh] items-end overflow-hidden bg-black pt-28">
          <img
            src={page.heroImage}
            alt={page.heroImageAlt ?? `Escorts in ${page.areaName}, ${page.city}`}
            className="absolute inset-0 h-full w-full object-cover object-center opacity-70"
            width={1600}
            height={1200}
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-black/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/35" />
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.14 } } }}
            className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 md:px-10 md:pb-28"
          >
            <motion.div variants={fadeUp} className="mb-5">
              <Breadcrumbs
                items={[
                  { label: "Home", href: "/" },
                  { label: page.parentHubLabel, href: hubHref },
                  { label: page.areaShortName, href: `/${page.slug}` },
                ]}
              />
            </motion.div>
            <motion.p variants={fadeUp} className="mb-4 text-xs uppercase tracking-[0.42em] text-pink-300">
              {page.heroEyebrow}
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="max-w-4xl font-display text-4xl leading-[1.05] text-[#f1d38a] sm:text-5xl md:text-6xl lg:text-7xl"
            >
              {page.heroTitle}
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">
              {(() => {
                const pageKeyword = getPageSeoKeyword(page.slug);
                if (!pageKeyword) return page.heroIntro;
                return (
                  <RichTextParts
                    parts={partsWithEmphasisKeyword(page.heroIntro, pageKeyword)}
                    emphasisClassName={SEO_KEYWORD_EMPHASIS_CLASS}
                  />
                );
              })()}
            </motion.p>
            <motion.div variants={fadeUp} className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={FOOTER.contact.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold inline-flex items-center justify-center gap-2"
              >
                Book in {page.areaShortName} <ArrowRight size={16} />
              </a>
              <a href="#area-content" className="btn-gold-outline inline-flex items-center justify-center">
                Explore the guide
              </a>
            </motion.div>
          </motion.div>
        </section>

        <div id="area-content">
          <section className="city-area-intro border-b border-[#1c1915]/10 bg-[#f3eee6] py-16 text-[#1c1915] md:py-24">
            <div
              className={`mx-auto max-w-7xl px-6 md:px-10${page.introCentered ? " text-center" : ""}`}
            >
              <p className="mb-3 text-xs uppercase tracking-[0.38em] text-[#9a7b3c]">
                {page.city} · {page.areaShortName}
              </p>
              <h2
                className={`max-w-3xl font-display text-4xl leading-tight md:text-5xl${page.introCentered ? " mx-auto" : ""}`}
              >
                {page.introTitle}
              </h2>
              <div
                className={`mt-6 max-w-3xl space-y-4 text-base leading-relaxed text-[#1c1915]/75 md:text-lg${page.introCentered ? " mx-auto" : ""}`}
              >
                {introBody.map((paragraph, index) => (
                  <p key={index}>
                    <RichTextParts
                      parts={paragraph}
                      className={`${introLinkClass} ${LOCATION_KEYWORD_LINK_CLASS_ON_BEIGE}`}
                      emphasisClassName={LOCATION_KEYWORD_EMPHASIS_CLASS_ON_BEIGE}
                      highlightClassName={LOCATION_KEYWORD_HIGHLIGHT_CLASS_ON_BEIGE}
                      samePageSlug={page.slug}
                    />
                  </p>
                ))}
              </div>
              {!page.hideIntroHubFooter && (
                <p
                  className={`mt-6 max-w-3xl text-sm text-[#1c1915]/60${page.introCentered ? " mx-auto" : ""}`}
                >
                  Return to the{" "}
                  <a
                    href={hubHref}
                    className="font-medium text-[#735c14] underline-offset-4 hover:underline"
                  >
                    {page.city} hub
                  </a>{" "}
                  for city-wide packages and editorial guides.
                </p>
              )}
            </div>
          </section>

          {page.profilesAfterIntro ? (
            <CityAreaProfilesSection
              areaShortName={page.areaShortName}
              areaName={page.areaName}
              rosterImages={page.rosterImages}
              sectionTitle={page.profilesSection?.title}
              sectionSubtitle={page.profilesSection?.subtitle}
              sectionIntro={page.profilesSection?.intro}
              hideNationality={page.profilesSection?.hideNationality}
              models={page.profilesSection?.models}
            />
          ) : null}

          {/* Sidebar band: stack extra story blocks in the left column so the row matches sidebar height */}
          <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_min(340px,100%)] lg:items-start">
            <div className="min-w-0 border-b border-white/10">
              {sidebarLeadSection && (
                <StorySection
                  key={sidebarLeadSection.title}
                  section={sidebarLeadSection}
                  index={0}
                  areaShortName={page.areaShortName}
                  pageSlug={page.slug}
                  layout="default"
                  embedInBand
                  showBottomBorder={!sidebarFillSection}
                />
              )}
              {sidebarFillSection && (
                <StorySection
                  key={sidebarFillSection.title}
                  section={sidebarFillSection}
                  index={1}
                  areaShortName={page.areaShortName}
                  pageSlug={page.slug}
                  layout="default"
                  embedInBand
                  showBottomBorder={false}
                />
              )}
            </div>

            <div className="hidden self-start border-l border-white/10 bg-[#0a0a0a] lg:block">
              <div className="sticky top-24 px-5 py-10 xl:px-6">
                <CityAreaInfoSidebar blocks={page.sidebar} whatsappAreaLabel={page.areaShortName} />
              </div>
            </div>
          </div>

          <div className="lg:hidden border-b border-white/10 bg-[#0a0a0a] px-6 py-10 md:px-10">
            <CityAreaInfoSidebar blocks={page.sidebar} whatsappAreaLabel={page.areaShortName} />
          </div>

          {sectionsBeforeGuides.map((section, index) => (
            <StorySection
              key={section.title}
              section={section}
              index={index + 2}
              areaShortName={page.areaShortName}
              pageSlug={page.slug}
              layout="full"
            />
          ))}

          {guideBlocks ? (
            <>
              {page.diningGuide ? (
                <ChennaiLocationGuideSection
                  block={page.diningGuide}
                  shortName={page.areaShortName}
                  pageSlug={page.slug}
                  variant="dining"
                  areaCity={page.city}
                />
              ) : null}
              {page.hotels ? (
                <ChennaiLocationHotelsSection
                  hotels={page.hotels}
                  shortName={page.areaShortName}
                  pageSlug={page.slug}
                  areaCity={page.city}
                />
              ) : null}
              {page.placesGuide ? (
                <ChennaiLocationGuideSection
                  block={page.placesGuide}
                  shortName={page.areaShortName}
                  pageSlug={page.slug}
                  variant="sightseeing"
                  areaCity={page.city}
                />
              ) : null}
              {page.nearbyGuide ? (
                <ChennaiLocationGuideSection
                  block={page.nearbyGuide}
                  shortName={page.areaShortName}
                  pageSlug={page.slug}
                  variant="nearby"
                  areaCity={page.city}
                />
              ) : null}
              {page.localGuideTopics ? (
                <ChennaiLocationGuideSection
                  block={page.localGuideTopics}
                  shortName={page.areaShortName}
                  pageSlug={page.slug}
                  variant="localGuide"
                  areaCity={page.city}
                />
              ) : null}
            </>
          ) : null}

          {sectionsAfterGuides.map((section, index) => (
            <StorySection
              key={section.title}
              section={section}
              index={index + 2 + sectionsBeforeGuides.length}
              areaShortName={page.areaShortName}
              pageSlug={page.slug}
              layout="full"
            />
          ))}

          {page.faq ? (
            <ChennaiLocationFaqSection title={page.faq.title} shortName={page.areaShortName} items={page.faq.items} />
          ) : null}

          {!page.profilesAfterIntro ? (
            <CityAreaProfilesSection
              areaShortName={page.areaShortName}
              areaName={page.areaName}
              rosterImages={page.rosterImages}
              sectionTitle={page.profilesSection?.title}
              sectionSubtitle={page.profilesSection?.subtitle}
              sectionIntro={page.profilesSection?.intro}
              hideNationality={page.profilesSection?.hideNationality}
              models={page.profilesSection?.models}
            />
          ) : null}

          <PageCategoriesSection
            cardHref="#contact"
            intro={`How clients book in ${page.areaShortName} — choose a category and our concierge will match a companion, timing and package for ${page.city} outcall.`}
          />

          <section className="relative overflow-hidden border-b border-white/10 bg-[#080507] py-20 md:py-28">
            <div
              className="pointer-events-none absolute inset-0 opacity-35"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 20% 30%, rgba(236,72,153,0.12), transparent 30%), radial-gradient(circle at 80% 70%, rgba(201,169,110,0.1), transparent 35%)",
              }}
              aria-hidden
            />
            <div className="relative mx-auto max-w-3xl px-6 text-center md:px-10">
              <p className="mb-3 text-xs uppercase tracking-[0.4em] text-pink-300">{page.areaShortName} concierge</p>
              <h2 className="font-display text-4xl text-[#f1d38a] md:text-5xl">{page.finalCta.title}</h2>
              <p className="mt-5 text-base leading-relaxed text-white/65">{page.finalCta.body}</p>
              <a
                href={FOOTER.contact.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold mt-8 inline-flex items-center gap-2"
              >
                Contact the desk <ArrowRight size={16} />
              </a>
            </div>
          </section>

          {page.city === "Bangalore" ? (
            <BangaloreLocationsSection key={page.slug} defaultSlug={page.slug} />
          ) : (
            <ChennaiLocationsSection key={page.slug} defaultSlug={page.slug} />
          )}
        </div>
      </main>

      <div id="contact">
        <SiteFooter />
      </div>
    </div>
  );
}
