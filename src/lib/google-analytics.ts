/** PAN India stream + foreignescort.com web stream */
export const GA_MEASUREMENT_IDS = ["G-EJH2G20L4J", "G-3XFTS1JBMD"] as const;

export const GA_MEASUREMENT_ID = GA_MEASUREMENT_IDS[0];

export const AHREFS_ANALYTICS_KEY = "F67bCMwOHevYx6yFc03wDg";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function ensureDataLayer() {
  if (!window.dataLayer) {
    window.dataLayer = [];
  }
  return window.dataLayer;
}

export function initGtag() {
  if (typeof window === "undefined") return;
  if (window.gtag) return;

  const dataLayer = ensureDataLayer();
  window.gtag = function gtag() {
    dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  for (const id of GA_MEASUREMENT_IDS) {
    window.gtag("config", id, { send_page_view: false });
  }
}

export function loadGoogleAnalyticsScript(onReady?: () => void) {
  if (typeof document === "undefined") return;
  const src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  const existing = document.querySelector(`script[src="${src}"]`) as HTMLScriptElement | null;

  initGtag();

  if (existing) {
    if (existing.dataset.loaded === "true") onReady?.();
    else existing.addEventListener("load", () => onReady?.(), { once: true });
    return;
  }

  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  script.addEventListener(
    "load",
    () => {
      script.dataset.loaded = "true";
      onReady?.();
    },
    { once: true },
  );
  document.head.appendChild(script);
}

export function loadAhrefsAnalyticsScript() {
  if (typeof document === "undefined") return;
  const src = "https://analytics.ahrefs.com/analytics.js";
  if (document.querySelector(`script[src="${src}"]`)) return;

  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  script.setAttribute("data-key", AHREFS_ANALYTICS_KEY);
  document.head.appendChild(script);
}

export function trackGaPageView(path: string) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  for (const id of GA_MEASUREMENT_IDS) {
    window.gtag("config", id, {
      page_path: path,
      page_title: document.title,
    });
  }
}
