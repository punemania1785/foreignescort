import { useEffect } from "react";
import { useLocation } from "@tanstack/react-router";
import {
  loadAhrefsAnalyticsScript,
  loadGoogleAnalyticsScript,
  trackGaPageView,
} from "@/lib/google-analytics";

function currentPagePath() {
  return window.location.pathname + window.location.search;
}

/** Loads third-party analytics on the client only (avoids SSR/hydration issues). */
export function AnalyticsBootstrap() {
  const { pathname } = useLocation();

  useEffect(() => {
    loadAhrefsAnalyticsScript();
    loadGoogleAnalyticsScript(() => {
      trackGaPageView(currentPagePath());
    });
  }, []);

  useEffect(() => {
    trackGaPageView(currentPagePath());
  }, [pathname]);

  return null;
}
