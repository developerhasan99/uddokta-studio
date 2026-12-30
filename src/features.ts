import type { Lang } from "./site";

export const featuresPath = (lang: Lang) => (lang === "en" ? "/en/features/" : "/features/");

// Every tool by name, in the seller's words, shown on the features page; other pages link there instead of repeating it. Only what is built and
// released. `paid`: needs a paid plan (all of them have it); the rest is in Free too. It follows the app: planFeatures and
// featureRoutes there, what the storefront closes without the online store, and Free's one-person team.
type Item = { bn: string; en: string; paid?: true };
const free = (bn: string, en: string): Item => ({ bn, en });
const paid = (bn: string, en: string): Item => ({ bn, en, paid: true });
export const featureGroups: { bn: string; en: string; items: Item[] }[] = [
  { bn: "দোকান বানান", en: "Build and sell", items: [
    free("টেনে সাজানোর পেজ বিল্ডার", "Drag-and-drop page builder"), free("ল্যান্ডিং পেজ", "Landing pages"), free("রেডিমেড ডিজাইন", "Ready-made designs"),
    free("নিজের রং আর ফন্ট", "Your own colours and fonts"), free("পপআপ", "Popups"), free("স্লাইডার, গ্যালারি আর ভিডিও", "Sliders, galleries and video"), free("অফারের কাউন্টডাউন", "Offer countdown timer"), free("ফোনের জন্য আলাদা সাজ", "Separate look for phones"), free("প্রকাশের আগে প্রিভিউ লিংক", "Private preview links"), free("পেজ কপি, এক্সপোর্ট আর ইমপোর্ট", "Copy, export and import pages"), free("নিজের HTML আর CSS", "Your own HTML and CSS"), free("আগের ভার্সনে ফেরা", "Saved versions, undo and redo"),
    free("পুরোনো লিংক নতুন পাতায় পাঠানো", "Old links sent to new pages"),
    paid("অনলাইন স্টোর", "Online store"), paid("নিজের ডোমেইন", "Your own domain"), paid("কালেকশনের পাতা", "Collection pages"), paid("মেনু আর নিজের পাতা", "Store menus and pages"), paid("ব্লগ", "Blog"), paid("বাংলায় তৈরি পলিসির খসড়া", "Ready policy drafts"), paid("ঠিক সময়ে নিজে থেকে প্রকাশ", "Scheduled pages and posts"), paid("পাসওয়ার্ড দেওয়া স্টোর", "Password-protected store"),
    paid("সাইড কার্ট", "Side cart"), paid("বাংলা আর বাংলিশে সার্চ", "Live search in Bangla and Banglish"), paid("পণ্যের ফিল্টার", "Product filters"), paid("ক্রেতার অ্যাকাউন্ট", "Buyer accounts"),
  ] },
  { bn: "পণ্য", en: "Products", items: [
    free("এক পণ্যে ১০০টি পর্যন্ত ভ্যারিয়েন্ট", "Up to 100 variants each"), free("বৈশিষ্ট্য আর বাড়তি তথ্য", "Attributes and extra details"), free("স্প্রেডশিটের মতো স্টক", "Stock like a spreadsheet"),
    free("একাধিক গুদাম", "Several warehouses"), free("স্টক কমলে জানানো", "Low-stock alerts"), free("স্টক শেষেও বিক্রি চালু রাখা", "Keep selling when out of stock"), free("কোর্স বা ই-বুকের মতো ডেলিভারি ছাড়া পণ্য", "Products with no delivery, like courses"),
    free("ব্যাজ", "Badges"), free("মিডিয়া গ্যালারি", "Media gallery"), free("Shopify আর WooCommerce থেকে ইমপোর্ট", "Import from Shopify and WooCommerce"), free("CSV এক্সপোর্ট", "CSV export"), free("কেনা দাম লিখে রাখা", "Buying price for each option"), free("SKU আর বারকোড", "SKU and barcode"),
    paid("বান্ডেল", "Bundles"),
  ] },
  { bn: "অর্ডার আর ডেলিভারি", en: "Orders and delivery", items: [
    free("নতুন থেকে ডেলিভারি, এক তালিকায়", "One list, new to delivered"), free("ফোন বা ইনবক্সের অর্ডার হাতে তোলা", "Type in phone and inbox orders"), free("কুরিয়ারে ক্রেতার রেকর্ড", "Courier delivery record"), free("নম্বর ব্লক", "Number blocking"),
    free("একই অর্ডার দুবার এলে সাবধান করা", "Repeat-order warning"), free("অসম্পূর্ণ অর্ডারের কল লিস্ট", "Incomplete-order call list"), free("নিজের লোকে ডেলিভারি", "Own delivery riders"), free("এলাকা বা ওজনে ডেলিভারি চার্জ", "Delivery charge by area or weight"),
    free("থার্মাল প্রিন্টারে লেবেল", "Labels for thermal printers"), free("অর্ডারের পরেও পণ্য বদলানো", "Edit an order after it is placed"), free("ট্যাগ আর নোট", "Tags and notes"), free("এক চাপে কল আর হোয়াটসঅ্যাপ", "One-tap call and WhatsApp"), free("একসাথে অনেক লেবেল প্রিন্ট", "Print labels in bulk"), free("অর্ডারের পুরো ইতিহাস", "Full history of each order"), free("নিজের মতো সাজানো তালিকা", "Filters and saved views"),
    paid("Steadfast আর Pathao বুকিং", "Steadfast and Pathao booking"), paid("ক্রেতার অর্ডার ট্র্যাকিং", "Order tracking for buyers"),
  ] },
  { bn: "টাকা", en: "Money", items: [
    free("বিকাশ, নগদ, রকেট আর ব্যাংক", "bKash, Nagad, Rocket and bank"), free("চেকআউটে অগ্রিম", "Advance at checkout"), free("পেমেন্ট আর ফেরতের হিসাব", "Payments and refunds on each order"), free("ট্রানজেকশন আইডি মিলিয়ে নেওয়া", "Transaction ID check"), free("পেমেন্টের QR কোড", "Your payment QR code"),
    paid("আসল লাভ", "Real profit"), paid("পণ্য আর এলাকা ধরে ফেরতের হার", "Return rate by product and area"), paid("কোন সময়ে বিক্রি বেশি", "Best hours to sell"), paid("স্টাফের কাছে কেনা দাম গোপন", "Buying prices hidden from staff"),
  ] },
  { bn: "পস কাউন্টার", en: "POS counter", items: [
    free("বারকোড স্ক্যান", "Barcode scanning"), free("ইন্টারনেট ছাড়াও চলে", "Works without internet"), free("ক্যাশ, বিকাশ, ভাগ করে পেমেন্ট", "Cash, wallets and split payments"), free("বাকির হিসাব", "Dues"),
    free("প্রোডাক্ট সেট", "Product sets"), free("৫৮ আর ৮০ মিমি রসিদ", "58 and 80 mm receipts"), free("বিক্রি ধরে রাখা", "Held sales"), free("পস ইনভয়েস আর এক্সপোর্ট", "POS invoices and export"),
    paid("স্টাফের ছাড়ের সীমা", "Limits on staff discounts"),
  ] },
  { bn: "বিক্রি বাড়ান", en: "Grow", items: [
    free("কাস্টমারের ভাগ", "Customer groups"), free("কাস্টমারের আগের সব অর্ডার", "Every customer's past orders"), free("লিংক শেয়ারের নিজের ছবি", "Your own share picture"),
    paid("অর্ডার ফর্মে প্যাকেজ", "Packages on the order form"), paid("কুপন আর অটোমেটিক ছাড়", "Coupons and automatic discounts"), paid("একটা কিনলে একটা ফ্রি", "Buy X get Y"), paid("ফ্রি ডেলিভারির অফার", "Free delivery offers"),
    paid("ছবিসহ রিভিউ", "Reviews with photos"), paid("রিপিট সেলের কল লিস্ট", "Repeat-sale call list"), paid("চেকআউটে আরও পণ্য", "Checkout upsells"), paid("Meta আর TikTok পিক্সেল", "Meta and TikTok pixels"), paid("গুগলের জন্য সার্চ তথ্য", "Search details for Google"),
  ] },
  { bn: "টিম আর নিয়ন্ত্রণ", en: "Team and control", items: [
    free("ফোনে নোটিফিকেশন", "Phone notifications"), free("ফোনে অ্যাপের মতো ইনস্টল", "Installs like an app"), free("এক লগইনে একাধিক দোকান", "Several stores, one login"), free("বাংলা আর ইংরেজি", "Bangla and English"), free("ভিডিও টিউটোরিয়াল", "Video tutorials"), free("এক জায়গা থেকে সব খোঁজা", "Search everything at once"),
    paid("মালিক, অ্যাডমিন, স্টাফের আলাদা ক্ষমতা", "Owner, admin and staff roles"), paid("হোয়াটসঅ্যাপে আমন্ত্রণ", "Invite by WhatsApp link"), paid("Claude বা ChatGPT দিয়ে কাজ", "Runs from Claude or ChatGPT"), paid("এআইয়ের কাজের হিসাব", "AI activity log"),
    paid("REST API", "REST API"), paid("আমাদের টিমের সাথে লাইভ চ্যাট", "Live chat with our team"),
  ] },
];
const items = featureGroups.flatMap((g) => g.items);
export const featureCount = { all: items.length, free: items.filter((i) => !i.paid).length };
