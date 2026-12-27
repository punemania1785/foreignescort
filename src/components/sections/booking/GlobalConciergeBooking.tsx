import { motion } from "framer-motion";
import { Globe, MessageCircle, Phone } from "lucide-react";
import conciergeImg from "@/assets/models/8.jpg";
import { fadeUp } from "@/lib/section-motion";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { GLOBAL_CONCIERGE_BOOKING } from "@/constants/homepage";

export function GlobalConciergeBooking() {
  const data = GLOBAL_CONCIERGE_BOOKING;

  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={conciergeImg}
          alt="International concierge booking for travel companionship"
          aria-hidden
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-background/85" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-transparent to-background/80" />
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="relative z-10 max-w-7xl mx-auto px-6 md:px-10"
      >
        <div className="flex items-center justify-center gap-3 mb-8">
          <Globe size={18} className="text-gold" />
          <p className="text-gold text-xs uppercase tracking-[0.5em]">{data.eyebrow}</p>
          <Globe size={18} className="text-gold" />
        </div>

        <h2 className="text-center font-display italic text-4xl md:text-5xl lg:text-6xl text-[#735c14] mb-6 max-w-3xl mx-auto leading-tight">
          {data.headline}
        </h2>
        <p className="text-center text-offwhite/75 max-w-2xl mx-auto mb-12 leading-relaxed text-base md:text-lg">
          {data.subtext}
        </p>



        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <WhatsAppLink
            message="Hi, I would like to enquire about VIP international packages"
            className="btn-gold flex items-center gap-2 w-full sm:w-auto justify-center"
          >
            <MessageCircle size={16} />
            {data.whatsapp} (+91 73300 04111)
          </WhatsAppLink>
          <a
            href="tel:+917330004111"
            className="btn-gold-outline flex items-center gap-2 w-full sm:w-auto justify-center bg-background/50 backdrop-blur-sm"
          >
            <Phone size={16} />
            {data.call}
          </a>
        </div>
      </motion.div>
    </section>
  );
}
