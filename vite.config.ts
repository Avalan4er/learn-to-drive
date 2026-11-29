import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  base: "/learn-to-drive/",
  plugins: [
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["icon.svg", "fonts/*.woff2"],
      manifest: {
        name: "LearnToDrive",
        short_name: "LearnToDrive",
        description: "Правила дорожного движения: короткий урок каждый день.",
        lang: "ru",
        start_url: "/learn-to-drive/",
        display: "standalone",
        theme_color: "#14171a",
        background_color: "#14171a",
        icons: [
          { src: "icon.svg", sizes: "any", type: "image/svg+xml" },
          {
            src: "icon.svg",
            sizes: "any",
            type: "image/svg+xml",
            purpose: "maskable",
          },
        ],
      },
    }),
  ],
});
