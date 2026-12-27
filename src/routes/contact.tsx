import { createFileRoute } from "@tanstack/react-router";
import { Clock, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { buildPageHead } from "@/lib/openGraph";
import { FOOTER } from "@/constants/homepage";
import { SITE_TELEGRAM } from "@/lib/schema";

export const Route = createFileRoute("/contact")({
  head: () =>
    buildPageHead({
      title: "Contact Foreign Escorts | WhatsApp & Phone Booking Desk",
      description:
        "Reach the Foreign Escorts concierge on WhatsApp or phone for discreet companion bookings in Chennai, Bangalore and Pune. Available 24/7.",
      path: "/contact",
    }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <SiteHeader variant="solid" activeLabel="Contact" showActions />
      <main className="mx-auto max-w-4xl px-6 pb-24 pt-32 md:px-10">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Contact", href: "/contact" },
          ]}
        />
        <h1 className="mt-8 font-display text-5xl text-[#d8c58b] md:text-6xl">Contact the booking desk</h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">
          Share your city, preferred time and the kind of evening you have in mind. The concierge replies on WhatsApp
          or phone and confirms availability before any booking is set.
        </p>

        <ul className="mt-12 grid gap-4 md:grid-cols-2">
          <li className="border border-white/10 bg-[#0a0a0a] p-6">
            <Phone className="text-[#c9a96e]" size={20} />
            <h2 className="mt-4 font-display text-2xl">Phone</h2>
            <a href={FOOTER.contact.phoneLink} className="mt-2 inline-block text-white/80 hover:text-[#c9a96e]">
              {FOOTER.contact.phone}
            </a>
          </li>
          <li className="border border-white/10 bg-[#0a0a0a] p-6">
            <MessageCircle className="text-[#c9a96e]" size={20} />
            <h2 className="mt-4 font-display text-2xl">WhatsApp</h2>
            <WhatsAppLink
              message={FOOTER.contact.whatsappPrefillMessage}
              className="mt-2 inline-block text-white/80 hover:text-[#c9a96e]"
            >
              {FOOTER.contact.whatsapp}
            </WhatsAppLink>
          </li>
          <li className="border border-white/10 bg-[#0a0a0a] p-6">
            <Send className="text-[#c9a96e]" size={20} />
            <h2 className="mt-4 font-display text-2xl">Telegram</h2>
            <a
              href={SITE_TELEGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-white/80 hover:text-[#c9a96e]"
            >
              Message the desk
            </a>
          </li>
          <li className="border border-white/10 bg-[#0a0a0a] p-6">
            <Clock className="text-[#c9a96e]" size={20} />
            <h2 className="mt-4 font-display text-2xl">Hours</h2>
            <p className="mt-2 text-white/80">{FOOTER.contact.hours}</p>
          </li>
        </ul>

        <div className="mt-8 flex items-start gap-3 border border-white/10 p-6 text-white/70">
          <MapPin className="mt-1 shrink-0 text-[#c9a96e]" size={18} />
          <p>
            Service coverage: {FOOTER.contact.location}, with coordinated bookings in Bangalore and Pune. This is a
            private concierge desk, not a walk-in office.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
