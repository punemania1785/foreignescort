import { motion } from "framer-motion";
import { ArrowRight, Building2, ChevronRight, MapPin, Shield } from "lucide-react";
import { ExternalHttpLink } from "@/components/ExternalHttpLink";
import type { ChennaiFeaturedHotel, ChennaiHotelsBlock } from "@/constants/chennaiLocationPages/types";
import { fadeIn, fadeUp } from "@/lib/section-motion";
import { RichTextParts, LOCATION_KEYWORD_EMPHASIS_CLASS, LOCATION_KEYWORD_EMPHASIS_CLASS_ON_BEIGE, LOCATION_KEYWORD_HIGHLIGHT_CLASS, LOCATION_KEYWORD_HIGHLIGHT_CLASS_ON_BEIGE, LOCATION_KEYWORD_LINK_CLASS, LOCATION_KEYWORD_LINK_CLASS_ON_BEIGE } from "@/lib/richText";

const HOTELS_INTERNAL_LINK_CLASS = LOCATION_KEYWORD_LINK_CLASS_ON_BEIGE;

const HOTELS_INTERNAL_LINK_CLASS_ON_DARK = LOCATION_KEYWORD_LINK_CLASS;

const hotelShowcaseCardSurface =
  "overflow-hidden rounded-sm border border-[#735c14]/22 bg-[#ebe4d8] shadow-[0_10px_36px_rgba(0,0,0,0.35)] transition-all duration-300 hover:border-[#c9a96e]/55 hover:shadow-[0_14px_44px_rgba(0,0,0,0.45)]";

type Props = {
  hotels: ChennaiHotelsBlock;
  shortName: string;
  pageSlug: string;
  areaCity?: string;
};

type HotelsLayoutProps = Props & { compact?: boolean };

const cardSurface =
  "rounded-sm border border-[#1c1915]/10 bg-[#fffcf7] p-6 shadow-[0_8px_30px_rgba(28,25,21,0.06)] transition-all duration-300 hover:border-[#735c14]/35 hover:shadow-[0_12px_40px_rgba(28,25,21,0.1)] md:p-7";

function HotelProse({
  hotels,
  pageSlug,
  className = "space-y-4 text-base leading-relaxed text-[#1c1915]/78 md:text-lg",
  linkClassName = HOTELS_INTERNAL_LINK_CLASS,
  emphasisClassName = LOCATION_KEYWORD_EMPHASIS_CLASS_ON_BEIGE,
  highlightClassName = LOCATION_KEYWORD_HIGHLIGHT_CLASS_ON_BEIGE,
}: {
  hotels: ChennaiHotelsBlock;
  pageSlug: string;
  className?: string;
  linkClassName?: string;
  emphasisClassName?: string;
  highlightClassName?: string;
}) {
  return (
    <div className={className}>
      {hotels.paragraphsRich?.length
        ? hotels.paragraphsRich.map((parts, index) => (
            <p key={index}>
              <RichTextParts
                parts={parts}
                className={linkClassName}
                emphasisClassName={emphasisClassName}
                highlightClassName={highlightClassName}
                samePageSlug={pageSlug}
              />
            </p>
          ))
        : hotels.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
    </div>
  );
}

function HotelShowcaseListCard({
  hotel,
  fallbackImage,
  shortName,
}: {
  hotel: ChennaiFeaturedHotel;
  fallbackImage: string;
  shortName: string;
}) {
  const photo = hotel.image ?? fallbackImage;
  const pills =
    hotel.amenityPills ??
    hotel.tagline
      ?.split("·")
      .map((part) => part.trim())
      .filter(Boolean) ??
    [];
  const category = hotel.categoryBadge ?? "HOTEL · CHENNAI";
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${hotel.name}, ${hotel.address}`)}`;
  return (
    <li className="list-none">
      <div className={`${hotelShowcaseCardSurface} group`}>
        <article className="flex flex-col overflow-hidden bg-[#fffcf7] md:flex-row md:items-stretch">
          <div className="relative aspect-[16/11] max-h-[280px] w-full shrink-0 overflow-hidden sm:aspect-[5/4] md:aspect-auto md:max-h-none md:w-[min(42%,360px)] md:min-h-[220px] md:self-stretch">
            <img
              src={photo}
              alt={`${hotel.name} — hotel near ${shortName}, Chennai`}
              className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
              loading="lazy"
            />
            <span className="absolute left-3 top-3 z-[1] max-w-[85%] border border-white/20 bg-black/80 px-2.5 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-gold sm:text-[0.6rem]">
              {category}
            </span>
            <span className="absolute right-3 top-3 z-[1] inline-flex items-center gap-1.5 border border-emerald-400/30 bg-black/80 px-2 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.12em] text-emerald-200/95 sm:text-[0.6rem]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden />
              Rooms available
            </span>
          </div>

          <div className="flex flex-1 flex-col p-5 md:p-6 lg:p-7">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h4 className="font-display text-xl leading-snug text-[#1c1915] md:text-2xl">{hotel.name}</h4>
              {hotel.tagline ? (
                <span className="text-[0.65rem] uppercase tracking-[0.18em] text-[#735c14]/90">{hotel.tagline}</span>
              ) : null}
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#1c1915]/55">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={13} className="text-[#735c14]" aria-hidden />
                {shortName}, Chennai
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Building2 size={13} className="text-[#735c14]" aria-hidden />
                Hotel property
              </span>
            </div>

            {pills.length > 0 ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {pills.slice(0, 3).map((pill) => (
                  <span
                    key={pill}
                    className="border border-[#735c14]/30 bg-[#f3eee6] px-2.5 py-1 text-[0.6rem] uppercase tracking-[0.14em] text-[#5c4a1a]"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            ) : null}

            <p className="mt-4 flex-1 text-sm leading-relaxed text-[#1c1915]/68 md:text-[0.9375rem]">{hotel.description}</p>

            <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-[#1c1915]/50">
              <MapPin size={13} className="mt-0.5 shrink-0 text-[#735c14]/80" aria-hidden />
              <span>{hotel.address}</span>
            </p>

            <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
              <ExternalHttpLink
                href={mapsHref}
                className="inline-flex items-center justify-center gap-2 border border-[#5c4a1a] bg-[#735c14] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#fffcf7] shadow-sm transition-colors hover:border-[#5c4a1a] hover:bg-[#5c4a1a]"
              >
                View on map <ArrowRight size={14} aria-hidden />
              </ExternalHttpLink>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 border-2 border-[#735c14]/55 bg-[#fffcf7] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#5c4a1a] transition-colors hover:border-[#735c14] hover:bg-[#f3eee6]"
              >
                Plan your stay <ChevronRight size={14} aria-hidden />
              </a>
            </div>
          </div>
        </article>
      </div>
    </li>
  );
}

function FeaturedHotelCard({
  hotel,
  index,
  fallbackImage,
  pageSlug,
  shortName,
  variant,
}: {
  hotel: ChennaiFeaturedHotel;
  index: number;
  fallbackImage: string;
  pageSlug: string;
  shortName: string;
  variant: "default";
}) {
  return (
    <article className={`${cardSurface} group flex h-full flex-col`}>
      <div className="mb-4 flex items-center justify-between gap-2">
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.28em] text-[#735c14]/80">{String(index + 1).padStart(2, "0")}</span>
        <span className="h-px flex-1 bg-gradient-to-r from-[#735c14]/25 to-transparent" aria-hidden />
      </div>
      <h4 className="font-display text-xl leading-snug text-[#1c1915] group-hover:text-[#735c14] md:text-2xl">{hotel.name}</h4>
      {hotel.tagline ? <p className="mt-2 text-[0.65rem] uppercase tracking-[0.22em] text-[#735c14]/90">{hotel.tagline}</p> : null}
      <p className="mt-4 flex-1 text-sm leading-relaxed text-[#1c1915]/65 md:text-[0.9375rem]">
        {hotel.descriptionRich ? (
          <RichTextParts parts={hotel.descriptionRich} className={HOTELS_INTERNAL_LINK_CLASS} samePageSlug={pageSlug} />
        ) : (
          hotel.description
        )}
      </p>
      <p className="mt-5 flex items-start gap-2 border-t border-[#1c1915]/08 pt-4 text-sm text-[#1c1915]/55">
        <MapPin size={15} className="mt-0.5 shrink-0 text-[#735c14]" aria-hidden />
        <span>{hotel.address}</span>
      </p>
    </article>
  );
}

function ChennaiHotelsShowcaseLayout({ hotels, shortName, pageSlug, areaCity = "Chennai" }: Props) {
  const hasFeatured = (hotels.featuredHotels?.length ?? 0) > 0;
  const proseBlocks = [...(hotels.extraBlock ? [hotels.extraBlock] : []), ...(hotels.extraBlocks ?? [])];
  const eyebrow = hotels.introEyebrow ?? `Stays · ${shortName}`;

  return (
    <section
      id="location-hotels"
      className="chennai-hotels-band chennai-hotels-band--showcase relative overflow-hidden border-y border-white/10 bg-black py-20 text-white md:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 70% 45% at 50% 0%, rgba(201,169,110,0.12), transparent 55%), radial-gradient(ellipse 50% 35% at 100% 80%, rgba(140,13,90,0.08), transparent 50%)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <motion.header
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="mb-3 flex items-center justify-center gap-2 text-xs uppercase tracking-[0.4em] text-gold">
            <Building2 size={14} aria-hidden />
            {eyebrow}
          </p>
          <h2 className="font-display text-4xl leading-tight text-[#b08c16] md:text-5xl lg:text-6xl">{hotels.title}</h2>
        </motion.header>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mx-auto mt-8 max-w-3xl text-center md:mt-10"
        >
          <HotelProse
            hotels={hotels}
            pageSlug={pageSlug}
            className="space-y-4 text-base leading-relaxed text-white/62 md:text-lg"
            linkClassName={HOTELS_INTERNAL_LINK_CLASS_ON_DARK}
            emphasisClassName={LOCATION_KEYWORD_EMPHASIS_CLASS}
            highlightClassName={LOCATION_KEYWORD_HIGHLIGHT_CLASS}
          />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="mt-10 overflow-hidden rounded-sm border border-white/15 bg-[#0b0b0b] p-1.5 shadow-[0_14px_44px_rgba(0,0,0,0.45)] md:mt-12"
        >
          <img
            src={hotels.image}
            alt={`Luxury hotels and stays near ${shortName}, ${areaCity}`}
            className="max-h-[420px] w-full rounded-sm object-cover object-center md:max-h-[480px]"
            loading="lazy"
          />
        </motion.div>

        {hasFeatured ? (
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mt-16 md:mt-20">
            <div className="mb-6 max-w-3xl">
              <p className="mb-2 text-[0.65rem] uppercase tracking-[0.32em] text-gold/90">Properties to compare</p>
              <h3 className="font-display text-2xl text-[#b08c16] md:text-3xl lg:text-4xl">{hotels.featuredTitle}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/55 md:text-base">
                Browse each property like a stay listing—photo, amenities, and address—then confirm rates and guest policies on the
                hotel&apos;s official site.
              </p>
            </div>

            <ul className="flex flex-col gap-5 md:gap-6">
              {hotels.featuredHotels!.map((hotel) => (
                <HotelShowcaseListCard key={hotel.name} hotel={hotel} fallbackImage={hotels.image} shortName={shortName} />
              ))}
            </ul>

            {hotels.closingNote ? (
              <p className="mt-8 rounded-sm border border-[#735c14]/20 bg-[#fffcf7]/90 px-5 py-4 text-sm leading-relaxed text-[#1c1915]/65 md:px-6 md:text-base">
                {hotels.closingNote}
              </p>
            ) : null}
          </motion.div>
        ) : null}

        {proseBlocks.length > 0 ? (
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mx-auto mt-16 max-w-3xl border-t border-white/10 pt-12 text-center md:mt-20 md:pt-14"
          >
            {proseBlocks.map((block) => (
              <div key={block.title} className="space-y-5">
                <h3 className="font-display text-2xl leading-snug text-[#b08c16] md:text-3xl">{block.title}</h3>
                <div className="space-y-4 text-base leading-relaxed text-white/62 md:text-lg">
                  {block.paragraphs.map((p) => (
                    <p key={p.slice(0, 36)}>{p}</p>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        ) : null}
      </div>
    </section>
  );
}

export function ChennaiLocationHotelsSection({ hotels, shortName, pageSlug, areaCity = "Chennai" }: Props) {
  if (hotels.layout === "showcase") {
    return <ChennaiHotelsShowcaseLayout hotels={hotels} shortName={shortName} pageSlug={pageSlug} areaCity={areaCity} />;
  }

  if (hotels.layout === "showcaseOnMd") {
    return (
      <>
        <div className="md:hidden">
          <ChennaiHotelsDefaultLayout hotels={hotels} shortName={shortName} pageSlug={pageSlug} areaCity={areaCity} compact />
        </div>
        <div className="hidden md:block">
          <ChennaiHotelsShowcaseLayout hotels={hotels} shortName={shortName} pageSlug={pageSlug} areaCity={areaCity} />
        </div>
      </>
    );
  }

  return <ChennaiHotelsDefaultLayout hotels={hotels} shortName={shortName} pageSlug={pageSlug} areaCity={areaCity} />;
}

function ChennaiHotelsDefaultLayout({ hotels, shortName, pageSlug, areaCity = "Chennai", compact = false }: HotelsLayoutProps) {
  const hasAreas = (hotels.areas?.length ?? 0) > 0;
  const hasFeatured = !compact && (hotels.featuredHotels?.length ?? 0) > 0;
  const proseBlocks = compact
    ? []
    : [...(hotels.extraBlock ? [hotels.extraBlock] : []), ...(hotels.extraBlocks ?? [])];

  return (
    <section
      id="location-hotels"
      className="chennai-hotels-band relative overflow-hidden border-y border-[#c9a96e]/25 bg-[#ebe4d8] py-20 text-[#1c1915] md:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 90% 60% at 0% 0%, rgba(255,252,247,0.9), transparent 50%), radial-gradient(ellipse 70% 50% at 100% 100%, rgba(201,169,110,0.15), transparent 55%)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12 max-w-3xl">
          <p className="mb-3 flex items-center gap-2 text-xs uppercase tracking-[0.4em] text-[#735c14]">
            <Building2 size={14} /> Stays · {shortName}
          </p>
          <h2 className="font-display text-4xl leading-tight text-[#5c4a1a] md:text-5xl lg:text-6xl">{hotels.title}</h2>
        </motion.div>

        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="chennai-hotels-band__visual overflow-hidden rounded-sm border border-[#1c1915]/12 bg-[#fffcf7] p-2 shadow-[0_12px_40px_rgba(28,25,21,0.08)]"
          >
            <img
              src={hotels.image}
              alt={`Hotels and resorts near ${shortName}, ${areaCity}`}
              className="h-[300px] w-full rounded-sm object-cover md:h-[420px]"
              loading="lazy"
            />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="rounded-sm border border-[#1c1915]/08 bg-[#fffcf7]/80 p-6 backdrop-blur-sm md:p-8"
          >
            <HotelProse hotels={hotels} pageSlug={pageSlug} />
          </motion.div>
        </div>

        {hasFeatured ? (
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mt-16 md:mt-20">
            <div className="mb-8 flex flex-col gap-3 border-b border-[#1c1915]/12 pb-6 md:flex-row md:items-end md:justify-between">
              <h3 className="font-display text-2xl text-[#5c4a1a] md:text-3xl lg:text-4xl">{hotels.featuredTitle}</h3>
              <p className="max-w-md text-sm leading-relaxed text-[#1c1915]/55 md:text-right">
                Compare official sites for rates, amenities, and guest policies.
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {hotels.featuredHotels!.map((hotel, i) => (
                <FeaturedHotelCard
                  key={hotel.name}
                  hotel={hotel}
                  index={i}
                  fallbackImage={hotels.image}
                  pageSlug={pageSlug}
                  shortName={shortName}
                  variant="default"
                />
              ))}
            </div>
            {hotels.closingNote ? (
              <p className="mt-8 rounded-sm border border-[#735c14]/20 bg-[#fffcf7]/90 px-5 py-4 text-sm leading-relaxed text-[#1c1915]/65 md:px-6 md:text-base">
                {hotels.closingNote}
              </p>
            ) : null}
          </motion.div>
        ) : null}

        {hasAreas && hotels.areasTitle ? (
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mt-16 md:mt-20">
            <h3 className="mb-8 flex items-center gap-2 font-display text-2xl text-[#5c4a1a] md:text-3xl">
              <MapPin size={22} className="text-[#735c14]" />
              {hotels.areasTitle}
            </h3>
            <div className="grid gap-5 sm:grid-cols-2">
              {hotels.areas!.map((area, i) => (
                <article key={area.name} className={`${cardSurface} group`}>
                  <span className="font-mono text-[0.65rem] uppercase tracking-[0.28em] text-[#735c14]/80">{String(i + 1).padStart(2, "0")}</span>
                  <h4 className="mt-2 font-display text-xl text-[#1c1915] group-hover:text-[#735c14]">{area.name}</h4>
                  <p className="mt-3 text-sm leading-relaxed text-[#1c1915]/65">{area.description}</p>
                </article>
              ))}
            </div>
          </motion.div>
        ) : null}

        {proseBlocks.length > 0 ? (
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mt-16 grid gap-5 md:mt-20 md:grid-cols-2"
          >
            {proseBlocks.map((block) => (
              <article key={block.title} className={`${cardSurface} md:flex md:flex-col`}>
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#735c14]/25 bg-[#f3eee6]">
                  <Shield size={18} className="text-[#735c14]" aria-hidden />
                </div>
                <h3 className="font-display text-xl leading-snug text-[#5c4a1a] md:text-2xl">{block.title}</h3>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#1c1915]/72 md:text-base">
                  {block.paragraphs.map((p) => (
                    <p key={p.slice(0, 36)}>{p}</p>
                  ))}
                </div>
              </article>
            ))}
          </motion.div>
        ) : null}
      </div>
    </section>
  );
}
