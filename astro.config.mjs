import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";
import { DEVELOPERS_LISTED } from "./src/developers.ts";

// Placeholder blog posts removed on 2026-12-19. The two with a close replacement point to it; the other three
// (ai-tools-for-small-business, ecommerce-trends-2024, entrepreneur-failure-story) are left to the 404 page,
// so search engines drop them instead of treating them as moved.
const RETIRED_POSTS = {
  "/blog/digital-payment-gateways-bd": "/blog/advance-payment-bkash-nagad/",
  "/blog/minimalist-design-sales": "/blog/landing-page-guide/",
};

// The agency pages were retired when the site became the Uddokta Commerce product site.
// Every URL ends in "/" so canonical, hreflang and sitemap addresses match the built folders.
export default defineConfig({
  site: "https://uddokta.co",
  trailingSlash: "always",
  integrations: [
    tailwind(),
    // Bangla at "/", English at "/en/": the sitemap pairs each page with its translation.
    // The developer docs stay out of the sitemap until the API is released (DEVELOPERS_LISTED in src/developers.ts).
    sitemap({ i18n: { defaultLocale: "bn", locales: { bn: "bn", en: "en" } }, filter: (page) => (DEVELOPERS_LISTED || !page.includes("/developers/")) && !Object.keys(RETIRED_POSTS).some((from) => page.includes(`${from}/`)) }),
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
    ...RETIRED_POSTS,
  },
});
