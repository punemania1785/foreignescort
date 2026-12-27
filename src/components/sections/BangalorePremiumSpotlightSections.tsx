import { motion } from "framer-motion";
import { Gem, ShieldCheck } from "lucide-react";
import { BANGALORE_FOREIGN_ESCORTS_SPOTLIGHT, BANGALORE_PREMIUM_COMPANIONSHIP } from "@/constants/bangalore";
import { fadeUp } from "@/lib/section-motion";
import { BangaloreRichText } from "./BangaloreEditorialSections";

export function BangalorePremiumSpotlightSections() {
    return (
        <>
            <section
                id="bangalore-premium-companionship"
                className="blr-spotlight blr-spotlight--violet relative overflow-hidden border-b border-white/10 py-20 md:py-28"
                aria-labelledby="blr-premium-title"
            >
                <div className="blr-spotlight__grid-bg" aria-hidden="true" />
                <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
                    <div className="grid gap-12 lg:grid-cols-12 lg:items-stretch lg:gap-10">
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-60px" }}
                            variants={fadeUp}
                            className="blr-spotlight__media lg:col-span-5"
                        >
                            <div className="blr-spotlight__media-inner">
                                <img
                                    src={BANGALORE_PREMIUM_COMPANIONSHIP.image}
                                    alt={BANGALORE_PREMIUM_COMPANIONSHIP.imageAlt}
                                    width={560}
                                    height={720}
                                    loading="lazy"
                                    decoding="async"
                                    className="h-full min-h-[420px] w-full object-cover object-top md:min-h-[520px]"
                                />
                                <div className="blr-spotlight__media-tag">
                                    <Gem size={14} aria-hidden="true" />
                                    Premium tier
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={{ visible: { transition: { staggerChildren: 0.09 } } }}
                            className="flex flex-col lg:col-span-7"
                        >
                            <motion.p variants={fadeUp} className="bangalore-kicker mb-4">
                                {BANGALORE_PREMIUM_COMPANIONSHIP.eyebrow}
                            </motion.p>
                            <motion.h2
                                variants={fadeUp}
                                id="blr-premium-title"
                                className="font-display text-3xl leading-[1.04] text-blue-200 md:text-5xl"
                            >
                                {BANGALORE_PREMIUM_COMPANIONSHIP.title}
                            </motion.h2>

                            <motion.div variants={fadeUp} className="mt-8 space-y-6">
                                {BANGALORE_PREMIUM_COMPANIONSHIP.blocks[0]?.paragraphs.map((p) => (
                                    <p key={p.slice(0, 40)} className="text-sm leading-7 text-white/62 md:text-base">
                                        {p}
                                    </p>
                                ))}
                                {BANGALORE_PREMIUM_COMPANIONSHIP.blocks[1]?.paragraphsParts?.map((parts, i) => (
                                    <p key={i} className="text-sm leading-7 text-white/62 md:text-base">
                                        <BangaloreRichText parts={parts} />
                                    </p>
                                ))}
                            </motion.div>

                            <motion.aside
                                variants={fadeUp}
                                className="blr-spotlight__callout mt-10 lg:mt-auto lg:pt-10"
                            >
                                <span className="blr-spotlight__callout-line" aria-hidden="true" />
                                <h3 className="font-display text-2xl text-[#f1d38a] md:text-3xl">
                                    {BANGALORE_PREMIUM_COMPANIONSHIP.calloutTitle}
                                </h3>
                                <p className="mt-4 text-sm leading-7 text-white/55 md:text-base">
                                    {BANGALORE_PREMIUM_COMPANIONSHIP.calloutBody}
                                </p>
                            </motion.aside>
                        </motion.div>
                    </div>
                </div>
            </section>

            <section
                id="bangalore-foreign-escorts"
                className="blr-spotlight blr-spotlight--noir relative overflow-hidden border-b border-white/10 py-20 md:py-28"
                aria-labelledby="blr-foreign-title"
            >
                <div className="blr-spotlight__arc" aria-hidden="true" />
                <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
                    <div className="grid items-center gap-14 lg:grid-cols-[1fr_minmax(0,0.88fr)] lg:gap-16">
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
                        >
                            <motion.div variants={fadeUp} className="mb-6 inline-flex items-center gap-2 border border-pink-400/30 bg-pink-950/30 px-3 py-1.5">
                                <ShieldCheck size={15} className="text-pink-300" aria-hidden="true" />
                                <span className="text-[0.58rem] uppercase tracking-[0.32em] text-pink-200">
                                    {BANGALORE_FOREIGN_ESCORTS_SPOTLIGHT.eyebrow}
                                </span>
                            </motion.div>
                            <motion.h2
                                variants={fadeUp}
                                id="blr-foreign-title"
                                className="max-w-2xl font-display text-3xl leading-[1.05] text-white md:text-5xl lg:text-[3.25rem]"
                            >
                                {BANGALORE_FOREIGN_ESCORTS_SPOTLIGHT.title}
                            </motion.h2>

                            <motion.div variants={fadeUp} className="mt-8 max-w-2xl space-y-6">
                                {BANGALORE_FOREIGN_ESCORTS_SPOTLIGHT.paragraphsParts.map((parts, i) => (
                                    <p key={i} className="blr-spotlight__prose text-sm leading-7 text-white/58 md:text-base">
                                        <BangaloreRichText parts={parts} />
                                    </p>
                                ))}
                            </motion.div>

                            <motion.ul variants={fadeUp} className="mt-10 flex flex-wrap gap-6" aria-hidden="true">
                                {["24/7 desk", "Verified profiles", "Discreet outcall"].map((label) => (
                                    <li key={label} className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-white/40">
                                        <span className="h-1.5 w-1.5 rounded-full bg-pink-400" />
                                        {label}
                                    </li>
                                ))}
                            </motion.ul>
                        </motion.div>

                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-60px" }}
                            variants={fadeUp}
                            transition={{ delay: 0.1 }}
                            className="blr-spotlight__fan"
                        >
                            <div className="blr-spotlight__fan-card blr-spotlight__fan-card--back" aria-hidden="true" />
                            <div className="blr-spotlight__fan-card blr-spotlight__fan-card--mid" aria-hidden="true" />
                            <div className="blr-spotlight__fan-card blr-spotlight__fan-card--front">
                                <img
                                    src={BANGALORE_FOREIGN_ESCORTS_SPOTLIGHT.image}
                                    alt={BANGALORE_FOREIGN_ESCORTS_SPOTLIGHT.imageAlt}
                                    width={520}
                                    height={680}
                                    loading="lazy"
                                    decoding="async"
                                    className="h-[min(480px,58vh)] w-full object-cover md:h-[560px]"
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
        </>
    );
}
