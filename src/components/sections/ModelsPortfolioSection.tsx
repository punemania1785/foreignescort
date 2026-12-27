import { motion } from "framer-motion";
import { BadgeCheck } from "lucide-react";
import { MODELS_SECTION } from "@/constants/homepage";
import { ESCORTS_PROFILE_ROSTER_14, escortsProfileImageAlt } from "@/constants/escortsProfileRoster";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { fadeUp } from "@/lib/section-motion";

const cardReveal = {
  hidden: { opacity: 0, y: 14 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: (i % 4) * 0.05, duration: 0.4 },
  }),
};

export function ModelsPortfolioSection() {
  return (
    <section id="portfolio" className="relative overflow-hidden border-y border-white/10 bg-black py-12 md:py-16">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(201, 169, 110, 0.12), transparent 60%), radial-gradient(ellipse 60% 40% at 100% 100%, rgba(140, 13, 90, 0.08), transparent 50%)",
        }}
      />

      <div className="relative mx-auto w-full max-w-full px-3 sm:px-5 lg:max-w-5xl lg:px-8 xl:max-w-6xl">
        <motion.header
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mx-auto mb-6 max-w-2xl text-center md:mb-8"
        >
          <p className="text-[0.65rem] uppercase tracking-[0.4em] text-white/45 sm:text-xs">{MODELS_SECTION.eyebrow}</p>
          <h2 className="mt-2 font-display text-lg font-medium leading-snug text-[#735c14] sm:text-xl md:text-2xl">
            {MODELS_SECTION.title}
          </h2>
          <p className="mt-2 text-[0.7rem] leading-relaxed text-white/55 sm:text-xs">{MODELS_SECTION.subtitle}</p>
        </motion.header>

        <ul className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4 lg:gap-4">
          {ESCORTS_PROFILE_ROSTER_14.map((m, i) => (
            <motion.li
              key={m.name}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-24px" }}
              variants={cardReveal}
              whileHover={{ y: -3 }}
              className="list-none"
            >
              <div className="profile-escort-card group h-full">
                <article className="profile-escort-card__inner flex h-full flex-col overflow-hidden">
                  <div className="relative h-[13rem] overflow-hidden sm:h-[14.5rem] lg:h-[17rem]">
                    <img
                      src={m.image}
                      alt={escortsProfileImageAlt(m.name)}
                      width={360}
                      height={480}
                      loading={i < 4 ? "eager" : "lazy"}
                      className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.05]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/15 to-transparent" />

                    <span className="absolute left-1.5 top-1.5 flex items-center gap-1 border border-gold/35 bg-black/85 px-1.5 py-0.5 text-[0.5rem] font-semibold uppercase tracking-[0.14em] text-gold sm:left-2 sm:top-2 sm:text-[0.55rem]">
                      <BadgeCheck size={10} aria-hidden />
                      Verified
                    </span>
                    <span className="absolute right-1.5 top-1.5 bg-black/85 px-2 py-0.5 text-[0.55rem] font-semibold text-white sm:right-2 sm:top-2 sm:text-xs">
                      {m.price}
                    </span>

                    <div className="absolute bottom-0 left-0 right-0 px-2 pb-2 pt-6 sm:px-2.5 sm:pb-2.5">
                      <h3 className="truncate font-display text-sm text-gold sm:text-base">{m.name}</h3>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-white/10 px-2 py-2 sm:px-2.5 sm:py-2.5">
                    <div className="flex min-w-0 flex-1 flex-wrap gap-1">
                      {m.tags.slice(0, 2).map((t) => (
                        <span
                          key={t}
                          className="truncate border border-gold/20 bg-gold/5 px-1.5 py-0.5 text-[0.5rem] uppercase tracking-[0.1em] text-gold/85 sm:text-[0.55rem]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <WhatsAppLink
                      message={`Hi, I would like to book ${m.name}`}
                      className="shrink-0 text-[0.5rem] font-semibold uppercase tracking-[0.18em] text-gold hover:text-white sm:text-xs"
                    >
                      Book →
                    </WhatsAppLink>
                  </div>
                </article>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
