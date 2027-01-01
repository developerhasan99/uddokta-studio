// Terms, privacy and refund policy for Uddokta Commerce itself (not the sellers' own store policies).
// Section bodies are our own trusted HTML (paragraphs and lists), rendered by components/Legal.astro.
import type { Lang } from "./site";

export type LegalKey = "terms" | "privacy" | "refund" | "partner-terms";
// `updated` overrides LEGAL_UPDATED for a document that changed on its own date.
type Doc = { title: string; lead: string; updated?: string; sections: { h: string; body: string }[] };

export const LEGAL_UPDATED = { bn: "১১ ডিসেম্বর ২০২৬", en: "11 December 2026" };
export const legalPath = (key: LegalKey, lang: Lang) => (lang === "en" ? `/en/${key}/` : `/${key}/`);
export const legalNames: Record<LegalKey, Record<Lang, string>> = {
  terms: { bn: "ব্যবহারের শর্তাবলী", en: "Terms of service" },
  privacy: { bn: "গোপনীয়তা নীতি", en: "Privacy policy" },
  refund: { bn: "রিফান্ড নীতি", en: "Refund policy" },
  "partner-terms": { bn: "পার্টনার প্রোগ্রামের শর্ত", en: "Partner programme terms" },
};

const ul = (items: string[]) => `<ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>`;
const p = (...lines: string[]) => lines.map((l) => `<p>${l}</p>`).join("");

export const legal: Record<LegalKey, Record<Lang, Doc>> = {
  terms: {
    bn: {
      title: "ব্যবহারের শর্তাবলী",
      lead: "উদ্যোক্তা কমার্সে অ্যাকাউন্ট খুললে বা দোকান চালালে এই শর্তগুলো মেনে নিচ্ছেন বলে ধরা হবে। সহজ ভাষায় লিখেছি, তবু কোথাও প্রশ্ন থাকলে আমাদের জানান।",
      updated: "১ জানুয়ারি ২০২৭",
      sections: [
        { h: "১. এই শর্ত কার জন্য", body: p(
          "উদ্যোক্তা কমার্স (এখানে “আমরা”) অনলাইন সেলারদের জন্য সফটওয়্যার: ড্যাশবোর্ড (admin.uddokta.co), ল্যান্ডিং পেজ, অনলাইন স্টোর, অর্ডার, কুরিয়ার বুকিং আর সংশ্লিষ্ট টুল। যিনি অ্যাকাউন্ট খোলেন, দোকানের মালিক এবং দোকানের টিমের সদস্য (এখানে “আপনি”), সবার জন্য এই শর্ত প্রযোজ্য।",
          "আপনার দোকান থেকে যিনি কেনেন (ক্রেতা), তাঁর সঙ্গে কেনাবেচার চুক্তি আপনার, আমাদের নয়। আমরা শুধু সফটওয়্যারটি দিই।",
        ) },
        { h: "২. অ্যাকাউন্ট", body: ul([
          "অ্যাকাউন্ট খুলতে আপনার বয়স কমপক্ষে ১৮ বছর হতে হবে।",
          "নাম, ইমেইল আর বাংলাদেশি মোবাইল নম্বর সঠিক দিন। নম্বরটি এসএমএস কোড দিয়ে যাচাই করা হয়।",
          "পাসওয়ার্ড নিজের কাছে রাখুন, কারও সঙ্গে শেয়ার করবেন না। টিমের প্রত্যেকে নিজের অ্যাকাউন্ট দিয়ে ঢুকবেন। আমন্ত্রণ লিংক দিয়েই টিমে যোগ দেওয়া যায়।",
          "দোকানের মালিক টিমের সদস্যদের কাজের দায়ও নেন। কাকে কোন ভূমিকা (অ্যাডমিন বা স্টাফ) দেবেন, তা মালিকই ঠিক করেন।",
          "অ্যাকাউন্টে অচেনা কোনো কাজ দেখলে সঙ্গে সঙ্গে আমাদের জানান এবং পাসওয়ার্ড বদলে দিন।",
        ]) },
        { h: "৩. আপনার দোকান, আপনার দায়িত্ব", body: p(
          "দোকানের বিক্রেতা আপনি। পণ্য, দাম, ছবি আর বর্ণনা ঠিক রাখা; সময়মতো ডেলিভারি; ফেরত, রিফান্ড আর ক্রেতার অভিযোগ মেটানো; ট্রেড লাইসেন্স, ভ্যাট বা অন্য যেকোনো আইনি অনুমতি ও কর: এসবের দায়িত্ব আপনার।",
          "নতুন দোকানে আমরা রিফান্ড, গোপনীয়তা, ডেলিভারি আর শর্তাবলীর খসড়া পাতা দিই। এগুলো শুরু করার সুবিধা মাত্র, আইনি পরামর্শ নয়। প্রকাশ করার আগে নিজের ব্যবসা অনুযায়ী পড়ে ঠিক করে নিন।",
        ) },
        { h: "৪. যা করা যাবে না", body: p("নিচের কাজে উদ্যোক্তা কমার্স ব্যবহার করা যাবে না:") + ul([
          "বাংলাদেশের আইনে নিষিদ্ধ বা লাইসেন্স ছাড়া বিক্রি নিষেধ এমন পণ্য বা সেবা: মাদক, অস্ত্র, বিস্ফোরক, চোরাই বা নকল পণ্য, লাইসেন্স ছাড়া ওষুধ, জুয়া, প্রাপ্তবয়স্কদের কনটেন্ট ইত্যাদি।",
          "প্রতারণা: ভুয়া অফার, মিথ্যা স্বাস্থ্য বা ফলাফলের দাবি, বানানো রিভিউ, টাকা নিয়ে পণ্য না পাঠানো।",
          "অন্যের ট্রেডমার্ক, ছবি বা লেখা অনুমতি ছাড়া ব্যবহার, বা অন্য কোনো প্রতিষ্ঠান সেজে পেজ বানানো।",
          "পাসওয়ার্ড, কার্ড বা ব্যাংকের তথ্য হাতানোর পেজ, ক্ষতিকর কোড, বা কাস্টম HTML দিয়ে ক্রেতার ক্ষতি করা।",
          "ক্রেতার তথ্য বিক্রি করা, অনুমতি ছাড়া স্প্যাম এসএমএস বা মেসেজ পাঠানো।",
          "সার্ভিসে অতিরিক্ত চাপ দেওয়া, অন্যের দোকান বা অ্যাকাউন্টে ঢোকার চেষ্টা, বা আমাদের নিরাপত্তা ভাঙার চেষ্টা।",
        ]) },
        { h: "৫. প্ল্যান ও পেমেন্ট", body: ul([
          "প্রতিটি দোকানের নিজস্ব প্ল্যান থাকে। ফ্রি প্ল্যানে কোনো টাকা লাগে না। পেইড প্ল্যানের দাম টাকায়, <a href=\"/pricing/\">দাম ও প্ল্যান</a> পাতায় দেওয়া আছে।",
          "প্রতিটি অ্যাকাউন্টে একটি ফ্রি দোকান খোলা যায়। এরপর খোলা প্রতিটি দোকানের জন্য একটি পেইড প্ল্যান বেছে নিতে হয়; পেমেন্ট না হওয়া পর্যন্ত (বা মেয়াদ শেষে আবার পেমেন্ট না হলে) সেই দোকান শুধু দোকানের টিমের যাচাই করা মোবাইল নম্বর থেকে পরীক্ষার অর্ডার নেয়। প্রতিটি প্ল্যানে মাসে অর্ডারের একটি সীমা আছে। সীমা পার হলেও ওই মাসে অর্ডার আসা বন্ধ হয় না, তবে পরের মাস থেকে বড় প্ল্যান নিতে হবে। পস কাউন্টারের বিক্রির আলাদা মাসিক সীমা আছে, প্ল্যানের অর্ডার সীমার পাঁচ গুণ, একই নিয়মে।",
          "পেমেন্ট আগে দিতে হয়, বিকাশ, নগদ বা ব্যাংকে, রেফারেন্সে দোকানের ঠিকানা লিখে। আমরা পেমেন্ট মিলিয়ে হাতে প্ল্যান চালু করি। প্ল্যান চলমান থাকলে নতুন মেয়াদ আগের শেষ তারিখ থেকে যোগ হয়।",
          "ফ্রি দোকানের মেয়াদ শেষে আবার পেমেন্ট না করলে দোকান ফ্রি প্ল্যানে চলে যায়। দোকান, পণ্য, অর্ডার আর পেজ থেকে যায়, তবে ফ্রি প্ল্যানে নেই এমন টুল বন্ধ হয় এবং সীমার বেশি নতুন কিছু যোগ করা যায় না।",
          "দাম বদলালে কমপক্ষে ৩০ দিন আগে জানাব। আগে থেকে পরিশোধ করা মেয়াদে নতুন দাম লাগবে না।",
          "বিকাশ, নগদ বা ব্যাংক যে চার্জ কাটে, তা পেমেন্টকারীর। রিফান্ডের নিয়ম <a href=\"/refund/\">রিফান্ড নীতিতে</a> আছে।",
        ]) },
        { h: "৬. অন্যদের সেবা", body: p(
          "কুরিয়ার (যেমন স্টেডফাস্ট), Meta ও TikTok পিক্সেল, নিজের ডোমেইন, বিকাশ বা নগদের মতো সেবা আপনি নিজের অ্যাকাউন্ট দিয়ে যুক্ত করেন। সেগুলোর নিজস্ব শর্ত ও চার্জ আছে। তাদের সেবা বন্ধ থাকলে, ভুল করলে বা নিয়ম বদলালে তার দায় আমাদের নয়।",
          "ক্যাশ অন ডেলিভারির টাকা ক্রেতা, কুরিয়ার আর আপনার মধ্যে লেনদেন হয়। ক্রেতার কোনো টাকা আমাদের কাছে আসে না, আমরা তা রাখিও না।",
        ) },
        { h: "৭. কনটেন্ট ও মালিকানা", body: ul([
          "আপনার পণ্য, ছবি, লেখা, পেজ আর ক্রেতার তথ্যের মালিক আপনি। সার্ভিস চালানোর জন্য যতটুকু দরকার (রাখা, দেখানো, ছবি ছোট করা, ব্যাকআপ রাখা), শুধু ততটুকু ব্যবহারের অনুমতি আমাদের দিচ্ছেন।",
          "যে কনটেন্ট দিচ্ছেন, তা ব্যবহারের অধিকার আপনার আছে, এটা নিশ্চিত করা আপনার দায়িত্ব।",
          "উদ্যোক্তা কমার্সের সফটওয়্যার, নাম, লোগো আর আমাদের বানানো ডেমো ও টেমপ্লেট আমাদের। ডেমো আর টেমপ্লেট নিজের দোকানে ব্যবহার করতে পারবেন, কিন্তু আলাদা করে বিক্রি বা বিতরণ করতে পারবেন না।",
        ]) },
        { h: "৮. ক্রেতার তথ্য", body: p(
          "দোকানে আসা ক্রেতার তথ্য (নাম, ফোন, ঠিকানা, অর্ডার) আপনার। আমরা তা শুধু আপনার হয়ে, আপনার দোকান চালানোর জন্য রাখি ও ব্যবহার করি। অন্য কোনো সেলারকে দিই না, বিক্রি করি না, নিজেদের বিজ্ঞাপনে ব্যবহার করি না।",
          "ক্রেতার তথ্য কেন নিচ্ছেন আর কী করবেন, তা ক্রেতাকে জানানো এবং আইন মেনে ব্যবহার করা আপনার দায়িত্ব। বিস্তারিত <a href=\"/privacy/\">গোপনীয়তা নীতিতে</a>।",
          "সাপোর্ট, নিরাপত্তা, বিলিং বা আইনি প্রয়োজনে আমাদের নির্দিষ্ট কর্মী দোকানের তথ্য দেখতে পারেন। দোকানের ডেটা এক্সপোর্টের মতো কাজ কারণসহ লগে লেখা থাকে।",
        ) },
        { h: "৯. সার্ভিস চালু থাকা", body: p(
          "সার্ভিস সবসময় চালু রাখার চেষ্টা করি, তবে রক্ষণাবেক্ষণ, অন্য সেবার সমস্যা বা অপ্রত্যাশিত কারণে কিছু সময় বন্ধ থাকতে পারে। বড় পরিবর্তনের আগে সম্ভব হলে জানাই।",
          "জরুরি তথ্যের (যেমন অর্ডারের তালিকা) নিজের কপি রাখুন। ড্যাশবোর্ড থেকে অর্ডার CSV এক্সপোর্ট করা যায়।",
          "আমরা ফিচার যোগ, বদল বা বাদ দিতে পারি। পেইড প্ল্যানের কোনো মূল টুল বাদ দিলে আগে জানাব।",
        ) },
        { h: "১০. সাসপেন্ড ও বন্ধ করা", body: ul([
          "এই শর্ত ভাঙলে, প্রতারণা বা ক্রেতার ক্ষতির আশঙ্কা থাকলে, অথবা আইন বা কর্তৃপক্ষের নির্দেশে আমরা দোকান বা অ্যাকাউন্ট সাসপেন্ড বা বন্ধ করতে পারি। সম্ভব হলে আগে জানাব; জরুরি হলে আগে না জানিয়েও করতে পারি।",
          "দোকান সাসপেন্ড হলে স্টোরফ্রন্ট বন্ধ থাকে, তবে টিম ড্যাশবোর্ডে তথ্য দেখতে পারে।",
          "আপনি যেকোনো সময় সেটিংস › স্টোর থেকে দোকান মুছে ফেলার অনুরোধ দিতে পারেন। ৩০ দিনের মধ্যে মালিক তা ফিরিয়ে আনতে পারেন; এরপর দোকানের সব তথ্য ও ফাইল স্থায়ীভাবে মুছে যায়।",
          "অ্যাকাউন্ট মুছতে প্রোফাইল পাতা ব্যবহার করুন। কোনো দোকানের একমাত্র মালিক থাকলে আগে মালিকানা দিন বা দোকানটি মুছুন।",
        ]) },
        { h: "১১. দায়ের সীমা", body: p(
          "সার্ভিস “যেমন আছে” সেভাবে দেওয়া হয়। আইন যতটুকু অনুমতি দেয়, ততটুকু পর্যন্ত আমরা পরোক্ষ ক্ষতির দায় নিই না: হারানো লাভ, হারানো অর্ডার, বিজ্ঞাপনের খরচ, কুরিয়ারে হারানো পণ্য বা অন্য সেবার ভুল।",
          "যেকোনো দাবিতে আমাদের মোট দায় সংশ্লিষ্ট দোকানের জন্য ঘটনার আগের ৩ মাসে আমাদের দেওয়া টাকার বেশি হবে না।",
          "আপনার পণ্য, কনটেন্ট বা এই শর্ত ভাঙার কারণে কেউ আমাদের বিরুদ্ধে দাবি করলে তার খরচ ও দায় আপনার।",
        ) },
        { h: "১২. শর্ত বদলানো", body: p(
          "এই শর্ত মাঝে মাঝে বদলাতে পারে। বড় পরিবর্তন হলে কার্যকর হওয়ার কমপক্ষে ১৪ দিন আগে ইমেইলে বা ড্যাশবোর্ডে জানাব। এরপরও ব্যবহার চালিয়ে গেলে নতুন শর্ত মেনে নিয়েছেন বলে ধরা হবে। এই পাতার ওপরে সর্বশেষ হালনাগাদের তারিখ থাকে।",
        ) },
        { h: "১৩. আইন ও বিরোধ", body: p(
          "এই শর্ত বাংলাদেশের আইন অনুযায়ী চলবে। কোনো বিরোধ হলে প্রথমে আলোচনা করে মেটানোর চেষ্টা করব। না মিটলে ঢাকার আদালতে নিষ্পত্তি হবে।",
          "বাংলা আর ইংরেজি সংস্করণে অমিল থাকলে বাংলা সংস্করণ প্রাধান্য পাবে।",
        ) },
        { h: "১৪. রেফারেল ও পার্টনারশিপ প্রোগ্রাম", body: p(
          "উদ্যোক্তা কমার্সের রেফারেল বা পার্টনারশিপ প্রোগ্রামে যোগ দিতে হলে আগে আমাদের হাতে অনুমোদন নিতে হবে। অনুমোদিত রেফারার বা পার্টনার নিজের অ্যাকাউন্ট থেকে যে দোকান বানান সেটি তাঁর সঙ্গে যুক্ত হয়; দোকান ক্লায়েন্টের, আর কমিশন পাওয়ার আগে দোকানটি ক্লায়েন্টকে হস্তান্তর করতে হবে (ক্লায়েন্ট মালিক, তিনি আর মালিক নন)।",
        ) + ul([
          "কমিশন শুধু দোকানের প্রথম পাবলিক-প্ল্যান পেমেন্টে, একবারই। রিনিউয়াল, কাস্টম প্ল্যান, টেক্সট প্যাক আর অ্যাকাউন্টের একটি ফ্রি দোকানে কিছু নেই। হার: রেফারেল ২০%, পার্টনারশিপ ৫০%; হিসাব হয় ক্লায়েন্ট আসলে যা দিয়েছে তার ওপর, পুরো টাকায় উপরের দিকে।",
          "রেফারেল হস্তান্তরের পরই পাওনা; পার্টনারশিপ পেমেন্টের ৩০ দিন পর, যদি দোকান প্ল্যানে থাকে, পার্টনার টিমে থাকে আর দোকান অন্তত একটি আসল অর্ডার পেয়ে থাকে। ফেরত দেওয়া পেমেন্ট বা অপব্যবহারের কারণে সাসপেন্ড দোকান থেকে কিছু পাওনা হয় না।",
          "পাওনা টাকা মাসে একবার বিকাশ, নগদ বা ব্যাংকে পাঠানো হয়। হার আগামী পেমেন্টের জন্য ৩০ দিনের নোটিশে বদলাতে পারে; আগে পাওনা হয়ে যাওয়া কমিশন পুরোনো শর্তেই মেটানো হয়।",
        ]) + p("পুরো নিয়ম পড়ুন: <a href=\"/partner-terms/\">পার্টনার প্রোগ্রামের শর্ত</a>।") },
      ],
    },
    en: {
      title: "Terms of service",
      lead: "By creating an account or running a store on Uddokta Commerce, you agree to these terms. We have kept them plain; if anything is unclear, ask us.",
      updated: "1 January 2027",
      sections: [
        { h: "1. Who these terms cover", body: p(
          "Uddokta Commerce (“we”) is software for online sellers: the dashboard (admin.uddokta.co), landing pages, online stores, orders, courier booking and related tools. These terms apply to everyone who creates an account, every store owner and every team member (“you”).",
          "The sale between you and the people who buy from your store (buyers) is your agreement, not ours. We provide the software only.",
        ) },
        { h: "2. Your account", body: ul([
          "You must be at least 18 to create an account.",
          "Give your real name, email and Bangladeshi mobile number. The number is confirmed with an SMS code.",
          "Keep your password to yourself. Every team member signs in with their own account, joining through an invite link.",
          "A store owner is responsible for what their team does in the store and decides each member's role (admin or staff).",
          "If you notice activity you do not recognise, tell us at once and change your password.",
        ]) },
        { h: "3. Your store is your business", body: p(
          "You are the seller. Keeping products, prices, photos and descriptions accurate; delivering on time; handling returns, refunds and buyer complaints; and holding any trade licence, VAT registration or other permission or tax your business needs are your responsibility.",
          "New stores get draft refund, privacy, shipping and terms pages. They are a starting point, not legal advice: read and adjust them for your business before you publish them.",
        ) },
        { h: "4. What is not allowed", body: p("You may not use Uddokta Commerce for:") + ul([
          "Products or services that are illegal in Bangladesh or need a licence you do not hold: drugs, weapons, explosives, stolen or counterfeit goods, unlicensed medicine, gambling, adult content and the like.",
          "Fraud: fake offers, false health or results claims, invented reviews, or taking money without sending the goods.",
          "Using someone else's trademark, photos or text without permission, or pretending to be another business.",
          "Pages that collect passwords, card or bank details under false pretences, harmful code, or custom HTML that harms buyers.",
          "Selling buyer data or sending spam SMS or messages without consent.",
          "Overloading the service, trying to reach other stores or accounts, or trying to break our security.",
        ]) },
        { h: "5. Plans and payment", body: ul([
          "Each store has its own plan. The Free plan costs nothing. Paid plan prices are in taka on the <a href=\"/en/pricing/\">Pricing</a> page.",
          "Each account may open one free store. Every other store it opens chooses a paid plan; until that store is paid (or after its paid period ends without renewal) it takes only test orders from its own team's verified mobile numbers. Every plan has a monthly order limit. Orders keep coming in past it for the rest of that month, but from the next month you need to move to a bigger plan. POS counter sales have their own monthly limit, five times the plan's order limit, with the same rule.",
          "Plans are paid in advance by bKash, Nagad or bank transfer, with the store address as reference. We check the payment and turn the plan on by hand. Paying while a plan is running adds the new period after its current end date.",
          "If a paid period on your free store ends without renewal, it moves to the Free plan. Its products, orders and pages stay, but tools the Free plan leaves out lock and you cannot add more than its limits allow.",
          "We give at least 30 days' notice of price changes. A period you have already paid for keeps its price.",
          "Charges taken by bKash, Nagad or your bank are paid by the sender. Refunds follow our <a href=\"/en/refund/\">Refund policy</a>.",
        ]) },
        { h: "6. Other companies' services", body: p(
          "Couriers (such as Steadfast), Meta and TikTok pixels, your own domain, bKash, Nagad and similar services are connected with your own accounts and have their own terms and charges. We are not responsible for their outages, mistakes or rule changes.",
          "Cash-on-delivery money moves between the buyer, the courier and you. Buyers' money never comes to us and we never hold it.",
        ) },
        { h: "7. Content and ownership", body: ul([
          "You own your products, photos, text, pages and buyer data. You allow us to use them only as far as running the service needs (storing, showing, resizing images, keeping backups).",
          "You must have the right to use everything you upload.",
          "The Uddokta Commerce software, name, logo and the demos and templates we make are ours. You may use demos and templates in your store, but not resell or redistribute them.",
        ]) },
        { h: "8. Buyer data", body: p(
          "Buyer details that reach your store (names, phones, addresses, orders) are yours. We keep and use them only on your behalf, to run your store. We never give them to other sellers, sell them or use them for our own advertising.",
          "Telling buyers why you collect their details and using them lawfully is your responsibility. See our <a href=\"/en/privacy/\">Privacy policy</a>.",
          "Named Uddokta staff may look at a store's data for support, security, billing or legal reasons. Actions such as exporting a store's data are logged with a reason.",
        ) },
        { h: "9. Availability", body: p(
          "We work to keep the service running, but maintenance, problems at other providers or the unexpected can make it unavailable for a while. We announce big changes ahead when we can.",
          "Keep your own copy of important records. Orders can be exported as CSV from the dashboard.",
          "We may add, change or remove features. We will tell you before removing a main tool of a paid plan.",
        ) },
        { h: "10. Suspension and closing", body: ul([
          "We may suspend or close a store or account that breaks these terms, puts buyers at risk of fraud or harm, or when the law or an authority requires it. We will warn you first when we can, and may act without warning when it is urgent.",
          "While a store is suspended its storefront is closed, but the team can still read its data in the dashboard.",
          "You can ask to delete a store at any time from Settings › Store. The owner can restore it within 30 days; after that every record and file of the store is deleted for good.",
          "To delete your account, use your Profile page. If you are a store's only owner, hand over ownership or delete the store first.",
        ]) },
        { h: "11. Limits of our liability", body: p(
          "The service is provided “as is”. As far as the law allows, we are not liable for indirect losses: lost profit, lost orders, advertising spend, goods lost by couriers or mistakes by other services.",
          "Our total liability for any claim is limited to what you paid us for the affected store in the 3 months before the event.",
          "If someone makes a claim against us because of your products, your content or your breach of these terms, you cover the cost and liability.",
        ) },
        { h: "12. Changes to these terms", body: p(
          "We may update these terms. For significant changes we will tell you by email or in the dashboard at least 14 days before they take effect. Continuing to use the service after that means you accept them. The date of the last update is at the top of this page.",
        ) },
        { h: "13. Law and disputes", body: p(
          "These terms are governed by the laws of Bangladesh. If we disagree, we will first try to settle it by talking. If that fails, the courts of Dhaka will decide.",
          "If the Bangla and English versions differ, the Bangla version applies.",
        ) },
        { h: "14. Referral and partnership programme", body: p(
          "Joining the Uddokta Commerce referral or partnership programme needs our approval first. A store an approved referrer or partner makes from their own account is linked to them; the store belongs to the client, and it must be handed over before any commission is due (the client is owner and the referrer or partner is no longer an owner).",
        ) + ul([
          "A commission is paid only on the store's first public-plan payment, once. Renewals, custom plans, text packs and the account's one free store earn nothing. Rates: referral 20%, partnership 50%, worked out on what the client actually paid and rounded up to whole taka.",
          "A referral is due after the hand-over; a partnership 30 days after the payment, if the store is still on its plan, the partner is still on its team and the store has taken at least one real order. A refunded payment or a store suspended for abuse earns nothing.",
          "Due amounts are paid once a month by bKash, Nagad or bank. We may change the rates for future payments with 30 days' notice; commissions already due are paid under the old terms.",
        ]) + p("Read the full rules in the <a href=\"/en/partner-terms/\">Partner programme terms</a>.") },
      ],
    },
  },

  privacy: {
    bn: {
      title: "গোপনীয়তা নীতি",
      lead: "আমরা কোন তথ্য রাখি, কেন রাখি, কার সঙ্গে শেয়ার হয় আর কতদিন থাকে, এই পাতায় তা লেখা আছে।",
      updated: "১ জানুয়ারি ২০২৭",
      sections: [
        { h: "১. এই নীতি কার জন্য", body: ul([
          "<strong>সেলার ও টিম:</strong> যাঁরা উদ্যোক্তা কমার্সে অ্যাকাউন্ট খোলেন। তাঁদের তথ্যের দায়িত্ব আমাদের।",
          "<strong>ক্রেতা:</strong> যাঁরা উদ্যোক্তা কমার্সে বানানো কোনো দোকান থেকে কেনেন। তাঁদের তথ্য সেই দোকানের; আমরা শুধু দোকানের হয়ে তা রাখি। ক্রেতার তথ্য নিয়ে প্রশ্ন থাকলে আগে সেই দোকানের সঙ্গে যোগাযোগ করুন।",
          "<strong>ভিজিটর:</strong> যাঁরা uddokta.co ওয়েবসাইট দেখেন।",
        ]) },
        { h: "২. সেলারের যে তথ্য রাখি", body: ul([
          "অ্যাকাউন্ট: নাম, ইমেইল, মোবাইল নম্বর, ভাষা, দিলে প্রোফাইল ছবি আর পাসওয়ার্ড (পাসওয়ার্ড শুধু হ্যাশ আকারে, আসল পাসওয়ার্ড আমরা দেখতে পাই না)।",
          "দোকান: নাম, লোগো, ঠিকানা, যোগাযোগ, চাইলে ট্রেড লাইসেন্স ও BIN নম্বর, টিমের সদস্য ও তাঁদের ভূমিকা।",
          "আপনার কাজ: পণ্য, কেনা দাম, ছবি, পেজ, মেনু, ডিসকাউন্ট, অর্ডার আর সেটিংস।",
          "বিলিং: প্ল্যান, পেমেন্টের পরিমাণ, মাধ্যম ও রেফারেন্স। কার্ড বা ব্যাংকের পাসওয়ার্ড আমরা কখনো নিই না।",
          "সংযোগ: কুরিয়ারের API কী (এনক্রিপ্ট করে রাখা হয়, কখনো দেখানো হয় না), পিক্সেল আইডি, নিজের ডোমেইন।",
          "সাইন-ইন: চালু সেশনের তারিখ, ভুল পাসওয়ার্ডের চেষ্টা আর তা কোন ইন্টারনেট ঠিকানা (IP) থেকে এসেছে (১ দিন পর মুছে যায়), আর যাচাই কোড (কোড শুধু হ্যাশ আকারে, ১০ মিনিটে মেয়াদ শেষ)।",
          "পার্টনার প্রোগ্রাম: অনুমোদিত রেফারার বা পার্টনারের পেআউটের তথ্য (মাধ্যম ও নম্বর বা ব্যাংকের তথ্য) আর কমিশনের রেকর্ড হিসাব ও পেআউটের জন্য রাখি; পুরোনো পেআউটের তথ্য কার্যক্রমের লগে ঢাকা (masked) আকারে থাকে।",
        ]) },
        { h: "৩. ক্রেতার যে তথ্য দোকানের হয়ে রাখি", body: ul([
          "অর্ডার: নাম, ফোন, ঠিকানা, পণ্য, দাম, ডেলিভারির ধরন আর নোট; অর্ডার বাতিল হলে বা ফেরত এলে দোকান চাইলে যে কারণ বেছে দেয়, সেটিও।",
          "বিজ্ঞাপনের লিংক: দোকানের বিজ্ঞাপন থেকে এসে ৭ দিনের মধ্যে অর্ডার করলে লিংকে থাকা মাধ্যম, ক্যাম্পেইন আর বিজ্ঞাপনের নাম অর্ডারের সঙ্গে থাকে, যাতে দোকান জানতে পারে কোন বিজ্ঞাপন থেকে অর্ডার এসেছে। অর্ডার না করলে এটি শুধু ক্রেতার ব্রাউজারের কুকিতে থাকে, আমাদের ডেটাবেসে নয়।",
          "ভিজিটের সংখ্যা: দোকান, ল্যান্ডিং পেজ আর পণ্যের পাতা দিনে কতবার দেখা হয়েছে আর কতজন অর্ডার শুরু করেছেন, শুধু সেই মোট সংখ্যা। কে দেখেছেন তা রাখি না: নাম, ফোন, ইন্টারনেট ঠিকানা বা শনাক্তকারী নম্বর থাকে না।",
          "অসম্পূর্ণ অর্ডার: ফোন নম্বর সঠিক হলে অর্ডার ফর্মে যা লেখা হয়েছে তা সেভ হয়, যাতে দোকান পরে যোগাযোগ করতে পারে। ৯০ দিন পর মুছে যায়।",
          "ক্রেতার অ্যাকাউন্ট (দোকান চালু রাখলে): মোবাইল নম্বর, নাম আর ঠিকানা। লগ ইন হয় নম্বরে পাঠানো এসএমএস কোড দিয়ে; কোড শুধু হ্যাশ আকারে থাকে, ১০ মিনিটে মেয়াদ শেষ, আর দোকানের মাসিক এসএমএস হিসাবের জন্য ৪০ দিন পর মুছে যায়।",
          "পেমেন্ট: অর্ডারের পেমেন্টের পরিমাণ, মাধ্যম আর ক্রেতার দেওয়া ট্রানজেকশন আইডি।",
          "রিভিউ: ক্রেতার নাম, স্টার, লেখা আর ছবি। এগুলো দোকানের পাতায় সবাই দেখতে পান।",
          "দোকান যে নম্বর ব্লক করে, সেই তালিকা।",
        ]) },
        { h: "৪. কেন ব্যবহার করি", body: ul([
          "সার্ভিস চালাতে: দোকান, পেজ, অর্ডার আর কুরিয়ার বুকিং কাজ করানো।",
          "অ্যাকাউন্ট নিরাপদ রাখতে: সাইন-ইন, এসএমএস কোড, পাসওয়ার্ড রিসেট আর প্রতারণা ঠেকানো।",
          "জরুরি খবর জানাতে: অ্যাকাউন্ট, বিলিং আর বড় পরিবর্তনের খবর ইমেইল বা এসএমএসে।",
          "সাপোর্ট দিতে, বিলিং মেলাতে আর আইন মানতে।",
          "সার্ভিস উন্নত করতে: কোন টুল কতটা ব্যবহার হয়, তা মোট হিসাবে দেখা।",
        ]) + p("আমরা কারও তথ্য বিক্রি করি না, বিজ্ঞাপনের জন্য দিই না, আর ক্রেতাকে নিজেরা কোনো মার্কেটিং মেসেজ পাঠাই না।") },
        { h: "৫. যাদের সঙ্গে তথ্য যায়", body: p("সার্ভিস চালাতে আমরা নিচের প্রতিষ্ঠানগুলোর সেবা নিই। তারা শুধু সেই কাজের জন্য প্রয়োজনীয় তথ্য পায়:") + ul([
          "Railway: সার্ভার ও ডেটাবেস (সিঙ্গাপুর)।",
          "Cloudflare: ছবি ও ফাইল রাখা (R2), ডোমেইন আর নেটওয়ার্ক।",
          "Fly.io: সেলারের নিজের ডোমেইনের সংযোগ (সিঙ্গাপুর)।",
          "Amazon Web Services (SES): অ্যাকাউন্ট ইমেইল পাঠানো (সিঙ্গাপুর)।",
          "Alpha SMS (sms.net.bd): যাচাই কোডের এসএমএস, সেলারের আর দোকানে লগ ইন করা ক্রেতার নম্বরে (বাংলাদেশ)।",
          "BD Courier (bdcourier.com): ভুয়া অর্ডার সুরক্ষায় অর্ডারের ক্রেতার ফোন নম্বর, কুরিয়ারে তার আগের পার্সেলের হিসাব দেখতে; শুধু নম্বর যায়, নাম বা ঠিকানা নয় (বাংলাদেশ)।",
          "Google, Apple, Mozilla আর Microsoft-এর পুশ সার্ভিস: সেলারের ফোন ও ব্রাউজারে নোটিফিকেশন, শুধু যে ডিভাইসে তিনি চালু করেন; আর আমাদের টিমের ডিভাইসে নতুন সাইন-আপ, স্টোর, পেমেন্ট, পার্টনার আবেদন ও সাপোর্ট মেসেজের খবর। সেলারের বার্তায় ক্রেতার নাম, পণ্য আর অর্ডারের মোট থাকতে পারে; এটি এনক্রিপ্ট করা থাকে, তাই এই সার্ভিসগুলো পড়তে পারে না।",
          "Google Fonts: ওয়েবসাইট ও দোকানের ফন্ট।",
          "Google Analytics: uddokta.co ওয়েবসাইটে ভিজিট আর বাটনে ক্লিকের হিসাব।",
          "Microsoft Clarity: uddokta.co ওয়েবসাইটে ভিজিটর কোথায় ক্লিক করেন, কতটা স্ক্রল করেন আর কোথায় থামেন, তার রেকর্ডিং ও হিটম্যাপ, যাতে ওয়েবসাইট সহজ করতে পারি। সাইন-আপ পাতা, ড্যাশবোর্ড বা কোনো দোকানে এটি চলে না।",
          "YouTube: uddokta.co-র টিউটোরিয়াল পাতার ভিডিও। আপনি ভিডিও চালালে তবেই YouTube-এর প্লেয়ার (youtube-nocookie.com) লোড হয়, তার আগে কিছু যায় না।",
          "Meta (Facebook) পিক্সেল: আমাদের নিজের বিজ্ঞাপন মাপতে, uddokta.co ওয়েবসাইটে আর ড্যাশবোর্ডের সাইন-আপ পাতায়। অ্যাকাউন্ট খোলা, মোবাইল নম্বর নিশ্চিত করা, প্রথম দোকান খোলা বা পার্টনার হওয়ার আবেদন হলে শুধু সেই খবরটুকু যায়; আপনার নাম, ইমেইল, ফোন বা দোকানের কোনো তথ্য যায় না।",
        ]) + p(
          "দোকান নিজে যা চালু করে: কুরিয়ারে অর্ডার বুক করলে ক্রেতার নাম, ফোন, ঠিকানা আর ক্যাশ অন ডেলিভারির টাকার পরিমাণ সেই কুরিয়ারে যায়। দোকান Meta বা TikTok পিক্সেল যোগ করলে দোকানের পাতায় ক্রেতার ব্রাউজিং তথ্য সেই প্রতিষ্ঠানে যায়, দোকানের নিজের অ্যাকাউন্টে। দোকানের মালিক বা অ্যাডমিন কোনো AI অ্যাপ (যেমন Claude বা ChatGPT) দোকানে যুক্ত করলে, সেই অ্যাপ তাঁর কথামতো যে তথ্য চায় (অর্ডার, ক্রেতার নাম, ফোন ও ঠিকানা, পণ্য, স্টক, বিক্রির হিসাব) তা সেই অ্যাপের প্রতিষ্ঠানে যায় এবং তাদের নিজস্ব নীতিতে রাখা হয়। আমরা রাখি সংযোগের রেকর্ড (কোন অ্যাপ, কে যুক্ত করেছেন, শেষ কবে ব্যবহার হয়েছে; টোকেন শুধু হ্যাশ আকারে) আর অ্যাপটি দোকানে কী বদলেছে তার হিসাব (কোন অর্ডার বা পণ্য, কখন; ক্রেতার তথ্য ছাড়া), ৯০ দিন। Settings › API keys থেকে যেকোনো সময় সংযোগ বন্ধ করা যায়।",
          "বাংলাদেশের আইন অনুযায়ী বৈধ আদেশ পেলে কর্তৃপক্ষকে প্রয়োজনীয় তথ্য দিতে পারি।",
        ) },
        { h: "৬. তথ্য কোথায় থাকে", body: p(
          "আমাদের সার্ভার আর ডেটাবেস সিঙ্গাপুরে, তাই তথ্য বাংলাদেশের বাইরে রাখা ও প্রক্রিয়া করা হয়। প্রতিটি প্রতিষ্ঠান নিজস্ব নিরাপত্তা ব্যবস্থায় তা রাখে।",
        ) },
        { h: "৭. কুকি ও ব্রাউজারে রাখা তথ্য", body: ul([
          "ড্যাশবোর্ড: সাইন-ইন রাখার একটি কুকি।",
          "দোকান: কার্ট, ক্রেতার সাইন-ইন আর পাসওয়ার্ড দেওয়া দোকানে ঢোকার কুকি।",
          "দোকানের বিজ্ঞাপনের লিংক থেকে এলে: লিংকের মাধ্যম, ক্যাম্পেইন আর বিজ্ঞাপনের নাম মনে রাখার একটি কুকি, ৭ দিন থাকে। এতে ক্রেতার নাম, ফোন বা কোনো শনাক্তকারী নম্বর থাকে না।",
          "দোকানের পাতা: আজ কোন কোন পাতা গোনা হয়েছে তা ব্রাউজারের লোকাল স্টোরেজে থাকে, যাতে একজনকে দিনে একবারই গোনা যায়। পরের দিন এলে তা নতুন করে শুরু হয়। তালিকাটি আমাদের কাছে আসে না।",
          "ব্রাউজারের লোকাল স্টোরেজে ছোটখাটো পছন্দ: ভাষা, নোটিফিকেশনের শব্দ, সাম্প্রতিক রং, কপি করা সেকশন।",
          "দোকানে বিক্রির (POS) পেজ: পণ্যের তালিকা, চলতি ও থামিয়ে রাখা বিক্রি, আর ইন্টারনেট ছাড়া করা বিক্রি আমাদের সার্ভারে না পাঠানো পর্যন্ত, ক্রেতার নাম আর নম্বর দিলে সেগুলোসহ, ওই ডিভাইসের ব্রাউজারে থাকে।",
        ]) + p("uddokta.co ওয়েবসাইট আমাদের নিজের বিজ্ঞাপন আর ভিজিট মাপতে Google Analytics, Microsoft Clarity আর Meta পিক্সেলের কুকি ব্যবহার করে। ড্যাশবোর্ডে শুধু Meta পিক্সেল চলে, আর তা কেবল সাইন-আপ পাতায় এবং শুরুর ধাপগুলো (মোবাইল নম্বর নিশ্চিত করা, প্রথম দোকান খোলা, পার্টনার হওয়ার আবেদন) শেষ হলে। ড্যাশবোর্ডের আর কোনো কাজের খবর যায় না। দোকানের পাতায় পিক্সেল থাকলে তা দোকানের নিজের সিদ্ধান্ত।") },
        { h: "৮. নিরাপত্তা", body: ul([
          "সব সংযোগ HTTPS-এ। পাসওয়ার্ড, সেশন আর লিংক শুধু হ্যাশ আকারে রাখা হয়।",
          "প্রতিটি দোকানের তথ্য ডেটাবেস স্তরেই আলাদা, এক দোকান অন্য দোকানের তথ্য দেখতে পারে না। স্টাফ ভূমিকায় কেনা দাম লুকানো থাকে।",
          "কুরিয়ারের লগইন তথ্য এনক্রিপ্ট করা।",
          "আমাদের কর্মীরা দোকানের তথ্য দেখেন শুধু প্রয়োজনে, আর গুরুত্বপূর্ণ কাজ কারণসহ লগে থাকে।",
        ]) + p("কোনো ব্যবস্থাই শতভাগ নিরাপদ নয়। তথ্য ফাঁসের মতো ঘটনা ঘটলে ক্ষতিগ্রস্ত সেলারদের দ্রুত জানাব।") },
        { h: "৯. কতদিন রাখি", body: ul([
          "অ্যাকাউন্টের তথ্য: অ্যাকাউন্ট থাকা পর্যন্ত।",
          "দোকানের সব তথ্য ও ফাইল: দোকান থাকা পর্যন্ত। মুছে ফেলার অনুরোধের ৩০ দিন পর স্থায়ীভাবে মুছে যায়।",
          "অসম্পূর্ণ অর্ডার: ৯০ দিন। ক্রেতার সেশন: ৩০ দিন। যাচাই কোড ১০ মিনিট কাজ করে; সেলারের কোড ব্যবহারের পর বা ১ দিন পর, আর ক্রেতার কোড ৪০ দিন পর মুছে যায়।",
          "ভিজিটের মোট সংখ্যা: ৪০০ দিন। এতে কারও পরিচয় নেই, তাই দোকান মুছে ফেললেও এই সময় পর্যন্ত থাকে।",
          "পাঠানো ইমেইলের লেখা পাঠানোর পরই মুছে যায়। যে ঠিকানায় ইমেইল ফেরত আসে বা অভিযোগ হয়, সেটি আর ইমেইল না পাঠানোর তালিকায় থাকে।",
          "পেমেন্টের রেকর্ড: হিসাব আর আইনের প্রয়োজন যতদিন।",
          "ব্যাকআপে থাকা কপি নিয়মিত নতুন ব্যাকআপে বদলে যায়।",
        ]) },
        { h: "১০. আপনার অধিকার", body: ul([
          "প্রোফাইল থেকে নিজের নাম, ইমেইল, পাসওয়ার্ড আর ভাষা বদলাতে পারেন, আর অন্য ডিভাইস থেকে সাইন আউট করতে পারেন।",
          "অর্ডার CSV এক্সপোর্ট করতে পারেন। আপনার দোকানের সব তথ্যের কপি চাইলে আমাদের লিখুন।",
          "দোকান বা অ্যাকাউন্ট নিজেই মুছতে পারেন (ব্যবহারের শর্তাবলীর ১০ নম্বর অংশ দেখুন)।",
          "ক্রেতা নিজের তথ্য দেখতে, ঠিক করতে বা মুছতে চাইলে দোকানের সঙ্গে যোগাযোগ করুন। দোকান সাড়া না দিলে আমাদের জানান, আমরা সাহায্য করব।",
        ]) },
        { h: "১১. শিশুদের তথ্য", body: p("উদ্যোক্তা কমার্সে অ্যাকাউন্ট খোলা ১৮ বছরের কম বয়সীদের জন্য নয়, আর আমরা জেনেশুনে তাদের তথ্য নিই না।") },
        { h: "১২. এই নীতি বদলানো", body: p("এই নীতি বদলালে এই পাতার তারিখ বদলাবে। বড় পরিবর্তন হলে ইমেইলে বা ড্যাশবোর্ডে জানাব।") },
      ],
    },
    en: {
      title: "Privacy policy",
      lead: "What we keep, why we keep it, who it goes to and how long it stays.",
      updated: "1 January 2027",
      sections: [
        { h: "1. Who this covers", body: ul([
          "<strong>Sellers and their teams:</strong> people with an Uddokta Commerce account. We are responsible for their data.",
          "<strong>Buyers:</strong> people who buy from a store built on Uddokta Commerce. Their details belong to that store; we only keep them on the store's behalf. For questions about buyer data, contact the store first.",
          "<strong>Visitors:</strong> people browsing uddokta.co.",
        ]) },
        { h: "2. What we keep about sellers", body: ul([
          "Account: name, email, mobile number, language, a profile picture if you add one, and password (only as a hash; we cannot see the password itself).",
          "Store: name, logo, address, contact details, optional trade licence and BIN, team members and their roles.",
          "Your work: products, buying prices, images, pages, menus, discounts, orders and settings.",
          "Billing: plan, payment amounts, method and reference. We never ask for card or bank passwords.",
          "Connections: courier API keys (encrypted, never shown again), pixel IDs, your own domain.",
          "Sign-in: dates of active sessions, failed password attempts and the internet (IP) address they came from (removed after a day), and verification codes (codes only as a hash, expiring in 10 minutes).",
          "Partner programme: payout details (method and number or bank details) and commission records for approved referrers and partners, kept for payment and accounting; old payout details stay in the activity log, masked.",
        ]) },
        { h: "3. What we keep about buyers, for the store", body: ul([
          "Orders: name, phone, address, products, prices, delivery option and notes, and, if the store chooses to record it, why an order was cancelled or returned.",
          "Ad links: when a buyer comes from a store's ad and orders within 7 days, the source, campaign and ad names in that link are kept with the order, so the store knows which ad brought it. If they do not order, these stay only in a cookie in the buyer's browser, not in our database.",
          "Visit counts: how many times a day a store, landing page or product page was opened and how many began an order, as totals only. We do not keep who visited: no name, phone, internet address or identifying number.",
          "Incomplete orders: once a valid phone number is typed, what the buyer entered on the order form is saved so the store can follow up. It is deleted after 90 days.",
          "Buyer accounts (where the store offers them): mobile number, name and address. Buyers sign in with a code texted to their number; codes are kept only as a hash, expire in 10 minutes and are deleted after 40 days (they count the store's monthly texts).",
          "Payments: the amount and method of an order's payments, and the transaction ID the buyer sends.",
          "Reviews: the buyer's name, stars, words and photos. These are public on the store's pages.",
          "Numbers the store has blocked.",
        ]) },
        { h: "4. Why we use it", body: ul([
          "To run the service: stores, pages, orders and courier booking.",
          "To keep accounts safe: sign-in, SMS codes, password resets and fraud prevention.",
          "To tell you what matters: account, billing and important changes, by email or SMS.",
          "To give support, reconcile payments and meet legal duties.",
          "To improve the service, looking at how tools are used in total.",
        ]) + p("We do not sell anyone's data, share it for advertising, or send our own marketing to buyers.") },
        { h: "5. Who it goes to", body: p("We use these providers to run the service. Each gets only what its job needs:") + ul([
          "Railway: servers and database (Singapore).",
          "Cloudflare: image and file storage (R2), domains and network.",
          "Fly.io: connecting sellers' own domains (Singapore).",
          "Amazon Web Services (SES): account email (Singapore).",
          "Alpha SMS (sms.net.bd): verification code SMS, to sellers and to buyers signing in to a store (Bangladesh).",
          "BD Courier (bdcourier.com): for fake-order protection, an order's buyer phone number, to see that number's past parcels with couriers; only the number is sent, never a name or address (Bangladesh).",
          "Google, Apple, Mozilla and Microsoft push services: phone and browser notifications to sellers, only on devices where they turn them on, and to our own team about new sign-ups, stores, payments, partner requests and support messages. The message, which for sellers can include a buyer's name, product and order total, is encrypted so these services cannot read it.",
          "Google Fonts: fonts on our website and stores.",
          "Google Analytics: visits and button clicks on the uddokta.co website.",
          "Microsoft Clarity: recordings and heatmaps of how visitors use the uddokta.co website (where they click, how far they scroll, where they stop), so we can make it easier to use. It does not run on the sign-up page, in the dashboard or on any store.",
          "YouTube: the videos on the uddokta.co tutorial pages. YouTube's player (youtube-nocookie.com) loads only when you press play; nothing is sent before that.",
          "Meta (Facebook) Pixel: measuring our own ads, on the uddokta.co website and the dashboard's sign-up page. When an account is created, its mobile number is confirmed, its first store is opened or a partner application is sent, only that event is sent; never your name, email, phone or anything about your store.",
        ]) + p(
          "What a store turns on itself: booking an order with a courier sends the buyer's name, phone, address and cash-on-delivery amount to that courier. A Meta or TikTok pixel added by a store sends buyers' browsing on that store's pages to that company, under the store's own account. When a store's owner or admin connects an AI app (such as Claude or ChatGPT), whatever that app asks for on their instruction (orders, buyers' names, phones and addresses, products, stock, sales figures) goes to the company behind the app and is kept under its own policy. We keep a record of the connection (which app, who connected it, when it was last used; its tokens only as a hash) and a log of what the app changed in the store (which order or product, and when; no buyer details) for 90 days. It can be disconnected any time in Settings › API keys.",
          "We may disclose what is required when we receive a valid legal order under Bangladeshi law.",
        ) },
        { h: "6. Where it is stored", body: p(
          "Our servers and database are in Singapore, so data is stored and processed outside Bangladesh. Each provider protects it with its own security measures.",
        ) },
        { h: "7. Cookies and browser storage", body: ul([
          "Dashboard: one cookie that keeps you signed in.",
          "Stores: cookies for the cart, buyer sign-in and entry to password-protected stores.",
          "Arriving from a store's ad link: one cookie that remembers the source, campaign and ad names in the link for 7 days. It holds no name, phone or identifying number.",
          "Store pages: which pages were counted today, in the browser's local storage, so one person counts once a day. It starts afresh on the next day they visit, and the list is never sent to us.",
          "Small preferences in your browser's local storage: language, notification sound, recent colours, copied sections.",
          "Point of sale: the product list, open and held sales, and sales made without internet until they are sent to our servers, with the buyer's name and number if entered, stay in that device's browser.",
        ]) + p("The uddokta.co website uses Google Analytics, Microsoft Clarity and Meta Pixel cookies to measure our own ads and visits. The dashboard uses only the Meta Pixel, on the sign-up page and when a getting-started step is finished (mobile number confirmed, first store opened, partner application sent). Nothing else you do in the dashboard is sent. A pixel on a store's pages is that store's choice.") },
        { h: "8. Security", body: ul([
          "Every connection uses HTTPS. Passwords, sessions and links are stored only as hashes.",
          "Each store's data is separated in the database itself, so one store cannot reach another's. Buying prices are hidden from staff roles.",
          "Courier sign-in details are encrypted.",
          "Our staff look at store data only when needed, and important actions are logged with a reason.",
        ]) + p("No system is perfectly secure. If a breach affects your data, we will tell affected sellers promptly.") },
        { h: "9. How long we keep it", body: ul([
          "Account details: as long as the account exists.",
          "Everything in a store, files included: as long as the store exists; deleted for good 30 days after a deletion request.",
          "Incomplete orders: 90 days. Buyer sessions: 30 days. Verification codes work for 10 minutes; sellers' codes are deleted once used or after 1 day, buyers' codes after 40 days.",
          "Visit totals: 400 days. They identify nobody, so they stay for that time even after a store is deleted.",
          "Email text is cleared once sent. Addresses that bounce or complain stay on a do-not-email list.",
          "Payment records: as long as accounting and the law require.",
          "Copies in backups are replaced as new backups are made.",
        ]) },
        { h: "10. Your choices", body: ul([
          "Change your name, email, password and language, and sign out other devices, from your Profile.",
          "Export orders as CSV. Write to us for a copy of all your store's data.",
          "Delete a store or your account yourself (see section 10 of the Terms of service).",
          "Buyers who want to see, correct or delete their details should contact the store. If the store does not respond, tell us and we will help.",
        ]) },
        { h: "11. Children", body: p("Uddokta Commerce accounts are not for anyone under 18, and we do not knowingly collect their data.") },
        { h: "12. Changes to this policy", body: p("When this policy changes, the date on this page changes. We will tell you about significant changes by email or in the dashboard.") },
      ],
    },
  },

  refund: {
    bn: {
      title: "রিফান্ড নীতি",
      updated: "৩০ ডিসেম্বর ২০২৬",
      lead: "উদ্যোক্তা কমার্সের প্ল্যানের জন্য দেওয়া টাকা কখন ফেরত পাবেন আর কীভাবে চাইবেন। কোনো দোকান থেকে কেনা পণ্যের রিফান্ডের জন্য সেই দোকানের সঙ্গে যোগাযোগ করুন।",
      sections: [
        { h: "১. ফ্রি প্ল্যান ও পেমেন্টের আগে দেখে নেওয়া", body: p(
          "ফ্রি প্ল্যানে কোনো টাকা লাগে না, তাই রিফান্ডেরও প্রশ্ন নেই। ফ্রি প্ল্যানে সব টুল থাকে না।",
          "পেইড প্ল্যান বেছে নতুন দোকান খুললে পেমেন্টের আগেই পুরো দোকান সাজাতে আর সেই প্ল্যানের টুলগুলো চালিয়ে দেখতে পারবেন। পেমেন্ট না হওয়া পর্যন্ত শুধু দোকানের টিমের যাচাই করা মোবাইল নম্বর দিয়ে পরীক্ষার অর্ডার করা যায়; আসল ক্রেতারা অর্ডার করতে পারেন না। তাই আগে দেখে নিন, তারপর পেমেন্ট করুন।",
        ) },
        { h: "২. যখন পুরো টাকা ফেরত পাবেন", body: ul([
          "ভুল করে দুইবার, বেশি টাকা, বা ভুল দোকানের রেফারেন্সে পাঠালে (বাড়তি অংশ ফেরত, অথবা চাইলে সঠিক দোকানে যোগ করে দিই)।",
          "আমাদের কারণে প্ল্যান চালু করা না গেলে।",
        ]) },
        { h: "৩. যখন ফেরত হয় না", body: ul([
          "পেমেন্ট করার পর মত বদলালে, প্ল্যান তখনো চালু না হলেও।",
          "প্ল্যান চালু হওয়ার পর পরিশোধ করা মেয়াদের টাকা, আংশিক ব্যবহার হলেও। চালু হওয়ার মুহূর্ত থেকেই প্ল্যানের সব টুল পাওয়া যায়।",
          "মেয়াদের মাঝখানে ছোট প্ল্যানে যেতে চাইলে। নতুন প্ল্যান পরের পেমেন্ট থেকে চালু হয়।",
          "দোকান বা অ্যাকাউন্ট নিজে মুছে ফেললে।",
          "ব্যবহারের শর্তাবলী ভাঙার কারণে দোকান সাসপেন্ড বা বন্ধ হলে।",
          "কুরিয়ার, এসএমএস, ডোমেইন বা বিজ্ঞাপনের মতো অন্য প্রতিষ্ঠানে দেওয়া টাকা। সেগুলো আমাদের কাছে আসে না।",
        ]) },
        { h: "৪. আমরা সার্ভিস বন্ধ করলে", body: p("শর্ত না ভাঙা সত্ত্বেও আমরা যদি আপনার দোকান বন্ধ করি বা সার্ভিসটাই বন্ধ করে দিই, তবে মেয়াদের বাকি পুরো মাসগুলোর টাকা ফেরত দেব।") },
        { h: "৫. কীভাবে চাইবেন", body: p(
          "হোয়াটসঅ্যাপে বা ইমেইলে লিখুন: দোকানের ঠিকানা, কোন মাধ্যমে পাঠিয়েছেন, ট্রানজেকশন আইডি আর যে নম্বর বা অ্যাকাউন্ট থেকে পাঠিয়েছেন। পেমেন্টের ৩০ দিনের মধ্যে জানাবেন।",
          "৩ কার্যদিবসের মধ্যে উত্তর দেব। অনুমোদিত রিফান্ড ১০ কার্যদিবসের মধ্যে যে বিকাশ, নগদ বা ব্যাংক অ্যাকাউন্ট থেকে টাকা এসেছিল সেখানেই পাঠানো হবে। ভুল আমাদের হলে পাঠানোর চার্জও আমরা দেব।",
        ) },
      ],
    },
    en: {
      title: "Refund policy",
      updated: "30 December 2026",
      lead: "When money paid for an Uddokta Commerce plan is returned and how to ask. For refunds on goods bought from a store, contact that store.",
      sections: [
        { h: "1. Free plan and trying before you pay", body: p(
          "The Free plan costs nothing, so there is nothing to refund. It does not include every tool.",
          "When you open a new store on a paid plan, you can set up the whole store and try that plan's tools before you pay. Until it is paid, only your team's verified mobile numbers can place test orders; real buyers cannot order. So try it first, then pay.",
        ) },
        { h: "2. Full refunds", body: ul([
          "You paid twice, paid too much, or used the wrong store as reference (we return the extra, or add it to the right store if you prefer).",
          "We cannot turn the plan on because of a problem on our side.",
        ]) },
        { h: "3. No refunds", body: ul([
          "Changing your mind after paying, even if the plan is not on yet.",
          "A period already paid for once the plan is on, even if partly used. Every tool of the plan is available from the moment it starts.",
          "Moving to a smaller plan mid-period. The new plan starts with your next payment.",
          "Deleting your store or account yourself.",
          "A store suspended or closed for breaking the Terms of service.",
          "Money paid to other companies, such as couriers, SMS, domains or advertising. It never comes to us.",
        ]) },
        { h: "4. If we stop the service", body: p("If we close your store without a breach of the terms, or shut the service down, we refund every full month left in your paid period.") },
        { h: "5. How to ask", body: p(
          "Write to us on WhatsApp or by email with the store address, how you paid, the transaction ID and the number or account you paid from, within 30 days of the payment.",
          "We reply within 3 working days. Approved refunds are sent within 10 working days to the same bKash, Nagad or bank account the money came from. If the mistake was ours, we also pay the transfer charge.",
        ) },
      ],
    },
  },

  "partner-terms": {
    bn: {
      title: "পার্টনার প্রোগ্রামের শর্ত",
      lead: "উদ্যোক্তা কমার্সের রেফারেল ও পার্টনারশিপ প্রোগ্রামে কে যোগ দিতে পারে, কী থেকে আয় হয়, কখন টাকা পাওয়া যায় আর কী মানতে হয়।",
      updated: "৩০ ডিসেম্বর ২০২৬",
      sections: [
        { h: "১. কে যোগ দিতে পারে", body: p(
          "প্রোগ্রামে যোগ দেওয়া হয় হাতে হাতে অনুমোদনের মাধ্যমে, সাইন-আপ করে নয়। আবেদন করতে হয় ড্যাশবোর্ডের প্রোফাইল › পার্টনার থেকে। আমরা শুধু তাঁদেরই টাকা দিই, যাঁদের আমরা অনুমোদন করেছি।",
        ) + ul([
          "<strong>রেফারার:</strong> যাচাই করা উদ্যোক্তা কমার্স অ্যাকাউন্ট আর আপনি কে তার পরিচয় (পেজ, গ্রুপ বা চ্যানেল)।",
          "<strong>পার্টনার:</strong> রেফারারের সব শর্ত, সঙ্গে আগের ক্লায়েন্টদের কাজের পোর্টফোলিও বা ফেসবুক পেজ। অনুমোদিত রেফারার পরে পার্টনার হতে পারেন।",
          "আমরা কাউকে অনুমোদন না-ও দিতে পারি, এবং যেকোনো সময় কাউকে বিরতিতে (নতুন দোকান যুক্ত হবে না, আগের পাওনা মিটবে) বা প্রোগ্রাম থেকে বাইরে (নতুন কিছু পাওনা হবে না) রাখতে পারি।",
        ]) },
        { h: "২. কীসে আয় হয়", body: ul([
          "একটি দোকানের <strong>প্রথম প্ল্যান পেমেন্টে, একবারই</strong>, মাসিক বা বার্ষিক যা-ই নেওয়া হোক। রিনিউয়াল, আপগ্রেড, পরের মেয়াদ বা এসএমএস প্যাকে কিছু নেই।",
          "শুধু পেইড পাবলিক প্ল্যানে। কাস্টম প্ল্যানে কখনো কমিশন নেই। প্রতিটি অ্যাকাউন্টের একটি ফ্রি দোকান পার্টনার প্রোগ্রামের অংশ নয়: শুধু পেইড প্যাকেজ বেছে খোলা দোকানই আপনার সাথে যুক্ত হয়। কাস্টম প্ল্যানে প্রথম পেমেন্ট হওয়া দোকান কিছু আয় করে না, আর পরে পাবলিক প্ল্যানের পেমেন্ট তার প্রথম পেমেন্ট ধরা হয় না।",
          "একটি দোকান একটিই কমিশন আয় করে, রেফারেল বা পার্টনারশিপ, দুটো নয়।",
          "হার: <strong>রেফারেল ২০%</strong>, <strong>পার্টনারশিপ ৫০%</strong>। হিসাব হয় ক্লায়েন্ট আসলে যা দিয়েছে তার ওপর, অর্থাৎ কনসোলে রেকর্ড করা টাকা, মেয়াদের ছাড় আর অন্য ছাড় বাদ দিয়ে। পুরো টাকায় উপরের দিকে ধরা হয়।",
          "একজনের জন্য আলাদা হার ঠিক করা হলে সেটি সাধারণ হারের জায়গায় চলে।",
        ]) },
        { h: "৩. দোকান কীভাবে আপনার সঙ্গে যুক্ত হয়", body: p(
          "কোনো রেফারেল লিংক বা কোড নেই। অনুমোদিত রেফারার বা পার্টনার নিজের অ্যাকাউন্ট থেকে যে দোকান বানান, সেটি তাঁর সঙ্গে যুক্ত হয়ে যায়, আর ধরন নির্ভর করে তাঁর স্তরের ওপর। অন্য কেউ বানানো দোকান যুক্ত হয় না। দোকান বানানোর পর ক্লায়েন্টকে তা বুঝিয়ে দিতে হয় (পরের অংশ)।",
        ) },
        { h: "৪. দোকান ক্লায়েন্টের", body: p(
          "কমিশন পাওনা হওয়ার আগেই আপনাকে দোকান ক্লায়েন্টকে হস্তান্তর করতে হবে: সেটিংস › টিম থেকে ক্লায়েন্টকে আমন্ত্রণ করুন, তাঁকে মালিক করুন, তারপর নিজের ভূমিকা অ্যাডমিন করুন। পার্টনার অ্যাডমিন হিসেবে কাজ চালিয়ে যান; রেফারার চাইলে সরে যেতে পারেন।",
        ) + ul([
          "হস্তান্তর শেষ বলতে: দোকানের একজন মালিক আছেন যিনি আপনি নন আর যাঁর নিজের যাচাই করা মোবাইল নম্বর আছে (আপনার নম্বর নয়), এবং আপনি আর মালিক নন।",
          "আপনি মালিক থাকতে পারবেন না। ক্লায়েন্ট চাইলে যেকোনো সময় আপনাকে টিম থেকে সরিয়ে দিতে পারেন, আর আপনি সরে যাবেন।",
          "নিজের দোকান নিজে রেফার করা যায় না। যে নম্বর থেকে পেমেন্ট এসেছে সেটি আপনার নিজের হলে আমরা আরও যাচাই করব।",
        ]) },
        { h: "৫. কখন পাওনা হয়", body: ul([
          "<strong>দুটোতেই:</strong> হস্তান্তরের আগে কখনো নয়।",
          "<strong>রেফারেল:</strong> ক্লায়েন্টের পেমেন্ট আমরা রেকর্ড করামাত্র পাওনা হয়, হস্তান্তর পরে হলে হস্তান্তরের দিন। ৯০ দিনেও হস্তান্তর না হলে কমিশন বাতিল।",
          "<strong>পার্টনারশিপ:</strong> পেমেন্টের ৩০ দিন পর, তবে তখনও দোকান প্ল্যানে থাকলে, পার্টনার টিমে থাকলে, আর দোকান অন্তত একটি আসল অর্ডার পেলে (টিমের নিজের টেস্ট অর্ডার ধরা হয় না)। নইলে বাতিল, কারণসহ।",
          "পেমেন্ট ফেরত হলে, বা অপব্যবহারের কারণে দোকান সাসপেন্ড হলে কমিশন নেই। রিফান্ড শুধু আমাদের <a href=\"/refund/\">রিফান্ড নীতিতে</a> লেখা অল্প কিছু ক্ষেত্রে হয়, তাই এটা বিরল।",
          "বাতিল হলে কারণ লেখা থাকে, আর আপনি নিজের অ্যাকাউন্টে তা দেখতে পাবেন।",
        ]) },
        { h: "৬. কীভাবে টাকা পাবেন", body: p(
          "মাসে একবার, সেই মাসে যা যা পাওনা হয়েছে সব একসাথে, বিকাশ, নগদ বা ব্যাংকে, আপনার দেওয়া তথ্যে। পেমেন্টের তথ্য ভুল দিলে সেই ভুলের দায় আপনার। আমরা আপনার পেমেন্ট ও কমিশনের রেকর্ড রাখি।",
        ) },
        { h: "৭. পার্টনারশিপে কাজের ভাগ", body: p("পার্টনারশিপে পার্টনারের দায়িত্ব সেটআপ আর সাপোর্ট; ইয়ার্লি প্ল্যানে ফ্রি সেটআপের যে কথা আমরা দিই, এই কাজটাই তার দাম, তাই আমরা তা দুবার করি না।") + ul([
          "<strong>পার্টনার:</strong> পণ্য, ছবি, ল্যান্ডিং পেজ, দোকানের ডিজাইন, ডোমেইন সংযোগ, Steadfast আর পিক্সেল সেটআপ, টিমকে অর্ডার নেওয়া শেখানো, আর “কীভাবে করব” প্রশ্নের প্রথম উত্তর।",
          "<strong>উদ্যোক্তা কমার্স:</strong> যা বাগ মনে হয়, যে পেজ লোড হয় না, বিলিং, আর বাকি সব কিছুর জন্য লাইভ চ্যাট। প্ল্যান, আপটাইম আর কুরিয়ার সংযোগের দায় আমাদের।",
          "পার্টনার নিজের কাজের (ডিজাইন, ছবি, বিজ্ঞাপন, কপিরাইটিং) জন্য ক্লায়েন্টের কাছ থেকে আলাদা টাকা নিতে পারেন। প্ল্যানের টাকা সবসময় ক্লায়েন্ট সরাসরি উদ্যোক্তা কমার্সকে দেন; আপনি তা নেবেন না।",
        ]) },
        { h: "৮. ক্লায়েন্ট আপনার, আমাদের নয়", body: p("আমরা সেলার পাঠাই না, পার্টনারদের প্রকাশ্য তালিকা করি না, আর কারও কাজের সুপারিশও করি না। ক্লায়েন্ট আপনি নিজে আনেন।") },
        { h: "৯. উদ্যোক্তা কমার্সের নাম ব্যবহার", body: ul([
          "নিজেকে উদ্যোক্তা কমার্সের রেফারার বা পার্টনার বলে পরিচয় দিন, উদ্যোক্তা কমার্স বলে নয়।",
          "আমাদের লোগো নিজের বলে ব্যবহার করবেন না।",
          "আমাদের যে ফিচার নেই তার প্রতিশ্রুতি দেবেন না।",
        ]) },
        { h: "১০. সেলারের তথ্য", body: p("ক্লায়েন্টের দোকানে কাজ করতে গিয়ে যে তথ্য দেখেন, তা শুধু সেই সেলারের দোকান সাজাতে ও চালাতে ব্যবহার করবেন। কপি করে বাইরে নেবেন না, অন্য কোনো কাজে ব্যবহার করবেন না। বিস্তারিত <a href=\"/privacy/\">গোপনীয়তা নীতিতে</a>।") },
        { h: "১১. শর্ত বদলানো", body: p("আমরা এই শর্ত বদলাতে পারি, ৩০ দিনের নোটিশে, আর ভবিষ্যৎ পেমেন্টের হারও বদলাতে পারি। যে কমিশন আগেই পাওনা হয়ে গেছে, তা পুরোনো শর্তেই মেটানো হবে। এই শর্ত <a href=\"/terms/\">ব্যবহারের শর্তাবলীর</a> সঙ্গে পড়তে হবে; অমিল থাকলে এই প্রোগ্রামের বিষয়ে এই শর্ত প্রযোজ্য।") },
      ],
    },
    en: {
      title: "Partner programme terms",
      lead: "Who can join the Uddokta Commerce referral and partnership programme, what earns, when you are paid and what you agree to.",
      updated: "30 December 2026",
      sections: [
        { h: "1. Who can join", body: p(
          "People join by approval, not by signing up. Apply from Profile › Partners in the dashboard. We pay only people we have approved.",
        ) + ul([
          "<strong>Referrer:</strong> a verified Uddokta Commerce account and who you are (a page, group or channel).",
          "<strong>Partner:</strong> everything a referrer needs, plus a portfolio or Facebook page of past client work. An approved referrer can later be made a partner.",
          "We may decline anyone, and may pause a person (new stores cannot be linked; commissions already due are still paid) or end them (nothing new becomes due) at any time.",
        ]) },
        { h: "2. What earns", body: ul([
          "A store's <strong>first plan payment, once</strong>, monthly or yearly. Renewals, upgrades, later periods and text packs earn nothing.",
          "Paid public plans only. Custom plans never earn a commission. Each account's one free store is not part of the programme: only stores opened on a paid plan are linked to you. A store whose first payment is on a custom plan earns nothing, and a later public-plan payment does not count as its first.",
          "A store earns one commission, referral or partnership, never both.",
          "Rates: <strong>referral 20%</strong>, <strong>partnership 50%</strong>. Worked out on what the client actually paid, the amount recorded in our console, with the period saving and any other discount already taken off, rounded up to whole taka.",
          "A rate agreed for one person replaces the general rate for that person.",
        ]) },
        { h: "3. How a store is linked to you", body: p(
          "There are no referral links or codes. A store an approved referrer or partner makes from their own account is linked to them, and the kind follows their level. A store made by anyone else is not linked. After making the store you hand it to your client (next section).",
        ) },
        { h: "4. The store is the client's", body: p(
          "Before any commission is due you must hand the store to your client: in Settings › Team, invite the client, make them owner, then change your own role to admin. A partner keeps working as admin; a referrer may leave.",
        ) + ul([
          "The hand-over is done when the store has an owner who is not you, with their own verified mobile number (not yours), and you are no longer an owner.",
          "You may not stay an owner. The client can remove you from the team at any time, and you will leave.",
          "You cannot refer your own store. If the paying bKash number is your own, we look closer.",
        ]) },
        { h: "5. When a commission is due", body: ul([
          "<strong>Both:</strong> never before the hand-over.",
          "<strong>Referral:</strong> due as soon as we record the payment, or at the hand-over if that comes later. If the hand-over has not happened after 90 days, the commission is cancelled.",
          "<strong>Partnership:</strong> 30 days after the payment, if the store is still on the plan, you are still on its team, and it has taken at least one real order (the team's own test orders do not count). Otherwise it is cancelled, with the reason recorded.",
          "No commission if the payment is refunded or the store is suspended for abuse. We refund only in the few cases listed in our <a href=\"/en/refund/\">Refund policy</a>, so this should be rare.",
          "A cancelled commission has its reason written down, and you can see it in your account.",
        ]) },
        { h: "6. How we pay", body: p(
          "Once a month, everything that became due that month together, by bKash, Nagad or bank to the details you give us. A mistake in those details is yours. We keep a record of your payout details and commissions.",
        ) },
        { h: "7. Who does what in a partnership", body: p("In a partnership the partner does the setup and support. That work is the price of the free setup we promise on yearly plans, so we do not do it twice.") + ul([
          "<strong>Partner:</strong> products, pictures, landing pages, store design, domain connection, Steadfast and pixel setup, teaching the team to take orders, and first answers to “how do I…”.",
          "<strong>Uddokta:</strong> anything that looks like a bug, a page that does not load, billing, and Live chat for everything else. We stay responsible for the platform, uptime and couriers that break.",
          "A partner may charge the client separately for their own work (design, photos, ads, copywriting). The client always pays the plan to Uddokta directly; you never collect plan money.",
        ]) },
        { h: "8. Your clients are yours", body: p("We do not send sellers to partners, list partners publicly or vouch for their work. You bring your own clients.") },
        { h: "9. Using the Uddokta name", body: ul([
          "Present yourself as an Uddokta referrer or partner, never as Uddokta.",
          "Do not use our logo as your own.",
          "Do not promise features we do not have.",
        ]) },
        { h: "10. Seller data", body: p("Use what you see in a client's store only to set up and run that seller's store. Never copy it out or use it for anything else. See our <a href=\"/en/privacy/\">Privacy policy</a>.") },
        { h: "11. Changing these terms", body: p("We may change these terms with 30 days' notice, and the rates for future payments. A commission already due is paid under the old terms. Read this with the <a href=\"/en/terms/\">Terms of service</a>; for this programme, if they differ, these terms apply.") },
      ],
    },
  },
};
