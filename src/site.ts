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

// Official social profiles (Organization "sameAs" in layouts/Layout.astro).
export const SOCIAL = ["https://www.facebook.com/uddoktacommerce", "https://www.instagram.com/uddoktacommerce/"];

// Google Analytics 4 measurement ID (G-XXXXXXXXXX). Empty = no analytics. Loads only in production builds.
// The dashboard (admin.uddokta.co) must use the same ID so a visit and its sign-up count as one journey.
export const GA_ID = "G-PNHP4Z3DVH";
