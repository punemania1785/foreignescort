import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ABOUT_CATEGORIES } from "@/constants/aboutPage";
import { fadeUp } from "@/lib/section-motion";

const focus =
  "cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c9a96e]";

type PageCategoriesSectionProps = {
  intro?: string;
  cardHref?: string;
};

export function PageCategoriesSection({
  intro = "Four ways the desk is booked. Small cards, same standard — pick the shape of the evening and we match a companion to it.",
  cardHref = "/#portfolio",
}: PageCategoriesSectionProps) {
  const reveal = {
    initial: "hidden" as const,
    whileInView: "visible" as const,
    viewport: { once: true, margin: "-40px" },
    variants: fadeUp,
  };

  return (
    <section className="border-t border-white/10 bg-[#070707]">
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <motion.div {...reveal} className="mx-auto max-w-2xl text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-[#c9a96e]">Available now</p>
          <h2 className="mt-4 font-display text-4xl text-white md:text-5xl">Categories</h2>
          <p className="mt-4 text-sm leading-relaxed text-white/65 md:text-base">{intro}</p>
        </motion.div>

        <ul className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {ABOUT_CATEGORIES.map((category, index) => (
            <motion.li
              key={category.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              variants={fadeUp}
              transition={{ delay: index * 0.07 }}
            >
              <a href={cardHref} className={`about-category-card group block ${focus}`}>
                <div className="about-category-card__light" aria-hidden />
                <div className="about-category-card__image-wrap">
                  <img src={category.image} alt={category.title} loading="lazy" className="about-category-card__image" />
                  <div className="about-category-card__overlay" aria-hidden />
                  <span className="about-category-card__index">0{index + 1}</span>
                </div>
                <div className="about-category-card__body">
                  <h3 className="font-display text-lg leading-tight text-white transition-colors duration-300 group-hover:text-[#e0a100] md:text-xl">
                    {category.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-[0.68rem] leading-relaxed text-white/55 md:text-xs">
                    {category.desc}
                  </p>
                  <span className="about-category-card__cta">
                    View roster
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </span>
                </div>
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
