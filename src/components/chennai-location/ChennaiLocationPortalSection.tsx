import { motion } from "framer-motion";
import { ArrowRight, Clock, FileSearch, Globe, MapPinned, ShieldCheck, Sparkles } from "lucide-react";
import type { ChennaiPortalSection } from "@/constants/chennaiLocationPages/types";
import { fadeIn, fadeUp } from "@/lib/section-motion";

type Props = {
  portal: ChennaiPortalSection;
  shortName: string;
  areaName: string;
  index: number;
};

const whyCardStyle = [
  {
    stripe: "from-[#c9a96e] via-[#e8c872] to-[#a67c00]",
    badge: "bg-[#f3e6c8] text-[#7a5c1a] ring-[#c9a96e]/40",
    icon: MapPinned,
    iconColor: "text-[#9a7b2e]",
  },
  {
    stripe: "from-sky-400 via-sky-500 to-blue-600",
    badge: "bg-sky-100 text-sky-900 ring-sky-300/50",
    icon: FileSearch,
    iconColor: "text-sky-600",
  },
  {
    stripe: "from-teal-400 via-emerald-500 to-teal-700",
    badge: "bg-emerald-100 text-emerald-900 ring-emerald-300/50",
    icon: Clock,
    iconColor: "text-emerald-600",
  },
  {
    stripe: "from-violet-400 via-purple-500 to-indigo-600",
    badge: "bg-violet-100 text-violet-900 ring-violet-300/50",
    icon: Sparkles,
    iconColor: "text-violet-600",
  },
  {
    stripe: "from-rose-400 via-pink-500 to-rose-700",
    badge: "bg-rose-100 text-rose-900 ring-rose-300/50",
    icon: ShieldCheck,
    iconColor: "text-rose-600",
  },
] as const;

export function ChennaiLocationPortalSection({ portal, shortName, areaName, index }: Props) {
  const label = `${shortName} / ${String(index + 1).padStart(2, "0")}`;
  return (
    <section className="border-b border-white/10 bg-[#060608] py-20 md:py-28">
      <div
        className={`mx-auto grid max-w-7xl items-start gap-12 px-6 lg:grid-cols-2 lg:gap-20 lg:px-10 ${index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}
      >
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="location-image-frame relative lg:sticky lg:top-28">
          <div className="location-image-frame__outer" aria-hidden="true" />
          <div className="relative overflow-hidden border border-gold/25 bg-[#0b0b0b] p-2">
            <img
              src={portal.image}
              alt={`${portal.title} — ${areaName}`}
              className="relative h-[380px] w-full object-cover md:h-[520px]"
              loading="lazy"
            />
            <div className="location-image-frame__scan" aria-hidden="true" />
            <span className="absolute bottom-5 left-5 border border-gold/40 bg-black/80 px-3 py-1 text-[0.55rem] uppercase tracking-[0.28em] text-gold">
              {label}
            </span>
          </div>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="min-w-0">
          <p className="mb-4 flex items-center gap-2 text-xs uppercase tracking-[0.38em] text-gold">
            <Globe size={14} className="opacity-80" />
            {label}
          </p>
          <h2 className="mb-8 font-display text-3xl leading-tight text-[#735c14] md:text-4xl lg:text-5xl">{portal.title}</h2>

          <div className="space-y-4 text-base leading-relaxed text-white/65 md:text-lg">
            {portal.intro.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8">
            <h3 className="mb-4 font-display text-xl text-[#735c14] md:text-2xl">{portal.howTitle}</h3>
            <div className="space-y-4 border-l-2 border-gold/40 pl-5 text-base leading-relaxed text-white/65 md:text-lg">
              {portal.howParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 48)}>{paragraph}</p>
              ))}
            </div>
          </div>

          <a
            href="#contact"
            className="mt-10 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold transition-colors hover:text-gold-soft"
          >
            Enquire privately <ArrowRight size={15} />
          </a>
        </motion.div>
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="relative mt-16 border-t border-white/10 bg-black py-12 md:mt-20 md:py-14"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-80"
          style={{
            backgroundImage:
              "radial-gradient(circle at 15% 20%, rgba(201,169,110,0.14), transparent 45%), radial-gradient(circle at 85% 80%, rgba(140,13,90,0.08), transparent 40%)",
          }}
          aria-hidden
        />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <h3 className="mb-8 text-center font-display text-xl text-[#b08c16] md:mb-9 md:text-2xl lg:text-3xl">{portal.whyTitle}</h3>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
            {portal.whyItems.map((item, i) => {
              const style = whyCardStyle[i % whyCardStyle.length];
              const Icon = style.icon;
              return (
                <li
                  key={item.label}
                  className="group relative flex h-full flex-col overflow-hidden rounded-md border border-[#735c14]/22 bg-[#fffcf7] p-4 shadow-[0_8px_28px_rgba(0,0,0,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c9a96e]/45 hover:shadow-[0_14px_36px_rgba(0,0,0,0.45)] md:p-5"
                >
                  <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${style.stripe}`} aria-hidden />
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-full font-mono text-[0.6rem] ring-1 ${style.badge}`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <Icon size={18} className={`shrink-0 ${style.iconColor} opacity-90`} aria-hidden />
                  </div>
                  <p className="font-display text-[0.95rem] leading-snug text-[#1c1915] md:text-base">{item.label}</p>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-[#1c1915]/62 md:text-[0.8125rem]">{item.body}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </motion.div>
    </section>
  );
}
