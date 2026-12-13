// Live demos on the home page: real landing pages and stores on demo.uddokta.live.
// Each picture is a 390px phone capture of the demo, saved as src/assets/demos/<id>.png (780 × 4800).
// A demo with no url shows as a "coming soon" card until it is filled in.
type Pair = { bn: string; en: string };
export type Demo = { id: string; kind: "landing" | "store"; url: string; name: Pair; category: Pair };

const D = "https://demo.uddokta.live";

export const demos: Demo[] = [
  { id: "khejur-gur", kind: "landing", url: `${D}/khejur-gur`, name: { bn: "খেজুর গুড়", en: "Date-palm jaggery" }, category: { bn: "খাবার", en: "Food" } },
  { id: "mustard-oil-ghee", kind: "landing", url: `${D}/mustard-oil-ghee`, name: { bn: "সরিষার তেল ও ঘি", en: "Mustard oil and ghee" }, category: { bn: "খাবার", en: "Food" } },
  { id: "sheeter-achar", kind: "landing", url: `${D}/sheeter-achar`, name: { bn: "শীতের আচার", en: "Winter pickles" }, category: { bn: "খাবার", en: "Food" } },
  { id: "khati-kaca-modhu", kind: "landing", url: `${D}/khati-kaca-modhu`, name: { bn: "খাঁটি কাঁচা মধু", en: "Raw honey" }, category: { bn: "খাবার", en: "Food" } },
  { id: "boi-bundle", kind: "landing", url: `${D}/boi-bundle`, name: { bn: "বই বান্ডেল", en: "Book bundle" }, category: { bn: "বই", en: "Books" } },
  { id: "store", kind: "store", url: `${D}/`, name: { bn: "খাঁটি খাবারের দোকান", en: "Pure food store" }, category: { bn: "খাবার ও বই", en: "Food and books" } },
  // TODO: the other two website demos (add src/assets/demos/<id>.png too).
  { id: "store-2", kind: "store", url: "", name: { bn: "ওয়েবসাইট ডেমো ২", en: "Website demo 2" }, category: { bn: "শীঘ্রই আসছে", en: "Coming soon" } },
  { id: "store-3", kind: "store", url: "", name: { bn: "ওয়েবসাইট ডেমো ৩", en: "Website demo 3" }, category: { bn: "শীঘ্রই আসছে", en: "Coming soon" } },
];
