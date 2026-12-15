// Partner programme shown on /partners (PARTNERS-PLAN.md in uddokta-app). The rates are typed here and must be changed
// together with the console's partner settings (step 2); the amounts in the examples follow the plans in src/pricing.ts.
import type { Lang } from "./site";

export const RATES = { referral: 20, partnership: 50 } as const; // percent of the store's first plan payment
export const WAIT_DAYS = 30; // days a partnership commission waits
export const REFERRAL_HANDOVER_DAYS = 90; // a referral still waiting for the hand-over after this long is cancelled

export const partnersPath = (lang: Lang) => (lang === "en" ? "/en/partners/" : "/partners/");

// What the client actually paid × the rate, rounded up to whole taka (the plan's "Money" section).
export const commission = (paid: number, percent: number) => Math.ceil((paid * percent) / 100);

export const applyUrl = (whatsapp: string, lang: Lang) => {
  const text = lang === "bn"
    ? "আসসালামু আলাইকুম, উদ্যোক্তা কমার্সের পার্টনার প্রোগ্রামে আবেদন করতে চাই।"
    : "Hi, I'd like to apply to the Uddokta Commerce partner programme.";
  return `${whatsapp}?text=${encodeURIComponent(text)}`;
};
