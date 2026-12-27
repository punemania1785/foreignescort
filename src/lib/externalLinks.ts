/** Generic third-party links (maps, etc.). */
export const EXTERNAL_LINK_REL = "noopener noreferrer nofollow";

/** WhatsApp — full URL in `href` for crawlers; allow follow for outbound discovery. */
export const WHATSAPP_LINK_REL = "noopener noreferrer";

export const WHATSAPP_PHONE = "917330004111";
export const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_PHONE}`;

export const GOOGLE_MAPS_CANONICAL_HREF = "https://www.google.com/maps";

export function whatsappHrefWithMessage(message: string): string {
  return `${WHATSAPP_HREF}?text=${encodeURIComponent(message)}`;
}

export function openExternalUrl(url: string, event?: { preventDefault: () => void }): void {
  event?.preventDefault();
  window.open(url, "_blank", "noopener,noreferrer");
}

/** Keep the real destination in href so maps and other outbound links stay useful. */
export function crawlerSafeHref(actualUrl: string): string {
  return actualUrl;
}

export function opensAlternateUrlOnClick(_actualUrl: string): boolean {
  return false;
}
