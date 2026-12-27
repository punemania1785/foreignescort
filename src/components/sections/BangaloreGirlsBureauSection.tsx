import { motion } from "framer-motion";
import { BANGALORE_GIRLS_BUREAU } from "@/constants/bangalore";
import { fadeIn, fadeUp } from "@/lib/section-motion";
import { BangaloreRichText } from "./BangaloreEditorialSections";

export function BangaloreGirlsBureauSection({
    content = BANGALORE_GIRLS_BUREAU,
}: {
    content?: typeof BANGALORE_GIRLS_BUREAU;
}) {
    return (
        <section
            id="bangalore-girls-bureau"
            className="blr-bureau border-b border-white/10 py-6 md:py-8"
            aria-labelledby="blr-bureau-title"
        >
            <div className="blr-bureau__row mx-auto grid max-w-5xl gap-5 px-6 lg:grid-cols-2 lg:items-stretch lg:gap-6 lg:px-8">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeIn}
                    className="blr-bureau__frame"
                >
                    <img
                        src={content.image}
                        alt={content.imageAlt}
                        width={640}
                        height={800}
                        loading="lazy"
                        decoding="async"
                        className="blr-bureau__img"
                    />
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={{ visible: { transition: { staggerChildren: 0.09 } } }}
                    className="blr-bureau__content"
                >
                    <motion.p variants={fadeUp} className="bangalore-kicker mb-2">{content.eyebrow}</motion.p>
                    <motion.h2
                        variants={fadeUp}
                        id="blr-bureau-title"
                        className="font-display text-2xl leading-snug text-[#f1d38a] md:text-3xl"
                    >
                        {content.title}
                    </motion.h2>

                    <motion.div variants={fadeUp} className="mt-4 space-y-3.5">
                        {content.paragraphs.map((paragraph) => (
                            <p key={paragraph.slice(0, 48)} className="text-sm leading-relaxed text-white/60 md:text-[0.95rem]">
                                {paragraph}
                            </p>
                        ))}
                        <p className="text-sm leading-relaxed text-white/60 md:text-[0.95rem]">
                            <BangaloreRichText parts={content.closingParts} />
                        </p>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
