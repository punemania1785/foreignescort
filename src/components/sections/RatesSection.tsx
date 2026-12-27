import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { fadeUp } from "@/lib/section-motion";
import { RATES_PACKAGES } from "@/constants/homepage";
import { HOMEPAGE_SECTION_SEO_KEYWORD } from "@/constants/seoKeywordPlacement";
import { SeoKeywordParagraph } from "@/components/SeoKeywordParagraph";

export function RatesSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % RATES_PACKAGES.packages.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  const next = () => {
    setCurrent((prev) => (prev + 1) % RATES_PACKAGES.packages.length);
  };

  const prev = () => {
    setCurrent((prev) => (prev - 1 + RATES_PACKAGES.packages.length) % RATES_PACKAGES.packages.length);
  };

  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <SectionHeading eyebrow={RATES_PACKAGES.eyebrow} title={RATES_PACKAGES.title} />
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center text-offwhite/70 max-w-2xl mx-auto -mt-10 mb-14 leading-relaxed"
        >
          <SeoKeywordParagraph as="span" text={RATES_PACKAGES.subtitle} keyword={HOMEPAGE_SECTION_SEO_KEYWORD.rates} />
        </motion.p>

        {/* ================= DESKTOP ================= */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 md:gap-8 items-stretch">
          {RATES_PACKAGES.packages.map((pkg, i) => (
            <motion.div
              key={pkg.duration}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeUp}
              transition={{ delay: i * 0.12 }}
              className={`relative flex flex-col p-8 md:p-10 border transition-all duration-500 ${
                pkg.featured
                  ? "border-[#8C0D5A] bg-surface shadow-[0_20px_60px_-20px_rgba(140,13,90,0.35)] md:-translate-y-2"
                  : "border-[#8C0D5A]/30 bg-surface/60 hover:border-[#8C0D5A]"
              }`}
            >
              {pkg.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 badge-gold bg-background">
                  Most Popular
                </span>
              )}
              <p className="text-xs uppercase tracking-[0.35em] text-gold mb-2">{pkg.label}</p>
              <h3 className="text-3xl md:text-4xl text-gradient-gold mb-2">{pkg.duration}</h3>
              <p className="font-display italic text-2xl md:text-3xl text-offwhite mb-6">{pkg.price}</p>
              <ul className="space-y-3 mb-8 flex-1">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <Check size={16} className="text-gold mt-0.5 shrink-0" />
                    <span className="text-sm text-offwhite/80">{f}</span>
                  </li>
                ))}
              </ul>
              <a href="#contact" className={pkg.featured ? "btn-gold text-center" : "btn-gold-outline text-center"}>
                Book Now
              </a>
            </motion.div>
          ))}
        </div>

        {/* ================= MOBILE ================= */}
        <div className="md:hidden relative flex items-center justify-center px-4 min-h-[460px]">
          <button
            onClick={prev}
            className="absolute left-0 z-10 p-2 rounded-full hover:bg-white/5 transition bg-black/40 border border-white/10"
            aria-label="Previous Package"
          >
            <ChevronLeft size={24} className="text-white" />
          </button>

          <div className="w-full overflow-hidden min-h-[440px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.35 }}
                className="w-full max-w-[290px] px-1"
              >
                {(() => {
                  const pkg = RATES_PACKAGES.packages[current];
                  return (
                    <div
                      className="relative flex flex-col p-6 border border-[#8C0D5A] bg-surface shadow-[0_20px_50px_-15px_rgba(140,13,90,0.45)] transition-all duration-500"
                    >
                      {pkg.featured && (
                        <span className="absolute -top-3 left-1/2 -translate-x-1/2 badge-gold bg-background">
                          Most Popular
                        </span>
                      )}
                      <p className="text-xs uppercase tracking-[0.3em] text-gold mb-2">{pkg.label}</p>
                      <h3 className="text-3xl text-gradient-gold mb-2">{pkg.duration}</h3>
                      <p className="font-display italic text-2xl text-offwhite mb-6">{pkg.price}</p>
                      <ul className="space-y-3 mb-8 flex-1">
                        {pkg.features.map((f) => (
                          <li key={f} className="flex items-start gap-3">
                            <Check size={16} className="text-gold mt-0.5 shrink-0" />
                            <span className="text-sm text-offwhite/80">{f}</span>
                          </li>
                        ))}
                      </ul>
                      <a href="#contact" className={pkg.featured ? "btn-gold text-center" : "btn-gold-outline text-center"}>
                        Book Now
                      </a>
                    </div>
                  );
                })()}
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            onClick={next}
            className="absolute right-0 z-10 p-2 rounded-full hover:bg-white/5 transition bg-black/40 border border-white/10"
            aria-label="Next Package"
          >
            <ChevronRight size={24} className="text-white" />
          </button>
        </div>

      </div>
    </section>
  );
}
