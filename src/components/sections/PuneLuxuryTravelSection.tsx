import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { PUNE_LUXURY_TRAVEL } from "@/constants/pune";
import { fadeIn, fadeUp } from "@/lib/section-motion";
import { BangaloreRichText } from "./BangaloreEditorialSections";

export function PuneLuxuryTravelSection({
    content = PUNE_LUXURY_TRAVEL,
}: {
    content?: typeof PUNE_LUXURY_TRAVEL;
}) {
    const [expanded, setExpanded] = useState(false);
    const hasMore = content.paragraphs.length > 0;

    return (
        <section
            id="pune-luxury-travel"
            className="bangalore-story border-b border-white/10 py-20 md:py-28"
            aria-labelledby="pune-luxury-travel-title"
        >
            <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20 lg:px-10 lg:[&>*:first-child]:order-2">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeIn}
                    className="bangalore-story__image relative"
                >
                    <img
                        src={content.image}
                        alt={content.imageAlt}
                        width={640}
                        height={800}
                        loading="lazy"
                        decoding="async"
                        className="h-[400px] w-full object-cover object-top md:h-[540px]"
                    />
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUp}
                    className="bangalore-story__copy"
                >
                    <p className="bangalore-kicker mb-4">{content.eyebrow}</p>
                    <h2
                        id="pune-luxury-travel-title"
                        className="mb-6 font-display text-3xl leading-tight text-[#f1d38a] md:text-4xl lg:text-5xl"
                    >
                        {content.title}
                    </h2>
                    <div className="max-w-xl space-y-5 text-base leading-relaxed text-white/65 md:text-lg">
                        <p>
                            <BangaloreRichText parts={content.leadParts} />
                        </p>

                        {hasMore && !expanded && (
                            <button
                                type="button"
                                className="group inline-flex items-center gap-2 border border-white/20 bg-white/5 px-5 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-pink-200 transition-colors hover:border-pink-300/50 hover:bg-white/10 hover:text-pink-100"
                                aria-expanded={false}
                                aria-controls="pune-luxury-travel-more"
                                onClick={() => setExpanded(true)}
                            >
                                Learn more
                                <ChevronDown
                                    size={15}
                                    className="transition-transform group-hover:translate-y-0.5"
                                    aria-hidden="true"
                                />
                            </button>
                        )}

                        <AnimatePresence initial={false}>
                            {expanded && (
                                <motion.div
                                    id="pune-luxury-travel-more"
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                                    className="space-y-5 overflow-hidden"
                                >
                                    {content.paragraphs.map((paragraph) => (
                                        <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                    <a
                        href="#contact"
                        className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-pink-300"
                    >
                        Book your extended stay
                        <ArrowRight size={15} aria-hidden="true" />
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
