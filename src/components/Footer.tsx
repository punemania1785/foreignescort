import type { ReactNode } from "react";
import { motion } from "framer-motion";
import {
  MessageCircle,
  Phone,
  MapPin,
  Clock,
  ArrowUpRight,
  Send,
} from "lucide-react";
import { fadeUp } from "@/lib/section-motion";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { FOOTER } from "@/constants/homepage";
import { HOTELS } from "@/constants/hotels";
import logoImg from "@/assets/logo.webp";

const FOOTER_CITIES = [
  { label: "Bangalore", href: "/russian-escorts-in-bangalore", active: true },
  { label: "Chennai", href: "/", active: true },
  { label: "Pune", href: "/russian-escorts-in-pune", active: true },
];

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="site-footer__nav-link">
      <span>{children}</span>
      <ArrowUpRight size={12} className="site-footer__nav-arrow" aria-hidden />
    </a>
  );
}

function ColTitle({ children }: { children: ReactNode }) {
  return (
    <h3 className="site-footer__col-title">
      <span className="site-footer__col-title-line" aria-hidden />
      {children}
    </h3>
  );
}

export function Footer() {
  return (
    <footer className="site-footer site-footer--premium relative overflow-hidden">
      <div className="site-footer__watermark" aria-hidden>
        Foreign
      </div>
      <div className="site-footer__vignette" aria-hidden />
      <div className="site-footer__top-rule" aria-hidden />

      <div className="site-footer__crest" aria-hidden>
        <span className="site-footer__crest-line" />
        <span className="site-footer__crest-diamond" />
        <span className="site-footer__crest-diamond" />
        <span className="site-footer__crest-line" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 md:px-10 pb-10 pt-14 md:pt-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-48px" }}
          variants={fadeUp}
          className="site-footer__main"
        >
          <div className="site-footer__brand-block">
            <a href="/" className="site-footer__logo-wrap">
              <img src={logoImg} alt="Foreign Escorts" className="site-footer__logo" />
            </a>
            <p className="site-footer__tagline">{FOOTER.tagline}</p>
            <div className="site-footer__trust-row">
              {FOOTER.badges.map((badge, i) => (
                <span key={badge} className="site-footer__trust-item">
                  {i > 0 ? <span className="site-footer__trust-sep" aria-hidden /> : null}
                  {badge}
                </span>
              ))}
            </div>
            <div className="site-footer__social-bar">
              <WhatsAppLink
                message={FOOTER.contact.whatsappPrefillMessage}
                aria-label="WhatsApp Us"
                className="site-footer__social site-footer__social--wa"
              >
                <MessageCircle size={17} />
                <span>WhatsApp</span>
              </WhatsAppLink>
              <a
                href={FOOTER.contact.phoneLink ?? "tel:+917330004111"}
                aria-label={`Call ${FOOTER.contact.phone}`}
                className="site-footer__social"
              >
                <Phone size={17} />
                <span>Call</span>
              </a>
              <a
                href={FOOTER.contact.telegram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
                className="site-footer__social"
              >
                <Send size={17} />
                <span>Telegram</span>
              </a>
            </div>
          </div>

          <div className="site-footer__nav-col">
            <ColTitle>Russian Escorts Available</ColTitle>
            <ul className="site-footer__nav-list">
              {FOOTER_CITIES.map((city) => (
                <li key={city.label}>
                  {city.active ? (
                    <FooterLink href={city.href}>{city.label}</FooterLink>
                  ) : (
                    <span className="site-footer__nav-muted">
                      {city.label}
                      <span className="site-footer__soon">Soon</span>
                    </span>
                  )}
                </li>
              ))}
              <li className="site-footer__nav-break">
                <FooterLink href="/blog">Journal & Guides</FooterLink>
              </li>
            </ul>
          </div>

          <div className="site-footer__nav-col">
            <ColTitle>Hotels</ColTitle>
            <ul className="site-footer__hotels">
              {HOTELS.map((hotel) => (
                <li key={hotel.slug}>
                  <FooterLink href={`/${hotel.slug}`}>{hotel.shortName}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__nav-col site-footer__nav-col--contact">
            <ColTitle>Contact</ColTitle>
            <ul className="site-footer__contact-lines">
              <li>
                <span className="site-footer__contact-icon" aria-hidden>
                  <Phone size={14} />
                </span>
                <div>
                  <a
                    href={FOOTER.contact.phoneLink ?? "tel:+917330004111"}
                    className="site-footer__contact-strong"
                  >
                    {FOOTER.contact.phone}
                  </a>
                </div>
              </li>
              <li>
                <span className="site-footer__contact-icon site-footer__contact-icon--wa" aria-hidden>
                  <MessageCircle size={14} />
                </span>
                <div>
                  <WhatsAppLink
                    message={FOOTER.contact.whatsappPrefillMessage}
                    className="site-footer__contact-wa"
                  >
                    WhatsApp: {FOOTER.contact.phone}
                  </WhatsAppLink>
                </div>
              </li>
              <li>
                <span className="site-footer__contact-icon" aria-hidden>
                  <Send size={14} />
                </span>
                <div>
                  <a
                    href={FOOTER.contact.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="site-footer__contact-muted"
                  >
                    Telegram desk
                  </a>
                </div>
              </li>
              <li>
                <span className="site-footer__contact-icon" aria-hidden>
                  <Clock size={14} />
                </span>
                <div>
                  <span className="site-footer__contact-muted">{FOOTER.contact.hours}</span>
                </div>
              </li>
              <li>
                <span className="site-footer__contact-icon" aria-hidden>
                  <MapPin size={14} />
                </span>
                <div>
                  <span className="site-footer__contact-muted">{FOOTER.contact.location}</span>
                </div>
              </li>
            </ul>
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="site-footer__monolith"
        >
          <span className="site-footer__monolith-corner site-footer__monolith-corner--tl" aria-hidden />
          <span className="site-footer__monolith-corner site-footer__monolith-corner--tr" aria-hidden />
          <span className="site-footer__monolith-corner site-footer__monolith-corner--bl" aria-hidden />
          <span className="site-footer__monolith-corner site-footer__monolith-corner--br" aria-hidden />
          <div className="site-footer__monolith-inner">
            <div>
              <p className="site-footer__monolith-eyebrow">Ready to Book?</p>
              <p className="site-footer__monolith-title">
                Reserve your foreign escort tonight
              </p>
            </div>
            <WhatsAppLink
              message={FOOTER.contact.whatsappPrefillMessage}
              className="btn-gold inline-flex items-center gap-2"
            >
              <MessageCircle size={15} /> WhatsApp Now
            </WhatsAppLink>
          </div>
        </motion.div>

        <div className="site-footer__base">
          <div className="site-footer__base-rule" aria-hidden />
          <div className="site-footer__base-row">
            <div className="site-footer__legal">
              <span>{FOOTER.copyright}</span>
              <span className="site-footer__legal-sep" aria-hidden>
                |
              </span>
              <a href="/about">About</a>
              <span className="site-footer__legal-sep" aria-hidden>
                |
              </span>
              <a href="/contact">Contact</a>
              <span className="site-footer__legal-sep" aria-hidden>
                |
              </span>
              <a href="/privacy">Privacy</a>
              <span className="site-footer__legal-sep" aria-hidden>
                |
              </span>
              <a href="/terms">Terms</a>
              <span className="site-footer__legal-sep" aria-hidden>
                |
              </span>
              <a href="/blog">Journal & Guides</a>
            </div>
            <p className="site-footer__disclaimer">{FOOTER.disclaimer}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
