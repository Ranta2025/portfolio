// @ts-check
import { defineConfig, fontProviders } from "astro/config";

// Static output: deployable to GitHub Pages, Netlify, Vercel or any file server.
// Keep in sync with src/data/site.ts. Update if the Vercel project gets another name.
export default defineConfig({
  site: "https://rafael-tanda.vercel.app",
  output: "static",
  // Fonts are downloaded at build time and served from this site: no third-party requests.
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Bricolage Grotesque",
      cssVariable: "--font-bricolage",
      weights: ["500 800"],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["system-ui", "sans-serif"],
    },
    {
      provider: fontProviders.google(),
      name: "Instrument Sans",
      cssVariable: "--font-instrument",
      weights: ["400 700"],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["system-ui", "sans-serif"],
    },
    {
      provider: fontProviders.google(),
      name: "JetBrains Mono",
      cssVariable: "--font-jetbrains",
      weights: ["400 800"],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["ui-monospace", "monospace"],
    },
  ],
});
