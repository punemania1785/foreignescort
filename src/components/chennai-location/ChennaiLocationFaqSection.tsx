import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import type { ChennaiFaqItem } from "@/constants/chennaiLocationPages/types";
import { fadeUp } from "@/lib/section-motion";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema";

type Props = {
  title: string;
  shortName: string;
  items: ChennaiFaqItem[];
};

export function ChennaiLocationFaqSection({ title, shortName, items }: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(items.length ? 0 : null);

  if (items.length === 0) return null;

  return (
    <section
      id="location-faq"
      className="chennai-location-faq relative overflow-hidden border-y border-[#c9a96e]/25 bg-[#ebe4d8] py-20 text-[#1c1915] md:py-28"
    >
      <JsonLd data={faqSchema(items.map((item) => ({ question: item.question, answer: item.answer })))} />
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 90% 60% at 0% 0%, rgba(255,252,247,0.9), transparent 50%), radial-gradient(ellipse 70% 50% at 100% 100%, rgba(201,169,110,0.12), transparent 55%)",
        }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-3xl px-6 md:px-10">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-10 md:mb-12">
          <p className="mb-3 flex items-center gap-2 text-xs uppercase tracking-[0.38em] text-[#735c14]">
            <HelpCircle size={14} /> FAQ · {shortName}
          </p>
          <h2 className="font-display text-3xl leading-tight text-[#5c4a1a] md:text-4xl lg:text-5xl">{title}</h2>
        </motion.div>

        <ul className="space-y-3">
          {items.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.li
                key={`${item.question}-${index}`}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="overflow-hidden rounded-sm border border-[#1c1915]/10 bg-[#fffcf7] shadow-[0_4px_20px_rgba(28,25,21,0.05)] transition-shadow hover:shadow-[0_8px_28px_rgba(28,25,21,0.08)]"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left md:px-6 md:py-5"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-lg leading-snug text-[#1c1915] md:text-xl">{item.question}</span>
                  <ChevronDown
                    size={20}
                    className={`mt-0.5 shrink-0 text-[#735c14] transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                    aria-hidden
                  />
                </button>
                <div
                  className={`border-t border-[#1c1915]/08 px-5 pb-5 pt-3 text-base leading-relaxed text-[#1c1915]/72 md:px-6 md:pb-6 ${isOpen ? "" : "hidden"}`}
                >
                  {item.answer}
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
