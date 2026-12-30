import type { Lang } from "./site";
import { featuresPath } from "./features";

// The short pages for the big features (/features/<slug>/, /en/features/<slug>/), drawn by components/FeaturePage.astro.
// The home page only names these and links here, so each is explained once. Claims must match the app.
type Pair = Record<Lang, string>;
const p = (bn: string, en: string): Pair => ({ bn, en });
export type FeatureSlug = "courier" | "pos" | "profit" | "ai";
export const featurePagePath = (slug: FeatureSlug, lang: Lang) => `${featuresPath(lang)}${slug}/`;

export const featurePages: Record<FeatureSlug, {
  name: Pair; title: Pair; accent: Pair; lead: Pair; description: Pair;
  points: { title: Pair; text: Pair }[]; note: Pair; guide: string; faqs: { q: Pair; a: Pair }[];
}> = {
  courier: {
    name: p("কুরিয়ার বুকিং", "Courier booking"),
    title: p("নাম-ঠিকানা কপি নয়।", "No more copying addresses."), accent: p("এক ক্লিকে কুরিয়ার।", "Book it in one click."),
    lead: p("Steadfast বা Pathao-তে পার্সেল বুক করুন অর্ডারের পাতা থেকেই। ক্রেতার নাম, নম্বর, ঠিকানা আর তোলার টাকা নিজে থেকেই চলে যায়।", "Book Steadfast or Pathao from the order itself. The buyer's name, number, address and the amount to collect go across by themselves."),
    description: p("অর্ডারের পাতা থেকে এক ক্লিকে Steadfast আর Pathao বুকিং, ট্র্যাকিং কোড আর থার্মাল প্রিন্টারে লেবেল।", "Book Steadfast and Pathao parcels from the order page in one click, with tracking codes and thermal labels."),
    points: [
      { title: p("দুবার চাপলেও একটিই পার্সেল", "Press twice, book once"), text: p("বুক হলে ট্র্যাকিং কোড অর্ডারেই থাকে। ভুলে দুটো পার্সেল যায় না।", "The tracking code is saved on the order, and a double click never sends two parcels.") },
      { title: p("অগ্রিম বাদ দিয়ে বাকিটা", "Only what is still due"), text: p("ক্রেতা অগ্রিম দিয়ে থাকলে কুরিয়ার শুধু বাকি টাকা তোলে।", "If the buyer paid an advance, the courier collects just the rest.") },
      { title: p("স্ট্যাটাস এক চাপে", "Status in one press"), text: p("কুরিয়ার থেকে সর্বশেষ খবর আনুন। পৌঁছালে অর্ডার ডেলিভার্ড হয়, ফেরত এলে স্টক ফিরে আসে।", "Fetch the latest from the courier. Delivered orders close, and returned stock goes back on the shelf.") },
      { title: p("নিজের লোকে ডেলিভারি", "Your own riders"), text: p("ঢাকার ভেতরে নিজের লোক পাঠান? একই তালিকায়, আলাদা খাতা লাগে না।", "Send your own rider inside Dhaka from the same order list.") },
    ],
    note: p("Steadfast আর Pathao বুকিং স্টার্টার থেকে সব পেইড প্ল্যানে। লেবেল আর নিজের ডেলিভারি সব প্ল্যানে।", "Steadfast and Pathao booking is in every paid plan, from Starter. Labels and self delivery are in every plan."),
    guide: "steadfast",
    faqs: [
      { q: p("আলাদা কুরিয়ার অ্যাকাউন্ট লাগবে?", "Do I need my own courier account?"), a: p("হ্যাঁ, Steadfast বা Pathao-তে আপনার নিজের মার্চেন্ট অ্যাকাউন্ট লাগবে। ডেলিভারির চার্জ আর তোলা টাকার হিসাব আপনার আর কুরিয়ারের মধ্যেই থাকে।", "Yes, your own merchant account with Steadfast or Pathao. Their delivery charges and the cash they collect stay between you and the courier.") },
      { q: p("অন্য কুরিয়ার ব্যবহার করলে?", "What if I use another courier?"), a: p("নিজে ডেলিভারি চালু করুন। বুকিং আর ট্র্যাকিং ছাড়া অর্ডার একইভাবে চলে, ডেলিভারি হলে আপনি চিহ্নিত করেন।", "Turn on self delivery. Orders move the same way without booking or tracking, and you mark them delivered yourself.") },
      { q: p("কোন প্রিন্টারে লেবেল ছাপা যায়?", "Which printers print the labels?"), a: p("থার্মাল লেবেল প্রিন্টার, ৫৮ আর ৮০ মিমি রোল, কিংবা সাধারণ প্রিন্টারে A5। একসাথে অনেক অর্ডারের লেবেলও ছাপা যায়।", "Thermal label printers, 58 and 80 mm rolls, or A5 on an ordinary printer. You can print labels for many orders at once.") },
    ],
  },
  pos: {
    name: p("পস কাউন্টার", "POS counter"),
    title: p("দোকানে ক্রেতা এসেছেন?", "A buyer at your counter?"), accent: p("স্ক্যান, টাকা, রসিদ।", "Scan, pay, print."),
    lead: p("বারকোড স্ক্যান করুন, ক্যাশ বা বিকাশে টাকা নিন, সাথে সাথে রসিদ ছাপুন। দোকান আর অনলাইনের স্টক এক, আর ইন্টারনেট গেলেও বিক্রি থামে না।", "Scan the barcode, take cash or bKash and print the receipt. Your shop and your online store share one stock, and sales go on when the internet drops."),
    description: p("দোকানে বসে বিক্রির পস কাউন্টার: বারকোড স্ক্যান, ক্যাশ বা বিকাশ, ৫৮ ও ৮০ মিমি রসিদ, বাকির হিসাব আর ইন্টারনেট ছাড়াও বিক্রি। সব প্ল্যানে, ফ্রিতেও।", "A POS counter for your shop: barcode scanning, cash or bKash, 58 and 80 mm receipts, dues, and sales without internet. In every plan, Free too."),
    points: [
      { title: p("স্ক্যান করলেই যোগ", "Scan and it's in"), text: p("USB বা ব্লুটুথ স্ক্যানার লাগালেই চলে। কার্সর পেজের যেখানেই থাকুক, পণ্য যোগ হয়।", "A USB or Bluetooth scanner works as soon as it is connected, wherever the cursor is on the screen.") },
      { title: p("ইন্টারনেট গেলেও বিক্রি", "Keeps selling offline"), text: p("বিক্রি এই ডিভাইসে জমা থাকে, ইন্টারনেট এলে নিজে থেকেই চলে যায়।", "Sales wait on the device and send themselves when the internet is back.") },
      { title: p("ভাগ করে পেমেন্ট, বাকির খাতা", "Split payments and dues"), text: p("ক্যাশ, বিকাশ বা দুটো মিলিয়ে নিন। কম টাকা নিলে বাকিটা ক্রেতার নামে থাকে।", "Take cash, bKash or both. Take less than the total, and the rest is kept as that customer's due.") },
      { title: p("নিজের মতো রসিদ", "Receipts your way"), text: p("৫৮ বা ৮০ মিমি কাগজ, তিনটি ডিজাইন, আপনার লোগো আর নিজের লেখা। সেভ করলেই প্রিন্ট।", "58 or 80 mm paper, three designs, your logo and your own lines. It prints when you save.") },
    ],
    note: p("সব প্ল্যানে আছে, ফ্রিতেও। কাউন্টারের বিক্রি অনলাইন অর্ডারে গোনা হয় না, তার আলাদা মাসিক সীমা প্ল্যানের অর্ডারের পাঁচ গুণ।", "In every plan, Free too. Counter sales don't use up your online orders: they have their own monthly limit, five times your plan's orders."),
    guide: "point-of-sale",
    faqs: [
      { q: p("কোন স্ক্যানার আর প্রিন্টার লাগবে?", "Which scanner and printer do I need?"), a: p("যেকোনো USB বা ব্লুটুথ বারকোড স্ক্যানার, আলাদা কিছু ঠিক করতে হয় না। রসিদ ছাপা হয় ৫৮ বা ৮০ মিমি রোলের প্রিন্টারে, ক্লাসিক, বোল্ড বা মিনিমাল ডিজাইনে।", "Any USB or Bluetooth barcode scanner, with nothing to set up. Receipts print on 58 or 80 mm rolls, in a Classic, Bold or Minimal design.") },
      { q: p("ইন্টারনেট না থাকলে কী হয়?", "What happens when the internet goes?"), a: p("বিক্রি চালিয়ে যান। বিক্রি এই ডিভাইসে জমা থাকে, ইন্টারনেট এলে নিজে থেকেই চলে যায়। এর জন্য আগে একবার ইন্টারনেট থাকতে একই ব্রাউজারে বিক্রির পেজটি খুলে রাখুন, আর পাঠানো বাকি থাকতে ব্রাউজারের ডেটা মুছবেন না।", "Keep selling. Sales are kept on the device and sent by themselves when the internet returns. Open the sale screen once with internet first, in the same browser, and don't clear the browser's data while sales are waiting to be sent.") },
      { q: p("দোকান আর অনলাইনের হিসাব কি মিশে যায়?", "Do shop sales get mixed with online orders?"), a: p("স্টক একটাই, তাই দোকানে বিক্রি হলে অনলাইনেও কমে। তবে কাউন্টারের প্রতিটি বিক্রি পস ইনভয়েসে নিজের নম্বরে থাকে (যেমন POS-0001), অনলাইনের অর্ডারের সাথে মেশে না। ফেরত নিলে স্টকও ফিরে আসে।", "Stock is shared, so a sale in the shop lowers it online too. But every counter sale keeps its own number in POS invoices (such as POS-0001), apart from online orders, and a return puts the stock back.") },
    ],
  },
  profit: {
    name: p("লাভের হিসাব", "Real profit"),
    title: p("বিক্রি অনেক।", "Sales look good."), accent: p("লাভ কত?", "What did you keep?"),
    lead: p("যা সত্যিই ডেলিভারি হয়েছে, তার থেকে কেনা দাম বাদ দিয়ে লাভ দেখুন। আগের সময়ের সাথে তুলনাসহ।", "See profit on what was really delivered, after buying price, compared with the period before."),
    description: p("ডেলিভারি হওয়া বিক্রি থেকে কেনা দাম বাদ দিয়ে আসল লাভ, পণ্য আর এলাকা ধরে ফেরতের হার, আর কখন বেশি অর্ডার আসে।", "Real profit on delivered sales after buying price, return rates by product and area, and the hours that sell."),
    points: [
      { title: p("কোন পণ্যে লাভ", "Which products pay"), text: p("সেরা পণ্যের বিক্রি, লাভ আর ফেরতের হার পাশাপাশি।", "Sales, profit and returns side by side for your top products.") },
      { title: p("কোথা থেকে ফেরত আসে", "Where returns come from"), text: p("যে এলাকায় বেশি ফেরত, সেখানে আগে ডেলিভারি চার্জ নিন।", "If one area returns a lot, ask for the delivery charge in advance.") },
      { title: p("কখন অর্ডার আসে", "When orders come in"), text: p("সপ্তাহের কোন দিন, কোন ঘণ্টা। বিজ্ঞাপন আর কল সেই সময়ে রাখুন।", "By weekday and hour, so you can time ads and calls.") },
      { title: p("কেনা দাম থাকে গোপন", "Buying prices stay private"), text: p("লাভ আর কেনা দাম দেখেন শুধু মালিক আর অ্যাডমিন, স্টাফ নন।", "Only owners and admins see profit and buying prices, never staff.") },
    ],
    note: p("স্টার্টার থেকে সব পেইড প্ল্যানে।", "In every paid plan, from Starter."),
    guide: "analytics",
    faqs: [
      { q: p("লাভ কীভাবে হিসাব হয়?", "How is profit worked out?"), a: p("ডেলিভারি হওয়া পণ্যের দাম থেকে ছাড় আর কেনা দাম বাদ দিয়ে। ডেলিভারি চার্জ ধরা হয় না, কারণ সেটি কুরিয়ারের।", "Delivered sales after discounts, minus what the goods cost you. Delivery charges are left out, because they go to the courier.") },
      { q: p("বিজ্ঞাপনের খরচ বাদ যায়?", "Does it take off ad spend?"), a: p("না। বিজ্ঞাপন, ভাড়া বা বেতনের মতো খরচ এখানে লেখা হয় না। এই লাভ থেকে সেগুলো আপনি নিজে বাদ দেবেন।", "No. Ads, rent and salaries are not recorded here, so take those off this figure yourself.") },
      { q: p("আমাকে কী করতে হবে?", "What do I have to do?"), a: p("শুধু প্রতিটি পণ্যে কেনা দাম লিখে রাখুন। কেনা দাম ছাড়া কিছু বিক্রি হলে পাতাটি আপনাকে জানায়।", "Just type each product's buying price. If something sold without one, the page tells you.") },
    ],
  },
  ai: {
    name: p("এআই দিয়ে দোকান", "Run it with AI"),
    title: p("Claude বা ChatGPT-কে বলুন,", "Tell Claude or ChatGPT."), accent: p("কাজ হয়ে যাবে।", "Consider it done."),
    lead: p("আপনার দোকান এআই অ্যাপের সাথে জুড়ে দিন, তারপর বাংলায় কথা বলুন। অর্ডার দেখা, স্টক বদলানো, পেজ বানানো, সব চ্যাট থেকেই।", "Connect your store to an AI app and just talk, in Bangla or English. Check orders, change stock and build pages from the chat."),
    description: p("Claude বা ChatGPT-র সাথে দোকান যুক্ত করে বাংলায় বলেই অর্ডার দেখা, স্টক বদলানো আর ল্যান্ডিং পেজ বানানো।", "Connect your store to Claude or ChatGPT and check orders, change stock and build landing pages by asking."),
    points: [
      { title: p("কতটুকু পারবে, আপনি ঠিক করেন", "You set the limits"), text: p("শুধু দেখা, নাকি দেখা ও বদলানো। কোন দোকানে, সেটাও।", "Read only, or read and change. And which of your stores.") },
      { title: p("নতুন পণ্য আসে খসড়া হয়ে", "New products arrive as drafts"), text: p("আপনি দেখে চালু করার আগে ক্রেতা দেখেন না।", "Buyers see nothing until you have checked it and turned it on.") },
      { title: p("প্রতিটি কাজ লেখা থাকে", "Every change is written down"), text: p("কোন অ্যাপ কী বদলেছে, কখন, ৯০ দিন পর্যন্ত দেখুন।", "See which app changed what, and when, for 90 days.") },
      { title: p("এক চাপে বন্ধ", "Stop it in one press"), text: p("যেকোনো সময় সেটিংস থেকে সংযোগ কেটে দিন।", "Disconnect the app from Settings whenever you like.") },
    ],
    note: p("স্টার্টার থেকে সব পেইড প্ল্যানে। ডেভেলপারদের জন্য REST API-ও আছে।", "In every paid plan, from Starter, with a REST API for developers."),
    guide: "ai-and-api",
    faqs: [
      { q: p("এর জন্য আলাদা খরচ আছে?", "Does it cost extra?"), a: p("উদ্যোক্তায় আলাদা খরচ নেই। আপনার নিজের Claude বা ChatGPT অ্যাকাউন্ট লাগবে, আর কানেক্টর যোগ করা যাবে কি না তা তাদের প্ল্যানের ওপর নির্ভর করে।", "Not from us. You use your own Claude or ChatGPT account, and whether you can add a connector depends on their plan.") },
      { q: p("এআই কি ক্রেতার তথ্য দেখে?", "Can the AI see buyers' details?"), a: p("হ্যাঁ, আপনি অর্ডার বা কাস্টমার নিয়ে জিজ্ঞেস করলে নাম, নম্বর আর ঠিকানা সেই এআই অ্যাপে যায়। তাই যে অ্যাপে ভরসা আছে, শুধু সেটিই যুক্ত করুন।", "Yes. When you ask about orders or customers, their names, numbers and addresses go to that AI app, so connect only an app you trust.") },
      { q: p("ভুল কিছু করলে?", "What if it gets something wrong?"), a: p("এআই ভুল করতে পারে, তাই জরুরি বদল দেখে নিন। কাজের হিসাবে কী বদলেছে পাবেন, আর শুরুতে শুধু দেখার অনুমতি দিয়ে চালাতে পারেন।", "AI can make mistakes, so check changes that matter. The activity list shows what changed, and you can start with read-only access.") },
    ],
  },
};
