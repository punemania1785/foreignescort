import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const router = createRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    // Keep /page and /page/ as the same document. Default "never" 307s the
    // slashed URL, which Search Console reports as "Page with redirect".
    trailingSlash: "preserve",
  });

  return router;
};
