import { motion } from "framer-motion";
import { HOMEPAGE_HERO_INTRO_PARTS, HOMEPAGE_LINK_CLASS } from "@/constants/homepageInternalLinks";
import { HOMEPAGE_SECTION_SEO_KEYWORD } from "@/constants/seoKeywordPlacement";
import { SeoKeywordParagraph } from "@/components/SeoKeywordParagraph";
import { RichTextParts } from "@/lib/richText";
import { fadeUp } from "@/lib/section-motion";

export function HeroIntroSection() {
    return (
        <section className="relative overflow-hidden border-y border-[color:var(--border)] bg-surface/50 py-20 md:py-28">
            <div className="pointer-events-none absolute right-0 top-0 h-full w-1/3 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.07),transparent_68%)]" />

            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeUp}
                className="relative mx-auto max-w-4xl px-6 text-center md:px-10"
            >
                <p className="mb-5 text-xs uppercase tracking-[0.4em] text-gold">
                    The Chennai Collection
                </p>
                <motion.div
                    initial={{ opacity: 0, y: 24, letterSpacing: "0.02em" }}
                    whileInView={{ opacity: 1, y: 0, letterSpacing: "normal" }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                >
                    <h2 className="font-display text-2xl leading-[1.08] text-[#d8c58b] md:text-5xl">
                        Why clients book Russian escorts in Chennai
                    </h2>
                </motion.div>
                <motion.p
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.8, delay: 0.18, ease: "easeOut" }}
                    className="mx-auto mt-7 max-w-3xl text-base leading-relaxed text-offwhite/70 md:text-lg"
                >
                    <RichTextParts parts={HOMEPAGE_HERO_INTRO_PARTS} className={HOMEPAGE_LINK_CLASS} />
                </motion.p>
                <motion.p
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.8, delay: 0.18, ease: "easeOut" }}
                    className="mx-auto mt-7 max-w-3xl text-base leading-relaxed text-offwhite/70 md:text-lg"
                >
                    <SeoKeywordParagraph
                        text="Chennai is a practical city for business travel, coastal weekends and private evenings. Clients usually want verified international companions, clear rates and discreet hotel outcall."
                        keyword={HOMEPAGE_SECTION_SEO_KEYWORD.heroIntroSecond}
                    />
                </motion.p>

            </motion.div>
        </section>
    );
}