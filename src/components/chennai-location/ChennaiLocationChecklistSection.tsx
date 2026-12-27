import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { ChennaiChecklistSection } from "@/constants/chennaiLocationPages/types";
import { EASE, fadeIn, fadeUp } from "@/lib/section-motion";

type Props = {
  content: ChennaiChecklistSection;
  shortName: string;
  areaName: string;
  index: number;
};

function useMobileChecklistMotion() {
  const [enabled, setEnabled] = useState(() => {
    if (typeof window === "undefined") return false;
    return (
      window.matchMedia("(max-width: 767px)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  });

  useEffect(() => {
    const narrow = window.matchMedia("(max-width: 767px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => setEnabled(narrow.matches && !reduced.matches);
    update();
    narrow.addEventListener("change", update);
    reduced.addEventListener("change", update);
    return () => {
      narrow.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
    };
  }, []);

  return enabled;
}

const checklistListVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.14, delayChildren: 0.06 },
  },
};

function checklistItemVariants(mobileMotion: boolean) {
  return {
    hidden: (i: number) => ({
      opacity: mobileMotion ? 0 : 1,
      x: mobileMotion ? (i % 2 === 0 ? -52 : 52) : 0,
    }),
    visible: {
      opacity: 1,
      x: 0,
      transition: mobileMotion ? { duration: 0.72, ease: EASE } : { duration: 0 },
    },
  };
}

export function ChennaiLocationChecklistSection({ content, shortName, areaName, index }: Props) {
  const mobileMotion = useMobileChecklistMotion();
  const itemVariants = checklistItemVariants(mobileMotion);

  return (
    <section className="border-b border-white/10 bg-[#070707] py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div
          className={`grid items-start gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-12 ${index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}
        >
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="location-image-frame relative">
            <div className="location-image-frame__outer" aria-hidden="true" />
            <div className="relative overflow-hidden border border-white/20 bg-[#0b0b0b] p-1.5">
              <img
                src={content.image}
                alt={`${content.title} — ${areaName}`}
                className="relative h-[220px] w-full object-cover sm:h-[260px] md:h-[300px]"
                loading="lazy"
              />
            </div>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <p className="mb-3 text-xs uppercase tracking-[0.38em] text-gold">{shortName} · Before you book</p>
            <h2 className="font-display text-3xl leading-tight text-[#735c14] md:text-4xl lg:text-[2.35rem]">{content.title}</h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/62 md:text-lg">{content.intro}</p>
          </motion.div>
        </div>

        <motion.ul
          initial={mobileMotion ? "hidden" : false}
          whileInView={mobileMotion ? "visible" : undefined}
          viewport={{ once: true, margin: "-8%" }}
          variants={mobileMotion ? checklistListVariants : undefined}
          className="mt-10 grid list-none gap-2.5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-3"
        >
          {content.items.map((item, i) => (
            <motion.li
              key={item.label}
              custom={i}
              variants={mobileMotion ? itemVariants : undefined}
              className="group relative flex items-center gap-3 overflow-hidden border border-white/[0.08] bg-gradient-to-r from-white/[0.04] to-transparent py-3 pl-3 pr-4 transition-colors duration-300 hover:border-[#c9a96e]/35 hover:from-[#c9a96e]/[0.06]"
            >
              <span
                className="pointer-events-none absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-[#c9a96e]/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100"
                aria-hidden
              />
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#c9a96e]/25 bg-black/40 font-mono text-[0.6rem] tracking-[0.12em] text-[#d8c58b] transition-colors group-hover:border-[#c9a96e]/50 group-hover:text-gold"
                aria-hidden
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-sm leading-snug text-white/80 md:text-[0.9375rem]">{item.label}</span>
            </motion.li>
          ))}
        </motion.ul>

        <div className="mt-8 flex justify-center lg:mt-10">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold transition-colors hover:text-gold-soft"
          >
            Enquire privately <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
