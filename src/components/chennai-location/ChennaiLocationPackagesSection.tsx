import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import { RATES_PACKAGES } from "@/constants/homepage";
import { fadeUp } from "@/lib/section-motion";

type Props = {
  shortName: string;
  areaName: string;
};

function packageCardClass(featured: boolean) {
  return `location-package-card group relative flex flex-col overflow-hidden border p-7 transition-all duration-500 md:p-8 ${
    featured
      ? "is-featured border-pink-400/80 bg-gradient-to-b from-pink-950/35 to-black shadow-[0_24px_70px_-30px_rgba(236,72,153,0.7)] md:-translate-y-3"
      : "border-white/15 bg-black/70 hover:-translate-y-2 hover:border-pink-300/60"
  }`;
}

function LocationPackageCard({ featured, label, duration, price, features }: (typeof RATES_PACKAGES.packages)[number]) {
  return (
    <>
      <div className="location-package-card__shine" aria-hidden="true" />
      {featured ? (
        <span className="absolute right-5 top-5 border border-pink-300/50 bg-pink-400/10 px-3 py-1 text-[0.55rem] uppercase tracking-[0.25em] text-pink-200">
          Most requested
        </span>
      ) : null}
      <p className="relative text-xs uppercase tracking-[0.35em] text-pink-300">{label}</p>
      <h3 className="relative mt-5 font-display text-4xl text-white md:text-5xl">{duration}</h3>
      <p className="relative mt-2 font-display text-3xl italic text-[#d8c58b]">{price}</p>
      <div className="relative my-7 h-px bg-gradient-to-r from-pink-400/70 via-white/15 to-transparent" />
      <ul className="relative mb-8 flex-1 space-y-4">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm leading-relaxed text-white/70">
            <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-pink-300" />
            {feature}
          </li>
        ))}
      </ul>
      <a
        href="#contact"
        className={`relative inline-flex items-center justify-center gap-2 ${featured ? "btn-gold" : "btn-gold-outline"}`}
      >
        Book this package <ArrowRight size={15} />
      </a>
    </>
  );
}

export function ChennaiLocationPackagesSection({ shortName, areaName }: Props) {
  const packages = RATES_PACKAGES.packages;
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % packages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [packages.length]);

  const next = () => setCurrent((prev) => (prev + 1) % packages.length);
  const prev = () => setCurrent((prev) => (prev - 1 + packages.length) % packages.length);

  return (
    <section id="packages" className="location-packages relative overflow-hidden border-b border-white/10 bg-[#070507] py-20 md:py-28">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 10% 30%, rgba(236, 72, 153, 0.12), transparent 26%), radial-gradient(circle at 90% 70%, rgba(168, 85, 247, 0.09), transparent 28%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mx-auto mb-12 max-w-3xl text-center md:mb-16"
        >
          <p className="mb-4 text-xs uppercase tracking-[0.42em] text-pink-300">Rates & packages · {shortName}</p>
          <h2 className="font-display text-4xl leading-tight text-[#b08c16] md:text-6xl">Choose the pace of your evening</h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-white/60 md:text-base">
            Flexible options for a short date, an unhurried evening or a full night in {areaName}. Every package is coordinated
            privately and confirmed around your schedule.
          </p>
        </motion.div>

        <div className="hidden gap-5 md:grid md:grid-cols-3 md:gap-6">
          {packages.map((pkg, index) => (
            <motion.article
              key={pkg.duration}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              variants={fadeUp}
              transition={{ delay: index * 0.12 }}
              className={packageCardClass(pkg.featured)}
            >
              <LocationPackageCard {...pkg} />
            </motion.article>
          ))}
        </div>

        <div className="relative flex min-h-[480px] items-center justify-center md:hidden">
          <button
            type="button"
            onClick={prev}
            className="absolute left-0 z-10 rounded-full border border-white/15 bg-black/70 p-2 transition hover:border-pink-300/50"
            aria-label="Previous package"
          >
            <ChevronLeft size={22} className="text-white" />
          </button>

          <div className="flex w-full max-w-sm items-center justify-center overflow-hidden px-10">
            <AnimatePresence mode="wait">
              <motion.article
                key={current}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.35 }}
                className={`${packageCardClass(packages[current].featured)} w-full`}
              >
                <LocationPackageCard {...packages[current]} />
              </motion.article>
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={next}
            className="absolute right-0 z-10 rounded-full border border-white/15 bg-black/70 p-2 transition hover:border-pink-300/50"
            aria-label="Next package"
          >
            <ChevronRight size={22} className="text-white" />
          </button>

          <div className="absolute bottom-0 left-0 right-0 flex justify-center gap-2" aria-hidden>
            {packages.map((pkg, i) => (
              <span
                key={pkg.duration}
                className={`h-1.5 rounded-full transition-all ${i === current ? "w-6 bg-pink-400" : "w-1.5 bg-white/25"}`}
              />
            ))}
          </div>
        </div>

        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mt-8 text-center text-xs tracking-wide text-white/40"
        >
          Need something tailored? Tell our concierge your preferred duration, area and timing for a custom quote.
        </motion.p>
      </div>
    </section>
  );
}
