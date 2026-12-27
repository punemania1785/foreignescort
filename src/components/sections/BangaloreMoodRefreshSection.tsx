import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { BANGALORE_MOOD_REFRESH } from "@/constants/bangalore";
import { fadeUp } from "@/lib/section-motion";
import { BangaloreRichText } from "./BangaloreEditorialSections";
import { SeoKeywordParagraph } from "@/components/SeoKeywordParagraph";

type MoodItem = (typeof BANGALORE_MOOD_REFRESH.items)[number];

function MoodItemBody({ item, index }: { item: MoodItem; index: number }) {
    if ("bodyParts" in item && item.bodyParts) {
        return <BangaloreRichText parts={item.bodyParts} />;
    }
    if (index === 0 && item.body) {
        return <SeoKeywordParagraph as="span" text={item.body} keyword="Russian escorts in Bangalore" />;
    }
    return item.body;
}

export function BangaloreMoodRefreshSection({
    content = BANGALORE_MOOD_REFRESH,
}: {
    content?: typeof BANGALORE_MOOD_REFRESH;
}) {
    return (
        <section
            id="bangalore-mood-refresh"
            className="bangalore-mood-refresh relative overflow-hidden border-b border-white/10 py-20 md:py-28"
            aria-labelledby="bangalore-mood-refresh-title"
        >
            <div className="bangalore-mood-refresh__glow" aria-hidden="true" />
            <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
                <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-80px" }}
                        variants={fadeUp}
                        className="max-w-2xl lg:max-w-none"
                    >
                        <p className="bangalore-kicker mb-4">{content.eyebrow}</p>
                        <h2
                            id="bangalore-mood-refresh-title"
                            className="font-display text-3xl leading-[1.05] text-[#f1d38a] md:text-5xl"
                        >
                            {content.title}
                        </h2>
                        <p className="mt-6 text-base leading-relaxed text-white/65 md:text-lg">{content.intro}</p>
                    </motion.div>

                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-80px" }}
                        variants={fadeUp}
                        transition={{ delay: 0.08 }}
                    >
                        <div className="bangalore-mood-refresh__portrait lg:ms-auto lg:max-w-md">
                            <img
                                src={content.image}
                                alt={content.imageAlt}
                                width={720}
                                height={900}
                                loading="lazy"
                                decoding="async"
                                className="h-[min(420px,55vh)] w-full object-cover md:h-[480px]"
                            />
                            <div className="bangalore-mood-refresh__portrait-badge">
                                <Sparkles size={14} className="text-pink-300" aria-hidden="true" />
                                <span>5 evening resets</span>
                            </div>
                        </div>
                    </motion.div>
                </div>

                <div className="bangalore-mood-refresh__cards-row mt-14 md:mt-16">
                    <ol className="bangalore-mood-refresh__cards-track">
                        {content.items.map((item, index) => (
                            <motion.li
                                key={item.number}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, margin: "-24px" }}
                                variants={fadeUp}
                                transition={{ delay: index * 0.05 }}
                                className="bangalore-mood-refresh__card-h group"
                            >
                                <div className="bangalore-mood-refresh__card-h-index" aria-hidden="true">
                                    {item.number}
                                </div>
                                <h3 className="font-display text-lg leading-snug text-white md:text-xl">{item.title}</h3>
                                <p className="mt-3 flex-1 text-sm leading-6 text-white/55 md:text-[0.9rem] md:leading-7">
                                    <MoodItemBody item={item} index={index} />
                                </p>
                            </motion.li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    );
}
