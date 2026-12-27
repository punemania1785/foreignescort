import { motion } from "framer-motion";
import { fadeUp } from "@/lib/section-motion";

export function SectionHeading({
  eyebrow,
  title,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  align?: "center" | "left";
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={fadeUp}
      className={align === "center" ? "text-center mb-16 md:mb-20" : "mb-12"}
    >
      {eyebrow && (
        <p className="text-white/45 text-xs uppercase tracking-[0.4em] mb-4 font-sans">{eyebrow}</p>
      )}
      <h2 className={`font-display text-4xl md:text-5xl text-[#735c14] ${align === "center" ? "gold-underline" : ""}`}>
        {title}
      </h2>
    </motion.div>
  );
}
