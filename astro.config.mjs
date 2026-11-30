import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";

// The agency pages were retired when the site became the Uddokta Commerce product site.
// Every URL ends in "/" so canonical, hreflang and sitemap addresses match the built folders.
export default defineConfig({
  site: "https://uddokta.co",
  trailingSlash: "always",
  integrations: [
    tailwind(),
    // Bangla at "/", English at "/en/": the sitemap pairs each page with its translation.
    sitemap({ i18n: { defaultLocale: "bn", locales: { bn: "bn", en: "en" } } }),
  ],
  redirects: {
    "/about": "/",
    "/portfolio": "/",
    "/contact": "/#contact",
    "/services/digital-strategy": "/#features",
    "/services/ui-ux-design": "/#features",
    "/services/web-development": "/#features",
    "/services/app-solution": "/#features",
    "/services/brand-growth": "/#features",
    "/services/ecommerce-solution": "/#features",
  },
});
