import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { fadeIn, fadeUp } from "@/lib/section-motion";
import { RichTextParts, type RichTextPart, LOCATION_KEYWORD_EMPHASIS_CLASS, LOCATION_KEYWORD_HIGHLIGHT_CLASS, LOCATION_KEYWORD_LINK_CLASS } from "@/lib/richText";

const STORY_INTERNAL_LINK_CLASS = LOCATION_KEYWORD_LINK_CLASS;

type Props = {
  title: string;
  body: string;
  bodyParagraphsRich?: RichTextPart[][];
  pageSlug: string;
  image: string;
  imageAlt: string;
  shortName: string;
  index: number;
  sectionLabel?: string;
};

function SectionBody({
  body,
  bodyParagraphsRich,
  pageSlug,
}: {
  body: string;
  bodyParagraphsRich?: RichTextPart[][];
  pageSlug: string;
}) {
  if (bodyParagraphsRich?.length) {
    return (
      <div className="max-w-xl space-y-4 text-base leading-relaxed text-white/65 md:text-lg">
        {bodyParagraphsRich.map((parts, index) => (
          <p key={index}>
            <RichTextParts
              parts={parts}
              className={STORY_INTERNAL_LINK_CLASS}
              emphasisClassName={LOCATION_KEYWORD_EMPHASIS_CLASS}
              highlightClassName={LOCATION_KEYWORD_HIGHLIGHT_CLASS}
              samePageSlug={pageSlug}
            />
          </p>
        ))}
      </div>
    );
  }

  const paragraphs = body.split(/\n\n+/).filter(Boolean);
  return (
    <div className="max-w-xl space-y-4 text-base leading-relaxed text-white/65 md:text-lg">
      {paragraphs.map((paragraph) => (
        <p key={paragraph.slice(0, 56)}>{paragraph}</p>
      ))}
    </div>
  );
}

export function ChennaiLocationStorySection({
  title,
  body,
  bodyParagraphsRich,
  pageSlug,
  image,
  imageAlt,
  shortName,
  index,
  sectionLabel,
}: Props) {
  const label = sectionLabel ?? `${shortName} / ${String(index + 1).padStart(2, "0")}`;
  return (
    <section className="border-b border-white/10 py-20 md:py-28">
      <div
        className={`mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20 lg:px-10 ${index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}
      >
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="location-image-frame relative">
          <div className="location-image-frame__outer" aria-hidden="true" />
          <div className="location-image-frame__corner location-image-frame__corner--top" aria-hidden="true" />
          <div className="location-image-frame__corner location-image-frame__corner--bottom" aria-hidden="true" />
          <div className="relative overflow-hidden border border-white/20 bg-[#0b0b0b] p-2">
            <img src={image} alt={imageAlt} className="relative h-[420px] w-full object-cover md:h-[560px]" loading="lazy" />
            <div className="location-image-frame__scan" aria-hidden="true" />
            <span className="absolute bottom-5 left-5 border border-white/30 bg-black/70 px-3 py-1 text-[0.55rem] uppercase tracking-[0.28em] text-white/75">
              {label}
            </span>
          </div>
        </motion.div>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
          <p className="mb-4 text-xs uppercase tracking-[0.38em] text-gold">{label}</p>
          <h2 className="mb-6 font-display text-4xl leading-tight text-[#735c14] md:text-5xl">{title}</h2>
          <SectionBody body={body} bodyParagraphsRich={bodyParagraphsRich} pageSlug={pageSlug} />
          <a href="#contact" className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold transition-colors hover:text-gold-soft">
            Enquire privately <ArrowRight size={15} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
