import { defineConfig, fontProviders } from "astro/config";
import react from "@astrojs/react";

// https://astro.build/config
export default defineConfig({
  site: "https://www.alexaronsky.com",
  integrations: [react()],
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Roboto",
      cssVariable: "--font-roboto",
      fallbacks: ["system-ui", "sans-serif"],
      options: {
        variants: [
          {
            src: ["./src/assets/fonts/roboto-latin-wght-normal.woff2"],
            weight: "100 900",
            style: "normal",
          },
        ],
      },
    },
  ],
});
