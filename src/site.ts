// Addresses and contact details used across the site.
export const APP_URL = "https://admin.uddokta.co";
export const SIGNUP_URL = `${APP_URL}/signup`;
export const LOGIN_URL = `${APP_URL}/login`;
export const PHONE = "+৮৮০ ১৬৪৩-২৮৬৪৭০";
export const PHONE_TEL = "+8801643286470";
export const WHATSAPP_URL = "https://wa.me/8801643286470";
export const EMAIL = "hello@uddokta.co";

// Bangla lives at "/", English at "/en/".
export type Lang = "bn" | "en";
export const BRAND = { bn: "উদ্যোক্তা কমার্স", en: "Uddokta Commerce" };

// Official social profiles (icons in components/Footer.astro, Organization "sameAs" in layouts/Layout.astro).
export const SOCIAL = [
  { name: "Facebook", url: "https://www.facebook.com/uddoktacommerce" },
  { name: "YouTube", url: "https://www.youtube.com/@uddoktacommerce" },
  { name: "Instagram", url: "https://www.instagram.com/uddoktacommerce/" },
  { name: "TikTok", url: "https://www.tiktok.com/@uddokta.commerce" },
] as const;

// Google Analytics 4 measurement ID (G-XXXXXXXXXX). Empty = no analytics. Loads only in production builds.
// The dashboard (admin.uddokta.co) must use the same ID so a visit and its sign-up count as one journey.
export const GA_ID = "G-PNHP4Z3DVH";

// Meta (Facebook) Pixel for our own ads. Empty = no pixel. Loads only in production builds. The dashboard's sign-up
// screen loads the same ID and sends CompleteRegistration when an account is made (apps/dashboard/src/meta-pixel.ts).
export const META_PIXEL_ID = "1621306095970397";

// Microsoft Clarity project ID (Clarity › Settings › Overview): replays and heatmaps of visits to this site. Empty = off.
// Loads only in production builds, and never in the dashboard, where sellers' and buyers' details are on screen.
export const CLARITY_ID = "10299soahu8";
