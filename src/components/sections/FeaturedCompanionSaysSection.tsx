import { motion } from "framer-motion";
import { FEATURED_COMPANION_SAYS } from "@/constants/homepage";
import { fadeUp } from "@/lib/section-motion";

const { eyebrow, title, quote, author, cta, ctaHref, image, imageAlt } = FEATURED_COMPANION_SAYS;

export function FeaturedCompanionSaysSection() {
  return (
    <section
      className="relative overflow-hidden bg-black"
      aria-labelledby="featured-companion-says-heading"
    >
      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] lg:min-h-[min(92vh,720px)]">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="relative z-10 flex flex-col justify-center px-6 py-16 sm:px-10 md:px-14 lg:py-24 lg:pl-14 lg:pr-10 xl:pl-20"
        >
          <p className="text-gold text-xs uppercase tracking-[0.4em] mb-4">{eyebrow}</p>
          <h2
            id="featured-companion-says-heading"
            className="max-w-lg font-display text-4xl leading-tight text-[#735c14] md:text-5xl"
          >
            {title}
          </h2>

          <blockquote className="mt-8 max-w-xl font-display text-lg leading-relaxed italic text-offwhite md:mt-10 md:text-xl">
            &ldquo;{quote}&rdquo;
          </blockquote>

          <p className="mt-6 max-w-xl text-right text-xs uppercase tracking-[0.25em] text-gold">
            — {author}
          </p>

          <a href={ctaHref} className="btn-gold-outline mt-10 inline-flex">
            {cta}
          </a>
        </motion.div>

        <div className="relative min-h-[min(72vw,420px)] lg:min-h-0">
          <img
            src={image}
            alt={imageAlt}
            width={1200}
            height={1400}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-[center_20%] lg:object-center"
          />
          {/* Feather into black — matches reference left blend */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent lg:via-black/45"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/25 md:hidden"
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}
