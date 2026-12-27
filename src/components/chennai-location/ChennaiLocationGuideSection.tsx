import { motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Compass, MapPin, UtensilsCrossed, BookOpen } from "lucide-react";
import type { ChennaiGuideBlock } from "@/constants/chennaiLocationPages/types";
import { fadeIn, fadeUp } from "@/lib/section-motion";
import { ExternalHttpLink } from "@/components/ExternalHttpLink";
import { RichTextParts, LOCATION_KEYWORD_EMPHASIS_CLASS, LOCATION_KEYWORD_HIGHLIGHT_CLASS, LOCATION_KEYWORD_LINK_CLASS } from "@/lib/richText";

const GUIDE_INTERNAL_LINK_CLASS = LOCATION_KEYWORD_LINK_CLASS;

type Props = {
  block: ChennaiGuideBlock;
  shortName: string;
  pageSlug: string;
  variant: "sightseeing" | "dining" | "nearby" | "localGuide";
  /** Used in image alt text (default Chennai). */
  areaCity?: string;
};

const VARIANTS = {
  sightseeing: {
    id: "location-sightseeing",
    icon: Compass,
    label: "Sightseeing",
    bg: "bg-[#0a1210]",
    border: "border-emerald-400/20",
    accent: "text-emerald-300/90",
    cardHover: "hover:border-emerald-400/35",
    gradient:
      "radial-gradient(ellipse 70% 50% at 10% 0%, rgba(16, 185, 129, 0.1), transparent 55%), radial-gradient(ellipse 50% 40% at 95% 100%, rgba(201, 169, 110, 0.08), transparent 50%)",
  },
  dining: {
    id: "location-dining",
    icon: UtensilsCrossed,
    label: "Dining",
    bg: "bg-[#100c0a]",
    border: "border-amber-400/20",
    accent: "text-amber-300/90",
    cardHover: "hover:border-amber-400/35",
    gradient:
      "radial-gradient(ellipse 70% 50% at 90% 0%, rgba(245, 158, 11, 0.1), transparent 55%), radial-gradient(ellipse 50% 40% at 5% 100%, rgba(201, 169, 110, 0.08), transparent 50%)",
  },
  nearby: {
    id: "location-nearby",
    icon: MapPin,
    label: "Nearby",
    bg: "bg-[#0a0c12]",
    border: "border-sky-400/20",
    accent: "text-sky-300/90",
    cardHover: "hover:border-sky-400/35",
    gradient:
      "radial-gradient(ellipse 70% 50% at 15% 0%, rgba(56, 189, 248, 0.1), transparent 55%), radial-gradient(ellipse 50% 40% at 90% 100%, rgba(201, 169, 110, 0.08), transparent 50%)",
  },
  localGuide: {
    id: "location-local-guide",
    icon: BookOpen,
    label: "Local guide",
    bg: "bg-[#0a100a]",
    border: "border-emerald-400/20",
    accent: "text-emerald-300/90",
    cardHover: "hover:border-emerald-400/35",
    gradient:
      "radial-gradient(ellipse 70% 50% at 10% 0%, rgba(16, 185, 129, 0.08), transparent 55%), radial-gradient(ellipse 50% 40% at 95% 100%, rgba(201, 169, 110, 0.1), transparent 50%)",
  },
} as const;

function GuidePlacesShowcase({
  places,
  stripeClass,
  fallbackImage,
  shortName,
}: {
  places: ChennaiGuideBlock["places"];
  stripeClass: string;
  fallbackImage: string;
  shortName: string;
}) {
  return (
    <ul className="guide-places-showcase flex flex-col gap-4 md:gap-5">
      {places.map((place, i) => {
        const photo = place.image ?? fallbackImage;
        return (
        <motion.li
          key={place.name}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-6%" }}
          variants={fadeUp}
          transition={{ delay: Math.min(i * 0.06, 0.3) }}
          className="list-none"
        >
          <article className="guide-places-showcase__card group overflow-hidden rounded-sm border border-[#735c14]/22 bg-black shadow-[0_10px_36px_rgba(0,0,0,0.35)] transition-all duration-300 hover:border-emerald-400/45 hover:shadow-[0_14px_44px_rgba(0,0,0,0.45)]">
            <div className="flex flex-col md:flex-row md:items-stretch">
              <div className="guide-places-showcase__head relative min-h-[200px] shrink-0 overflow-hidden bg-black md:w-[min(42%,320px)] md:min-h-[220px]">
                {photo ? (
                  <img
                    src={photo}
                    alt={`${place.name} — near ${shortName}, Chennai`}
                    className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                ) : null}
                <div className="absolute inset-0 bg-black/25" aria-hidden />
                <div className={`absolute left-0 top-0 z-[1] h-full w-1 bg-gradient-to-b ${stripeClass}`} aria-hidden />
                <span className="absolute left-4 top-4 z-[2] border border-white/15 bg-black/75 px-2.5 py-1 font-mono text-[0.6rem] tracking-[0.2em] text-emerald-300/95">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="guide-places-showcase__body flex flex-1 flex-col p-5 md:p-6">
                <h3 className="font-display text-xl leading-snug text-[#e8d5a3] md:text-2xl">{place.name}</h3>
                {place.tagline ? (
                  <p className="mt-2 inline-flex items-center gap-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-white/55">
                    <MapPin size={12} className="shrink-0 text-emerald-300/90" aria-hidden />
                    {place.tagline}
                  </p>
                ) : null}
                <p className="mt-4 text-[0.9375rem] leading-relaxed">{place.description}</p>
              </div>
            </div>
          </article>
        </motion.li>
        );
      })}
    </ul>
  );
}

function GuidePlacesListLayout({
  places,
  fallbackImage,
  shortName,
  areaCity = "Chennai",
  footerNote,
  embeddedInBand = false,
  darkTheme = false,
  taglineAccentClass,
}: {
  places: ChennaiGuideBlock["places"];
  fallbackImage: string;
  shortName: string;
  areaCity?: string;
  footerNote?: string;
  embeddedInBand?: boolean;
  darkTheme?: boolean;
  taglineAccentClass?: string;
}) {
  const list = (
    <>
      <ul
        className={
          darkTheme
            ? "divide-y divide-white/10"
            : embeddedInBand
              ? "divide-y divide-[#1c1915]/12"
              : "divide-y divide-[#1c1915]/10"
        }
      >
        {places.map((place) => {
          const photo = place.image ?? fallbackImage;
          const linkLabel = place.websiteLinkLabel ?? place.name;
          const taglineClass =
            taglineAccentClass ??
            (darkTheme
              ? "mt-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-emerald-300/80"
              : "mt-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-[#735c14]/90");
          return (
            <li key={place.name} className="list-none">
              <article className="flex flex-col gap-5 py-8 sm:flex-row sm:items-start sm:gap-7 md:py-10">
                <div
                  className={
                    darkTheme
                      ? "h-32 w-full shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-[#111] sm:h-36 sm:w-36 md:h-40 md:w-40"
                      : "h-32 w-full shrink-0 overflow-hidden rounded-2xl border border-[#1c1915]/10 bg-[#ebe4d8] sm:h-36 sm:w-36 md:h-40 md:w-40"
                  }
                >
                  {photo ? (
                    <img
                      src={photo}
                      alt={`${place.name} — near ${shortName}, ${areaCity}`}
                      className="h-full w-full object-cover object-center"
                      loading="lazy"
                    />
                  ) : null}
                </div>
                <div className="min-w-0 flex-1">
                  <h3
                    className={
                      darkTheme
                        ? "font-display text-2xl leading-snug text-[#e8d5a3] underline decoration-[#735c14]/50 decoration-dotted underline-offset-[6px] md:text-[1.75rem]"
                        : "font-display text-2xl leading-snug text-[#1c1915] underline decoration-[#735c14]/35 decoration-dotted underline-offset-[6px] md:text-[1.75rem]"
                    }
                  >
                    {place.name}
                  </h3>
                  {place.tagline ? (
                    <p className={taglineClass}>{place.tagline}</p>
                  ) : null}
                  <p
                    className={
                      darkTheme
                        ? "mt-3 text-sm leading-relaxed text-white/65 md:text-[0.9375rem]"
                        : "mt-3 text-sm leading-relaxed text-[#1c1915]/72 md:text-[0.9375rem]"
                    }
                  >
                    {place.description}
                  </p>
                  {place.websiteUrl ? (
                    <p className={darkTheme ? "mt-4 text-sm text-white/55" : "mt-4 text-sm text-[#1c1915]/75"}>
                      Official website:{" "}
                      <ExternalHttpLink
                        href={place.websiteUrl}
                        className={
                          darkTheme
                            ? "inline-flex items-center gap-1 font-semibold text-[#d8c58b] underline decoration-dotted underline-offset-4 transition-colors hover:text-gold"
                            : "inline-flex items-center gap-1 font-semibold text-[#1c1915] underline decoration-dotted underline-offset-4 transition-colors hover:text-[#735c14]"
                        }
                      >
                        {linkLabel}
                        <ArrowUpRight size={14} className="shrink-0 opacity-75" aria-hidden />
                      </ExternalHttpLink>
                    </p>
                  ) : null}
                </div>
              </article>
            </li>
          );
        })}
      </ul>
      {footerNote ? (
        <div
          className={
            darkTheme
              ? "mt-6 border-t border-white/10 pt-10 text-center"
              : embeddedInBand
                ? "mt-6 border-t border-[#1c1915]/12 pt-10 text-center"
                : "border-t border-[#1c1915]/10 bg-[#f3eee6]/80 px-6 py-8 text-center md:px-10"
          }
        >
          <ChevronDown size={22} className={`mx-auto mb-4 ${darkTheme ? "text-[#d8c58b]/70" : "text-[#735c14]/70"}`} aria-hidden />
          <p
            className={
              darkTheme
                ? "mx-auto max-w-2xl text-sm italic leading-relaxed text-white/45 md:text-base"
                : "mx-auto max-w-2xl text-sm italic leading-relaxed text-[#1c1915]/62 md:text-base"
            }
          >
            {footerNote}
          </p>
        </div>
      ) : null}
    </>
  );

  if (embeddedInBand) {
    return (
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
        {list}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
      className="guide-places-list overflow-hidden rounded-sm border border-[#1c1915]/12 bg-[#fffcf7] shadow-[0_12px_40px_rgba(28,25,21,0.08)]"
    >
      <div className="px-0">{list}</div>
    </motion.div>
  );
}

export function ChennaiLocationGuideSection({ block, shortName, pageSlug, variant, areaCity = "Chennai" }: Props) {
  const v = VARIANTS[variant];
  const Icon = v.icon;
  const showcasePlaces = block.placesLayout === "showcase";
  const listPlaces = block.placesLayout === "list";
  const listTaglineAccent =
    variant === "dining"
      ? "mt-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-amber-300/85"
      : variant === "nearby"
        ? "mt-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-sky-300/85"
        : variant === "localGuide"
          ? "mt-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-emerald-300/85"
          : undefined;

  if (listPlaces) {
    return (
      <section
        id={v.id}
        className="relative overflow-hidden border-y border-white/10 bg-black py-20 text-white md:py-28"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-80"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 70% 50% at 10% 0%, rgba(16, 185, 129, 0.08), transparent 55%), radial-gradient(ellipse 50% 40% at 95% 100%, rgba(201, 169, 110, 0.1), transparent 50%)",
          }}
          aria-hidden
        />
        <div className="relative mx-auto max-w-7xl px-6 md:px-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mx-auto max-w-3xl text-center"
          >
            <p className={`mb-3 flex items-center justify-center gap-2 text-xs uppercase tracking-[0.4em] ${v.accent}`}>
              <Icon size={14} /> {v.label} · {shortName}
            </p>
            <h2 className="font-display text-3xl leading-tight text-[#e8d5a3] md:text-4xl lg:text-5xl">{block.title}</h2>
            <p className="mt-5 text-base leading-relaxed text-white/65 md:text-lg">
              {block.introRich ? (
                <RichTextParts
                  parts={block.introRich}
                  className={GUIDE_INTERNAL_LINK_CLASS}
                  emphasisClassName={LOCATION_KEYWORD_EMPHASIS_CLASS}
                  highlightClassName={LOCATION_KEYWORD_HIGHLIGHT_CLASS}
                  samePageSlug={pageSlug}
                />
              ) : (
                block.intro
              )}
            </p>
          </motion.div>

          <div className="mt-14 border-t border-white/10 pt-14 md:mt-16 md:pt-16">
            {block.placesTitle ? (
              <h3 className="mb-8 text-center font-display text-2xl text-[#d8c58b] md:mb-10 md:text-3xl lg:text-4xl">
                {block.placesTitle}
              </h3>
            ) : null}
            <GuidePlacesListLayout
              places={block.places}
              fallbackImage={block.image ?? ""}
              shortName={shortName}
              areaCity={areaCity}
              footerNote={block.closing}
              embeddedInBand
              darkTheme
              taglineAccentClass={listTaglineAccent}
            />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id={v.id}
      className={`relative overflow-hidden border-y ${v.border} ${v.bg} py-20 md:py-28`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{ backgroundImage: v.gradient }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className={`mb-10 max-w-3xl ${showcasePlaces || listPlaces ? "mx-auto text-center" : ""}`}
        >
          <p
            className={`mb-3 flex items-center gap-2 text-xs uppercase tracking-[0.4em] ${v.accent} ${showcasePlaces || listPlaces ? "justify-center" : ""}`}
          >
            <Icon size={14} /> {v.label} · {shortName}
          </p>
          <h2 className="font-display text-3xl leading-tight text-[#e8d5a3] md:text-4xl lg:text-5xl">{block.title}</h2>
          <p className="mt-5 text-base leading-relaxed text-white/65 md:text-lg">
            {block.introRich ? (
              <RichTextParts
                parts={block.introRich}
                className={GUIDE_INTERNAL_LINK_CLASS}
                emphasisClassName={LOCATION_KEYWORD_EMPHASIS_CLASS}
                highlightClassName={LOCATION_KEYWORD_HIGHLIGHT_CLASS}
                samePageSlug={pageSlug}
              />
            ) : (
              block.intro
            )}
          </p>
        </motion.div>

        {block.image && !listPlaces ? (
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className={`mb-12 overflow-hidden border ${v.border} ${showcasePlaces ? "mx-auto max-w-4xl" : ""}`}
          >
            <img
              src={block.image}
              alt={`${block.title} — ${shortName}, Chennai`}
              className="h-[240px] w-full object-cover md:h-[320px]"
              loading="lazy"
            />
          </motion.div>
        ) : null}

        {block.placesTitle ? (
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className={block.placesLayout === "showcase" || block.placesLayout === "list" ? "mb-8 text-center md:mb-10" : "mb-6 md:mb-8"}
          >
            <h3 className="font-display text-2xl text-[#d8c58b] md:text-3xl">{block.placesTitle}</h3>
          </motion.div>
        ) : null}

        {block.placesLayout === "showcase" ? (
          <GuidePlacesShowcase
            places={block.places}
            fallbackImage={block.image ?? ""}
            shortName={shortName}
            stripeClass={variant === "sightseeing" ? "from-emerald-400 via-emerald-500/80 to-transparent" : "from-amber-400 via-amber-500/80 to-transparent"}
          />
        ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {block.places.map((place, i) => (
            <motion.article
              key={place.name}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-30px" }}
              variants={fadeUp}
              transition={{ delay: (i % 2) * 0.06 }}
              className={`border border-white/10 bg-gradient-to-br from-white/[0.06] to-transparent p-6 transition-colors ${v.cardHover}`}
            >
              <span className={`font-mono text-[0.65rem] uppercase tracking-[0.28em] ${v.accent}`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 font-display text-xl text-white md:text-2xl">{place.name}</h3>
              {place.tagline ? <p className="mt-1 text-xs uppercase tracking-[0.18em] text-white/45">{place.tagline}</p> : null}
              <p className="mt-3 text-sm leading-relaxed text-white/60 md:text-base">{place.description}</p>
            </motion.article>
          ))}
        </div>
        )}

        {block.closing && !listPlaces ? (
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mt-10 max-w-3xl text-sm leading-relaxed text-white/50 md:text-base"
          >
            {block.closing}
          </motion.p>
        ) : null}
      </div>
    </section>
  );
}
