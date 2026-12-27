import { motion } from "framer-motion";
import { TAJ_BANGALORE_INDEPENDENT } from "@/constants/tajBangaloreIndependent";
import { fadeUp } from "@/lib/section-motion";
import { RichTextParts } from "@/lib/richText";

export function TajBangaloreIndependentSection({
    content = TAJ_BANGALORE_INDEPENDENT,
}: {
    content?: typeof TAJ_BANGALORE_INDEPENDENT;
}) {
    return (
        <section
            id="taj-bangalore-independent"
            className="taj-independent relative overflow-hidden border-b border-[#e2d6cc]"
            aria-labelledby="taj-independent-title"
        >
            <div className="taj-independent__backdrop" aria-hidden="true" />

            <div className="relative mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
                <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:gap-16 xl:gap-20">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-60px" }}
                        variants={{ visible: { transition: { staggerChildren: 0.09 } } }}
                        className="order-2 lg:order-1"
                    >
                        <motion.div variants={fadeUp} className="taj-independent__eyebrow-row">
                            <span className="taj-independent__eyebrow-line" aria-hidden="true" />
                            <p className="taj-independent__eyebrow">{content.eyebrow}</p>
                        </motion.div>

                        <motion.h2
                            variants={fadeUp}
                            id="taj-independent-title"
                            className="taj-independent__title max-w-2xl font-display text-[#1e3a5f]"
                        >
                            {content.title}
                        </motion.h2>

                        <motion.div variants={fadeUp} className="mt-8 space-y-5 max-w-2xl">
                            {content.paragraphs.map((paragraph) => (
                                <p key={paragraph.slice(0, 40)} className="taj-independent__body">
                                    {paragraph}
                                </p>
                            ))}
                            <p className="taj-independent__body">
                                <RichTextParts
                                    parts={[...content.closingParts]}
                                    className="taj-independent__link"
                                    samePageSlug={content.slug}
                                />
                            </p>
                        </motion.div>
                    </motion.div>

                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-60px" }}
                        variants={fadeUp}
                        transition={{ delay: 0.1 }}
                        className="order-1 lg:order-2"
                    >
                        <div className="taj-independent__visual mx-auto max-w-lg lg:ms-auto lg:max-w-none">
                            <div className="taj-independent__visual-primary">
                                <img
                                    src={content.imagePrimary}
                                    alt={content.imagePrimaryAlt}
                                    width={640}
                                    height={780}
                                    loading="lazy"
                                    decoding="async"
                                    className="taj-independent__img-primary"
                                />
                            </div>
                            <div className="taj-independent__visual-secondary">
                                <img
                                    src={content.imageSecondary}
                                    alt={content.imageSecondaryAlt}
                                    width={360}
                                    height={440}
                                    loading="lazy"
                                    decoding="async"
                                    className="taj-independent__img-secondary"
                                />
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
