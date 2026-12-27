import { motion } from "framer-motion";
import { BANGALORE_EDITORIAL_SECTIONS, type BangaloreTextPart } from "@/constants/bangalore";
import { RichTextParts, LOCATION_KEYWORD_EMPHASIS_CLASS, LOCATION_KEYWORD_HIGHLIGHT_CLASS } from "@/lib/richText";
import { fadeUp } from "@/lib/section-motion";

type EditorialSections = typeof BANGALORE_EDITORIAL_SECTIONS;

export function BangaloreRichText({ parts }: { parts: BangaloreTextPart[] }) {
    return (
        <RichTextParts
            parts={parts}
            className="bangalore-editorial__link"
            emphasisClassName={LOCATION_KEYWORD_EMPHASIS_CLASS}
            highlightClassName={LOCATION_KEYWORD_HIGHLIGHT_CLASS}
        />
    );
}

export function BangaloreEditorialSections({ sections = BANGALORE_EDITORIAL_SECTIONS }: { sections?: EditorialSections }) {
    return (
        <>
            {sections.map((section, sectionIndex) => (
                <section key={section.title} className="bangalore-editorial border-b border-white/10 py-20 md:py-28">
                    <div className="mx-auto max-w-5xl px-6 md:px-10">
                        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                            <p className="bangalore-kicker mb-4">{section.eyebrow}</p>
                            <h2 className="max-w-4xl font-display text-4xl leading-tight text-[#f1d38a] md:text-6xl">{section.title}</h2>
                            <p className="mt-6 max-w-4xl text-base leading-relaxed text-white/65 md:text-lg">
                                <BangaloreRichText parts={section.intro} />
                            </p>
                        </motion.div>

                        <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
                            {section.articles.map((article, articleIndex) => (
                                <motion.article key={article.title} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: articleIndex * 0.08 }}>
                                    <h3 className="font-display text-2xl leading-tight text-white md:text-3xl">{article.title}</h3>
                                    <div className="mt-4 space-y-4 text-sm leading-7 text-white/60 md:text-base">
                                        {article.paragraphs.map((paragraph, paragraphIndex) => (
                                            <p key={`${article.title}-${paragraphIndex}`}>
                                                <BangaloreRichText parts={paragraph} />
                                            </p>
                                        ))}
                                    </div>
                                </motion.article>
                            ))}
                        </div>
                    </div>
                </section>
            ))}
        </>
    );
}