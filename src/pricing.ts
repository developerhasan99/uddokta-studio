// Plans shown on /pricing. Keep in step with the public plans in the Uddokta console (Plans page): same names, prices,
// limits and tools. The app enforces the console's values; this page only describes them.
import type { Lang } from "./site";

type Pair = { bn: string; en: string };
export type ToolKey =
  | "onlineStore" | "customDomain" | "courierBooking" | "discounts" | "fakeOrderProtection"
  | "incompleteOrders" | "repeatSales" | "analytics" | "adTracking" | "api" | "liveSupport";

export type Plan = {
  id: string;
  name: Pair;
  tagline: Pair;
  price: number; // taka per month, 0 = free
  // What 3, 6 and 12 months cost together (console: Plans › Longer billing periods). Left out = monthly × months.
  periods?: { 3: number; 6: number; 12: number };
  orders: number; // orders a month, a soft limit (console: Orders a month); never unlimited
  // Every limit is a number: no plan is unlimited (the console refuses a blank limit).
  products: number;
  landingPages: number;
  team: number;
  storageMb: number;
  buyerSms: number; // buyer sign-in texts a month (console: Buyer sign-in texts a month)
  tools: ToolKey[];
  popular?: boolean;
};

export const plans: Plan[] = [
  {
    id: "free",
    name: { bn: "ফ্রি", en: "Free" },
    tagline: { bn: "প্রথম পণ্য বিক্রি শুরু করতে", en: "To start selling your first product" },
    price: 0, orders: 50, products: 25, landingPages: 3, team: 1, storageMb: 300, buyerSms: 0,
    tools: ["fakeOrderProtection", "incompleteOrders"],
  },
  {
    id: "starter",
    name: { bn: "স্টার্টার", en: "Starter" },
    tagline: { bn: "নিয়মিত অর্ডার আসা নতুন ব্যবসার জন্য", en: "For new businesses with regular orders" },
    price: 499, periods: { 3: 1419, 6: 2699, 12: 4999 }, orders: 500, products: 200, landingPages: 15, team: 3, storageMb: 2048, buyerSms: 50,
    tools: ["onlineStore", "customDomain", "courierBooking", "discounts", "fakeOrderProtection", "incompleteOrders", "repeatSales", "adTracking", "liveSupport"],
  },
  {
    id: "growth",
    name: { bn: "গ্রোথ", en: "Growth" },
    tagline: { bn: "টিম আর নিজের ব্র্যান্ড নিয়ে বাড়তে থাকা ব্যবসার জন্য", en: "For growing brands with a team" },
    price: 999, periods: { 3: 2849, 6: 5399, 12: 9999 }, orders: 1500, products: 300, landingPages: 50, team: 6, storageMb: 10240, buyerSms: 100,
    tools: ["onlineStore", "customDomain", "courierBooking", "discounts", "fakeOrderProtection", "incompleteOrders", "repeatSales", "analytics", "adTracking", "api", "liveSupport"],
    popular: true,
  },
  {
    id: "pro",
    name: { bn: "প্রো", en: "Pro" },
    tagline: { bn: "অনেক পণ্য আর বড় টিমের জন্য", en: "For large catalogues and bigger teams" },
    price: 1999, periods: { 3: 5699, 6: 10799, 12: 19999 }, orders: 3000, products: 500, landingPages: 100, team: 15, storageMb: 30720, buyerSms: 200,
    tools: ["onlineStore", "customDomain", "courierBooking", "discounts", "fakeOrderProtection", "incompleteOrders", "repeatSales", "analytics", "adTracking", "api", "liveSupport"],
  },
];

// Names match the dashboard's Billing page (storefront/src/plans.ts in the app), with a line on what each does.
// Extra buyer sign-in texts, used after a plan's monthly texts run out; they never expire. Mirrors smsPacks in the app's
// apps/storefront/src/plans.ts by hand.
export const smsPacks = [{ texts: 500, price: 300 }, { texts: 1000, price: 550 }, { texts: 5000, price: 2500 }];

export const tools: { key: ToolKey; name: Pair; about: Pair }[] = [
  { key: "fakeOrderProtection", name: { bn: "ভুয়া অর্ডার থেকে সুরক্ষা", en: "Fake-order protection" }, about: { bn: "সন্দেহজনক নম্বর ব্লক, একই পণ্যে বারবার অর্ডার চিহ্নিত", en: "Block suspicious numbers, flag repeat orders" } },
  { key: "incompleteOrders", name: { bn: "অসম্পূর্ণ অর্ডার", en: "Incomplete orders" }, about: { bn: "যারা ফর্ম পূরণ করেও অর্ডার দেননি, তাদের কল করুন", en: "Call buyers who filled the form but did not order" } },
  { key: "onlineStore", name: { bn: "অনলাইন স্টোর", en: "Online store" }, about: { bn: "হোম, ক্যাটাগরি, সার্চ, কার্ট আর ক্রেতার অ্যাকাউন্ট", en: "Home, collections, search, cart and buyer accounts" } },
  { key: "courierBooking", name: { bn: "এক ক্লিকে কুরিয়ার বুকিং", en: "One-click courier booking" }, about: { bn: "Steadfast-এ সরাসরি পার্সেল বুক আর ট্র্যাকিং", en: "Book and track Steadfast parcels directly" } },
  { key: "discounts", name: { bn: "ডিসকাউন্ট ও কুপন", en: "Discounts and coupons" }, about: { bn: "কুপন কোড, অটো অফার, বাই ওয়ান গেট ওয়ান, ফ্রি ডেলিভারি", en: "Coupon codes, automatic offers, buy X get Y, free delivery" } },
  { key: "repeatSales", name: { bn: "রিপিট সেল", en: "Repeat sales" }, about: { bn: "আগের ক্রেতাদের আবার কেনার জন্য কল লিস্ট", en: "A call list of past buyers ready to buy again" } },
  { key: "adTracking", name: { bn: "বিজ্ঞাপন ট্র্যাকিং", en: "Ad tracking" }, about: { bn: "Meta ও TikTok পিক্সেল, অর্ডার রিপোর্টসহ", en: "Meta and TikTok pixels, reporting orders" } },
  { key: "analytics", name: { bn: "হিসাব ও লাভ", en: "Analytics and profit" }, about: { bn: "বিক্রি, ফেরত আর কেনা দাম বাদে আসল লাভ", en: "Sales, returns and real profit after buying price" } },
  { key: "api", name: { bn: "এআই অ্যাপ আর REST API", en: "AI apps and REST API" }, about: { bn: "Claude বা ChatGPT দিয়ে দোকান চালান, বা নিজের সফটওয়্যার আর শিট জুড়ুন", en: "Run your store from Claude or ChatGPT, or connect your own software and sheets" } },
  { key: "liveSupport", name: { bn: "লাইভ সাপোর্ট চ্যাট", en: "Live support chat" }, about: { bn: "ড্যাশবোর্ড থেকেই উদ্যোক্তা টিমের সাথে চ্যাট, স্ক্রিনশটসহ", en: "Chat with the Uddokta team from the dashboard, with screenshots" } },
  { key: "customDomain", name: { bn: "নিজের ডোমেইন", en: "Own domain" }, about: { bn: "yourshop.com-এ আপনার স্টোর আর পেজ", en: "Your store and pages on yourshop.com" } },
];

// In every plan, free included.
export const included: Pair[] = [
  { bn: "অর্ডার ফর্মসহ ল্যান্ডিং পেজ বিল্ডার", en: "Landing page builder with order form" },
  { bn: "অর্ডার ম্যানেজমেন্ট আর স্ট্যাটাস", en: "Order management and statuses" },
  { bn: "পণ্য, ভ্যারিয়েন্ট, স্টক আর মিডিয়া গ্যালারি", en: "Products, variants, stock and media gallery" },
  { bn: "নিজে ডেলিভারি আর ডেলিভারি চার্জের নিয়ম", en: "Self delivery and delivery charge rules" },
  { bn: "বিকাশ, নগদ, রকেট বা ব্যাংকে অগ্রিম পেমেন্ট", en: "Advance payment by bKash, Nagad, Rocket or bank" },
  { bn: "থার্মাল প্রিন্টারে বারকোডসহ লেবেল", en: "Barcode labels for thermal printers" },
  { bn: "Shopify আর WooCommerce থেকে পণ্য ইমপোর্ট", en: "Product import from Shopify and WooCommerce" },
  { bn: "পুরো ড্যাশবোর্ড বাংলা ও ইংরেজিতে", en: "The whole dashboard in Bangla and English" },
  { bn: "প্রতি অর্ডারে কোনো কমিশন নেই", en: "No commission on any order" },
];

const bnDigits = (s: string) => s.replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[Number(d)]);
export const num = (n: number, lang: Lang) => {
  const s = n.toLocaleString("en-US");
  return lang === "bn" ? bnDigits(s) : s;
};
export const storage = (mb: number, lang: Lang) => (mb >= 1024 ? `${num(mb / 1024, lang)} GB` : `${num(mb, lang)} MB`);

// Billing periods on the pricing page, with the saving against paying monthly (whole percent). Yearly at about two
// months' price off reads as "2 months free", as on the dashboard's Billing page.
export const periods = [1, 3, 6, 12] as const;
export type Period = (typeof periods)[number];
export const periodTotal = (p: Plan, m: Period) => (m === 1 ? p.price : p.periods?.[m] ?? p.price * m);
export const periodSaving = (p: Plan, m: Period) => (p.price ? Math.max(0, Math.round((1 - periodTotal(p, m) / (p.price * m)) * 100)) : 0);
