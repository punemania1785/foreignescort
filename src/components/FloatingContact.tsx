import { useState, useEffect } from "react";
import { useLocation } from "@tanstack/react-router";
import { motion } from "framer-motion";

import { EXTERNAL_LINK_REL, WHATSAPP_LINK_REL, whatsappHrefWithMessage } from "@/lib/externalLinks";

const TELEGRAM_URL = "https://telegram.me/MrX1406";
const DEFAULT_MESSAGE =
  "Hi, I would like to enquire about booking a VIP Russian companion";

// Official Telegram SVG Icon
function TelegramRealIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="m20.665 3.717-17.73 6.837c-1.21.486-1.203 1.161-.222 1.462l4.552 1.42 10.532-6.645c.498-.303.953-.14.579.192l-8.533 7.701h-.002l-.313 4.693c.46 0 .663-.211.921-.46l2.211-2.15 4.599 3.397c.848.467 1.457.227 1.668-.785l3.019-14.228c.309-1.239-.473-1.8-1.282-1.434z" />
    </svg>
  );
}

// Official Real WhatsApp SVG Icon
function WhatsAppRealIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M16 2C8.28 2 2 8.28 2 16c0 2.65.73 5.13 2 7.26L2 30l6.93-1.95A13.93 13.93 0 0016 30c7.72 0 14-6.28 14-14S23.72 2 16 2zm0 25.55c-2.31 0-4.48-.67-6.31-1.84l-.45-.29-4.13 1.16 1.18-4.02-.31-.47A11.45 11.45 0 014.55 16c0-6.31 5.14-11.45 11.45-11.45S27.45 9.69 27.45 16 22.31 27.55 16 27.55zm6.86-8.73c-.38-.19-2.23-1.1-2.58-1.23-.35-.13-.6-.19-.85.19-.25.38-.98 1.23-1.2 1.48-.22.25-.44.28-.82.09-.38-.19-1.61-.59-3.07-1.89-1.14-1.02-1.9-2.28-2.12-2.66-.22-.38-.02-.58.17-.77.17-.17.38-.44.57-.66.19-.22.25-.38.38-.63.13-.25.06-.47-.03-.66-.09-.19-.85-2.05-1.17-2.81-.31-.74-.63-.64-.86-.65l-.73-.01c-.25 0-.66.09-1.01.47-.35.38-1.32 1.29-1.32 3.15 0 1.86 1.35 3.66 1.54 3.91.19.25 2.66 4.06 6.44 5.7 3.78 1.64 3.78 1.09 4.47 1.03.69-.06 2.23-.91 2.55-1.79.32-.88.32-1.64.22-1.79-.1-.16-.35-.25-.73-.44z" />
    </svg>
  );
}

export function FloatingContact() {
  const location = useLocation();
  const [visible, setVisible] = useState(false);
  const [is404, setIs404] = useState(false);

  useEffect(() => {
    const check404 = () => {
      const isNotFound =
        document.body.classList.contains("not-found-page") ||
        document.querySelector(".not-found-page-marker") !== null ||
        window.location.pathname.toLowerCase().includes("goa");
      setIs404(Boolean(isNotFound));
    };
    check404();
    const observer = new MutationObserver(check404);
    observer.observe(document.body, { attributes: true, childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // Smooth entrance after page mount
    const timer = setTimeout(() => setVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const isGoaPath = location.pathname.toLowerCase().includes("goa");

  if (!visible || is404 || isGoaPath) return null;

  return (
    <aside
      aria-label="Direct VIP Contact"
      className="floating-contact-root fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end pointer-events-auto select-none font-sans gap-3"
    >
      {/* 1. TELEGRAM CTA BUTTON */}
      <motion.div
        initial={{ opacity: 0, y: 15, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="relative group flex items-center gap-2.5"
      >
        {/* Hover tooltip for desktop */}
        <div className="pointer-events-none opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200 flex items-center gap-2 rounded-full border border-sky-400/60 bg-black/90 px-3 py-1.5 text-xs text-white shadow-xl backdrop-blur-md whitespace-nowrap">
          <span className="h-2 w-2 rounded-full bg-sky-400 animate-pulse" />
          <span className="text-xs font-semibold text-sky-300">
            Chat on Telegram
          </span>
        </div>

        <a
          href={TELEGRAM_URL}
          target="_blank"
          rel={EXTERNAL_LINK_REL}
          aria-label="Direct Chat on Telegram"
          className="group relative flex h-13 w-13 sm:h-14 sm:w-14 items-center justify-center rounded-full border-2 border-sky-400/80 bg-gradient-to-br from-[#2AABEE] via-[#229ED9] to-[#0088cc] text-white shadow-[0_10px_30px_rgba(34,158,217,0.45)] transition-all duration-300 hover:scale-110 hover:shadow-[0_14px_40px_rgba(34,158,217,0.7)] active:scale-95"
        >
          {/* Pulsating sky-blue ambient glow */}
          <span className="absolute -inset-1 rounded-full bg-[#229ED9] opacity-35 blur-md transition-opacity group-hover:opacity-75 animate-pulse" />

          {/* Official Telegram Icon */}
          <TelegramRealIcon className="w-6 h-6 sm:w-7 sm:h-7 text-white relative -translate-x-[0.5px] translate-y-[0.5px] transition-transform duration-300 group-hover:scale-110 drop-shadow-sm" />
        </a>
      </motion.div>

      {/* 2. WHATSAPP CTA BUTTON */}
      <motion.div
        initial={{ opacity: 0, y: 15, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="relative group flex items-center gap-2.5"
      >
        {/* Hover tooltip for desktop */}
        <div className="pointer-events-none opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200 flex items-center gap-2 rounded-full border border-emerald-400/60 bg-black/90 px-3 py-1.5 text-xs text-white shadow-xl backdrop-blur-md whitespace-nowrap">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-semibold text-emerald-300">
            Chat on WhatsApp
          </span>
        </div>

        <a
          href={whatsappHrefWithMessage(DEFAULT_MESSAGE)}
          target="_blank"
          rel={WHATSAPP_LINK_REL}
          aria-label="Direct Chat on WhatsApp"
          className="group relative flex h-13 w-13 sm:h-14 sm:w-14 items-center justify-center rounded-full border-2 border-emerald-400/80 bg-gradient-to-br from-[#25D366] via-[#20ba59] to-[#128C7E] text-white shadow-[0_10px_30px_rgba(37,211,102,0.45)] transition-all duration-300 hover:scale-110 hover:shadow-[0_14px_40px_rgba(37,211,102,0.7)] active:scale-95"
        >
          {/* Pulsating green ambient glow */}
          <span className="absolute -inset-1 rounded-full bg-[#25D366] opacity-35 blur-md transition-opacity group-hover:opacity-75 animate-pulse" />

          {/* Official Real WhatsApp Icon */}
          <WhatsAppRealIcon className="w-6 h-6 sm:w-7 sm:h-7 text-white relative transition-transform duration-300 group-hover:scale-110 drop-shadow-sm" />
        </a>
      </motion.div>
    </aside>
  );
}
