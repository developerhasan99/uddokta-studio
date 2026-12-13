// Seller reviews and the businesses selling on Uddokta, for the home page. Both sections stay hidden until
// they hold real sellers: replace every placeholder below with real, approved words and logos, then turn the switch on.
// Never publish the placeholders: a made-up review shown as real misleads buyers of our plans.
type Pair = { bn: string; en: string };

export const showReviews = false;
export const showCompanies = false;

// One seller's review. quote in both languages (the English page shows en); shop links to their store if url is set.
export type Review = { name: Pair; shop: Pair; quote: Pair; url?: string };

export const reviews: Review[] = [
  {
    name: { bn: "বিক্রেতার নাম", en: "Seller name" },
    shop: { bn: "দোকানের নাম", en: "Shop name" },
    quote: { bn: "এখানে একজন আসল সেলারের কথা বসবে: কী সমস্যা ছিল, উদ্যোক্তা কমার্সে কী বদলেছে।", en: "A real seller's words go here: what the problem was, and what changed with Uddokta Commerce." },
  },
  {
    name: { bn: "বিক্রেতার নাম", en: "Seller name" },
    shop: { bn: "দোকানের নাম", en: "Shop name" },
    quote: { bn: "এখানে একজন আসল সেলারের কথা বসবে, সম্ভব হলে একটি সংখ্যাসহ, যেমন ফেরত কতটা কমেছে।", en: "A real seller's words go here, with a number if possible, such as how far returns dropped." },
  },
  {
    name: { bn: "বিক্রেতার নাম", en: "Seller name" },
    shop: { bn: "দোকানের নাম", en: "Shop name" },
    quote: { bn: "এখানে একজন আসল সেলারের কথা বসবে: কোন ফিচারটি তাঁর সবচেয়ে কাজে লাগে।", en: "A real seller's words go here: the feature that helps them most." },
  },
];

// A business selling on Uddokta. logo is a file in src/assets/companies/ (SVG or PNG, on a transparent background);
// without one the name is shown as text.
export type Company = { name: string; logo?: string; url?: string };

export const companies: Company[] = [
  { name: "Shop one" }, { name: "Shop two" }, { name: "Shop three" }, { name: "Shop four" }, { name: "Shop five" }, { name: "Shop six" },
];
