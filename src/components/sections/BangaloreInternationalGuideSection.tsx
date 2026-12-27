import { motion } from "framer-motion";
import { BANGALORE_INTERNATIONAL_GUIDE } from "@/constants/bangalore";
import { fadeUp } from "@/lib/section-motion";

export function BangaloreInternationalGuideSection({
    content = BANGALORE_INTERNATIONAL_GUIDE,
}: {
    content?: typeof BANGALORE_INTERNATIONAL_GUIDE;
}) {
    return (
        <section
            id="bangalore-international-guide"
            className="blr-guide-strip border-b border-[#e2d6cc] py-10 md:py-12"
            aria-labelledby="blr-guide-title"
        >
            <div className="mx-auto max-w-2xl px-6 md:px-10">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-30px" }}
                    variants={fadeUp}
                    className="blr-guide-strip__panel"
                >
                    <p className="blr-guide-strip__kicker">{content.eyebrow}</p>
                    <h2 id="blr-guide-title" className="blr-guide-strip__title font-display text-blue-500">
                        {content.title}
                    </h2>
                    <div className="blr-guide-strip__rule" aria-hidden="true" />
                    <p className="blr-guide-strip__body">{content.body}</p>
                </motion.div>
            </div>
        </section>
    );
}
