import { motion } from "framer-motion";
import { BANGALORE_TAJ_AIRPORT } from "@/constants/bangalore";
import { fadeUp } from "@/lib/section-motion";
import { BangaloreRichText } from "./BangaloreEditorialSections";

function BodyBlock({
    block,
    className,
}: {
    block: (typeof BANGALORE_TAJ_AIRPORT.body)[number];
    className?: string;
}) {
    return (
        <p className={className}>
            {"paragraphs" in block && block.paragraphs
                ? block.paragraphs.join(" ")
                : block.parts && <BangaloreRichText parts={block.parts} />}
        </p>
    );
}

export function BangaloreTajAirportSection({
    content = BANGALORE_TAJ_AIRPORT,
}: {
    content?: typeof BANGALORE_TAJ_AIRPORT;
}) {
    const [lead, ...rest] = content.body;

    return (
        <section
            id="bangalore-taj-airport"
            className="blr-airport relative overflow-hidden border-b border-[#e2d6cc] py-12 md:py-16"
            aria-labelledby="blr-airport-title"
        >
            <div className="blr-airport__mesh" aria-hidden="true" />

            <div className="relative mx-auto max-w-3xl px-6 text-center md:px-10">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
                >
                    <motion.div variants={fadeUp} className="blr-airport__eyebrow-row justify-center">
                        <span className="blr-airport__eyebrow-line" aria-hidden="true" />
                        <p className="blr-airport__eyebrow">{content.eyebrow}</p>
                        <span className="blr-airport__eyebrow-line" aria-hidden="true" />
                    </motion.div>

                    <motion.h2
                        variants={fadeUp}
                        id="blr-airport-title"
                        className="blr-airport__title font-display text-blue-500"
                    >
                        {content.title}
                    </motion.h2>

                    {lead && (
                        <motion.div variants={fadeUp} className="mt-8 text-left md:text-center">
                            <BodyBlock block={lead} className="blr-airport__lead mx-auto max-w-2xl md:text-center" />
                        </motion.div>
                    )}
                </motion.div>
            </div>

            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                variants={fadeUp}
                className="blr-airport__figure mx-auto mt-8 max-w-md px-6 md:mt-10"
            >
                <div className="blr-airport__figure-frame">
                    <img
                        src={content.image}
                        alt={content.imageAlt}
                        width={480}
                        height={600}
                        loading="lazy"
                        decoding="async"
                        className="blr-airport__figure-img"
                    />
                </div>
            </motion.div>

            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{ visible: { transition: { staggerChildren: 0.07 } } }}
                className="relative mx-auto mt-8 max-w-2xl space-y-5 px-6 md:mt-10 md:px-10"
            >
                {rest.map((block, index) => (
                    <motion.div key={index} variants={fadeUp}>
                        <BodyBlock block={block} className="blr-airport__body" />
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}
