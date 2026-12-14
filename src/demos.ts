// Live demos on the home page: real landing pages and stores on demo.uddokta.live.
// Each picture is a 390px phone capture, src/assets/demos/<id>.png (780 × 4800); a store also needs a desktop
// capture, <id>-desktop.png (1600 wide, the full page; the hover scroll adapts to its height).
type Pair = { bn: string; en: string };
// pitch: what the page shows a seller can build, in one line.
export type Demo = { id: string; kind: "landing" | "store"; url: string; name: Pair; category: Pair; pitch: Pair };

const D = "https://demo.uddokta.live";

export const demos: Demo[] = [
  { id: "khejur-gur", kind: "landing", url: `${D}/khejur-gur`, name: { bn: "খেজুর গুড়", en: "Date-palm jaggery" }, category: { bn: "খাবার", en: "Food" }, pitch: { bn: "অর্ডার ফর্মেই প্যাকেজ কার্ড আর কম্বো অফার", en: "Package cards and a combo offer, right on the order form" } },
  { id: "mustard-oil-ghee", kind: "landing", url: `${D}/mustard-oil-ghee`, name: { bn: "সরিষার তেল ও ঘি", en: "Mustard oil and ghee" }, category: { bn: "খাবার", en: "Food" }, pitch: { bn: "মিলের পণ্যের সাথে পাশাপাশি তুলনা", en: "Your product and mill products, side by side" } },
  { id: "sheeter-achar", kind: "landing", url: `${D}/sheeter-achar`, name: { bn: "শীতের আচার", en: "Winter pickles" }, category: { bn: "খাবার", en: "Food" }, pitch: { bn: "স্বাদের তালিকা, তারপর পছন্দের প্যাক", en: "A menu of flavours, then the pack to pick" } },
  { id: "khati-kaca-modhu", kind: "landing", url: `${D}/khati-kaca-modhu`, name: { bn: "খাঁটি কাঁচা মধু", en: "Raw honey" }, category: { bn: "খাবার", en: "Food" }, pitch: { bn: "বাসায় যাচাইয়ের তিন উপায় আর ক্রেতাদের রিভিউ", en: "Three ways to test it at home, and buyers' reviews" } },
  { id: "boi-bundle", kind: "landing", url: `${D}/boi-bundle`, name: { bn: "বই বান্ডেল", en: "Book bundle" }, category: { bn: "বই", en: "Books" }, pitch: { bn: "এক বান্ডেল দাম, প্রতিটি বইয়ের পরিচয়সহ", en: "One bundle price, with every book introduced" } },
  { id: "store", kind: "store", url: `${D}/`, name: { bn: "খাঁটি খাবারের দোকান", en: "Pure food store" }, category: { bn: "খাবার ও বই", en: "Food and books" }, pitch: { bn: "পুরো দোকান: কালেকশন, সার্চ, কার্ট আর চেকআউট", en: "A full store: collections, search, cart and checkout" } },
  // Add the other website demos here, with a capture saved as src/assets/demos/<id>.png.
];
