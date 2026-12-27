import { motion } from "framer-motion";
import { ArrowRight, Wine } from "lucide-react";
import { BANGALORE_DINNER_DATES } from "@/constants/bangalore";
import { fadeUp } from "@/lib/section-motion";
import { BangaloreRichText } from "./BangaloreEditorialSections";

export function BangaloreDinnerDatesSection({
    content = BANGALORE_DINNER_DATES,
}: {
    content?: typeof BANGALORE_DINNER_DATES;
}) {
    return (
        <section
            id="bangalore-dinner-dates"
            className="bangalore-dinner-dates relative overflow-hidden border-b border-[#e8d5c8] py-20 md:py-28"
            aria-labelledby="bangalore-dinner-dates-title"
        >
            <div className="bangalore-dinner-dates__texture" aria-hidden="true" />
            <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
                <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-16 xl:gap-20">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-60px" }}
                        variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
                        className="order-2 lg:order-1"
                    >
                        <motion.p variants={fadeUp} className="bangalore-dinner-dates__kicker mb-4">
                            {content.eyebrow}
                        </motion.p>
                        <motion.h2
                            variants={fadeUp}
                            id="bangalore-dinner-dates-title"
                            className="max-w-xl font-display text-4xl leading-[1.02] text-[#1e3a5f] md:text-5xl xl:text-6xl"
                        >
                            {content.title}
                        </motion.h2>

                        <motion.p
                            variants={fadeUp}
                            className="mt-7 max-w-xl text-base leading-relaxed text-[#3d3340]/88 md:text-lg"
                        >
                            <BangaloreRichText parts={content.leadParts} />
                        </motion.p>

                        <motion.div variants={fadeUp} className="mt-8 space-y-5 max-w-xl">
                            {content.paragraphs.map((paragraph) => (
                                <p key={paragraph.slice(0, 32)} className="text-sm leading-7 text-[#3d3340]/78 md:text-base">
                                    {paragraph}
                                </p>
                            ))}
                        </motion.div>

                        <motion.ul
                            variants={fadeUp}
                            className="mt-10 flex flex-wrap gap-3"
                            aria-label="Dinner date highlights"
                        >
                            {content.highlights.map((item) => (
                                <li
                                    key={item.label}
                                    className="bangalore-dinner-dates__chip border border-[#c9a88e]/45 bg-white/55 px-4 py-3 backdrop-blur-sm"
                                >
                                    <span className="block text-[0.58rem] uppercase tracking-[0.28em] text-[#8c0d5a]">
                                        {item.label}
                                    </span>
                                    <span className="mt-1 block font-display text-lg text-[#1e3a5f]">{item.value}</span>
                                </li>
                            ))}
                        </motion.ul>

                        <motion.div variants={fadeUp} className="mt-10">
                            <a href="#contact" className="bangalore-dinner-dates__cta group inline-flex items-center gap-2">
                                Book a dinner date
                                <ArrowRight
                                    size={16}
                                    className="transition-transform group-hover:translate-x-0.5"
                                    aria-hidden="true"
                                />
                            </a>
                        </motion.div>
                    </motion.div>

                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-60px" }}
                        variants={fadeUp}
                        transition={{ delay: 0.12 }}
                        className="order-1 lg:order-2"
                    >
                        <div className="bangalore-dinner-dates__visual">
                            <div className="bangalore-dinner-dates__visual-frame">
                                <img
                                    src={content.image}
                                    alt={content.imageAlt}
                                    width={640}
                                    height={800}
                                    loading="lazy"
                                    decoding="async"
                                    className="h-[min(480px,62vh)] w-full object-cover object-top md:h-[560px]"
                                />
                            </div>
                            <div className="bangalore-dinner-dates__visual-caption">
                                <Wine size={15} className="text-[#8c0d5a]" aria-hidden="true" />
                                <span>Dinner · lounge · private suite</span>
                            </div>
                            <p className="bangalore-dinner-dates__visual-note font-display text-2xl leading-tight text-[#1e3a5f] md:text-3xl">
                                Refined company for nights that feel{" "}
                                <span className="text-[#8c0d5a]">intentional</span>.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
