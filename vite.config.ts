
// @lovable.dev/vite-tanstack-config already includes all required plugins.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    // Keep the existing SSR server entry
    server: { entry: "server" },
  },

  vite: {
    server: {
      host: "0.0.0.0",
      port: 8080,
      allowedHosts: [
        "foreignescort.com",
        "www.foreignescort.com",
      ],
    },
  },
});
