import { useEffect, useState, type MouseEvent, type ReactNode } from "react";
import { Menu, X, MessageCircle, Send } from "lucide-react";
import logoImg from "@/assets/logo.webp";
import { FOOTER, NAV_LINKS } from "@/constants/homepage";

export type SiteNavLink = { label: string; href: string };

type SiteHeaderProps = {
  variant?: "overlay" | "solid";
  /** beige keeps the bar cream until the page scrolls, then it turns dark. */
  tone?: "dark" | "beige";
  activeLabel?: string;
  links?: SiteNavLink[];
  /** scroll keeps #anchors on this page. route sends them to the homepage. */
  anchorMode?: "scroll" | "route";
  /** Hash links that scroll on the current page even when anchorMode is route (e.g. #bangalore-locations). */
  pageScrollAnchors?: string[];
  showActions?: boolean;
  trailing?: ReactNode;
};

const TELEGRAM_URL = "https://telegram.me/MrX1406";

const focusRing =
  "cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c9a96e]";

function resolveHref(href: string, anchorMode: "scroll" | "route", pageScrollAnchors: string[] = []) {
  if (pageScrollAnchors.includes(href)) return href;
  if (anchorMode === "scroll") return href;
  if (href === "#home") return "/";
  if (href.startsWith("#")) return `/${href}`;
  return href;
}

export function SiteHeader({
  variant = "solid",
  tone = "dark",
  activeLabel,
  links = NAV_LINKS,
  anchorMode = "route",
  pageScrollAnchors = [],
  showActions = false,
  trailing,
}: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const overlay = variant === "overlay";
  const light = tone === "beige" && !scrolled;

  useEffect(() => {
    if (!overlay && tone !== "beige") return;
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overlay, tone]);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const onNavigate = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    const scrollOnPage =
      (anchorMode === "scroll" || pageScrollAnchors.includes(href)) && href.startsWith("#");
    if (scrollOnPage) {
      event.preventDefault();
      setMenuOpen(false);
      const sectionId = href.replace(/^#/, "");
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    // Closing the menu here unmounts the link before the browser follows it.
  };

  const headerClass = light
    ? "fixed top-0 inset-x-0 z-50 border-b border-[#1c1915]/10 bg-[#f3eee6]/95 backdrop-blur-md transition-colors duration-300"
    : overlay
      ? `fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${scrolled ? "bg-black/25 backdrop-blur-sm" : "bg-transparent"}`
      : "fixed top-0 inset-x-0 z-50 bg-black/85 backdrop-blur-md border-b border-white/10";

  const barClass = overlay
    ? `mx-auto flex max-w-[1400px] items-center justify-between px-6 sm:px-10 md:px-14 transition-all duration-300 ease-in-out ${scrolled ? "py-2" : "py-4 md:py-5"}`
    : "mx-auto flex max-w-[1400px] items-center justify-between px-6 sm:px-10 md:px-14 py-3 md:py-4";

  const logoClass = overlay
    ? `w-auto object-contain transition-all duration-300 ease-in-out ${scrolled ? "h-10 md:h-11" : "h-14 md:h-16"}`
    : "h-11 md:h-14 w-auto object-contain";

  const linkClass = (label: string) => {
    const active = label === activeLabel;
    const size = overlay ? (scrolled ? "text-[0.8rem]" : "text-[0.875rem]") : "text-sm";
    const color = light
      ? active
        ? "text-[#6b4f2a]"
        : "text-[#1c1915]/80 hover:text-[#1c1915]"
      : active
        ? "text-[#c9a96e]"
        : "text-white/95 hover:text-[#c9a96e]";
    return `font-sans font-medium no-underline transition-colors duration-300 ease-in-out ${size} ${focusRing} ${color}`;
  };

  const solidAction = light
    ? "inline-flex cursor-pointer items-center gap-1.5 border border-[#1c1915] bg-[#1c1915] !px-5 !py-2 text-xs uppercase tracking-wider text-[#f3eee6] transition-colors hover:bg-[#2a241c]"
    : "btn-gold !py-2 !px-5 text-xs inline-flex items-center gap-1.5";
  const outlineAction = light
    ? "inline-flex cursor-pointer items-center gap-1.5 border border-[#1c1915]/35 bg-transparent !px-4 !py-2 text-xs uppercase tracking-wider text-[#1c1915] transition-colors hover:border-[#1c1915] hover:bg-[#1c1915] hover:text-[#f3eee6]"
    : "btn-gold-outline !py-2 !px-4 text-xs inline-flex items-center gap-1.5";

  return (
    <>
      <header className={headerClass}>
        <div className={barClass}>
          <a href="/" className={`shrink-0 ${focusRing}`} aria-label="Foreign Escorts home">
            <img
              src={logoImg}
              alt="Foreign Escorts"
              width={160}
              height={64}
              decoding="async"
              fetchPriority="low"
              className={logoClass}
            />
          </a>

          <nav className="hidden items-center gap-7 lg:flex xl:gap-9" aria-label="Primary">
            {links.map((link) => {
              const href = resolveHref(link.href, anchorMode, pageScrollAnchors);
              return (
                <a
                  key={link.label}
                  href={href}
                  aria-current={link.label === activeLabel ? "page" : undefined}
                  onClick={(event) => onNavigate(event, link.href)}
                  className={linkClass(link.label)}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            {trailing && <div className="hidden lg:block">{trailing}</div>}
            {showActions && (
              <div className="hidden xl:flex items-center gap-3">
                <a
                  href={TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                      className={`${outlineAction} ${focusRing}`}
                >
                  <Send size={13} aria-hidden="true" /> Telegram
                </a>
                <a
                  href={FOOTER.contact.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                      className={`${solidAction} ${focusRing}`}
                >
                  <MessageCircle size={14} aria-hidden="true" /> WhatsApp
                </a>
              </div>
            )}

            <button
              type="button"
              className={`${light ? "text-[#1c1915]" : "text-white"} lg:hidden min-h-11 min-w-11 inline-flex items-center justify-center ${focusRing}`}
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
            >
              <Menu size={24} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className={`fixed inset-0 z-[60] flex flex-col ${light ? "bg-[#f3eee6] text-[#1c1915]" : "bg-black text-white"}`} role="dialog" aria-modal="true" aria-label="Menu">
          <div className={`flex items-center justify-between px-6 py-4 border-b ${light ? "border-[#1c1915]/10" : "border-white/10"}`}>
            <a href="/" className={focusRing} aria-label="Foreign Escorts home" onClick={() => setMenuOpen(false)}>
              <img src={logoImg} alt="Foreign Escorts" className="h-12 w-auto object-contain" />
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className={`${light ? "text-[#1c1915]" : "text-white"} min-h-11 min-w-11 inline-flex items-center justify-center ${focusRing}`}
            >
              <X size={24} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
          <nav className="flex flex-1 flex-col items-center justify-center gap-8 px-6" aria-label="Mobile">
            {links.map((link) => {
              const href = resolveHref(link.href, anchorMode, pageScrollAnchors);
              return (
                <a
                  key={link.label}
                  href={href}
                  aria-current={link.label === activeLabel ? "page" : undefined}
                  onClick={(event) => onNavigate(event, link.href)}
                  className={`font-sans text-lg font-medium no-underline transition-colors duration-300 ${focusRing} ${light ? (link.label === activeLabel ? "text-[#6b4f2a]" : "text-[#1c1915] hover:text-[#6b4f2a]") : link.label === activeLabel ? "text-[#c9a96e]" : "text-white hover:text-[#c9a96e]"}`}
                >
                  {link.label}
                </a>
              );
            })}
            {showActions && (
              <div className="flex w-full max-w-xs flex-col gap-3 pt-2">
                <a
                  href={TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${outlineAction} w-full py-2.5 justify-center ${focusRing}`}
                >
                  <Send size={14} aria-hidden="true" /> Telegram
                </a>
                <a
                  href={FOOTER.contact.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${solidAction} w-full py-2.5 justify-center ${focusRing}`}
                >
                  <MessageCircle size={14} aria-hidden="true" /> WhatsApp ({FOOTER.contact.phone})
                </a>
              </div>
            )}
            {trailing && <div className="xl:hidden">{trailing}</div>}
          </nav>
        </div>
      )}
    </>
  );
}
