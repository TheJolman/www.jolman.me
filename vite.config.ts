import { fileURLToPath } from "node:url";
import preact from "@preact/preset-vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

import { fetchResume } from "./src/resume.ts";

export default defineConfig(async ({ command }) => ({
  // Markdown’s browser entity decoder accesses document during module import.
  resolve: {
    alias: {
      "decode-named-character-reference": fileURLToPath(
        import.meta.resolve("decode-named-character-reference"),
      ),
    },
  },
  define: {
    "import.meta.env.RESUME_SNAPSHOT": JSON.stringify(
      command === "build"
        ? await fetchResume().catch((error) => {
            console.warn("Building with the résumé PDF link only:", error);
            return "";
          })
        : "",
    ),
  },
  plugins: [
    tailwindcss(),
    preact({
      prerender: {
        enabled: true,
        renderTarget: "#app",
        additionalPrerenderRoutes: ["/404"],
        previewMiddlewareEnabled: true,
        previewMiddlewareFallback: "/404",
      },
    }),
  ],
}));
