// Developer documentation for the Uddokta REST API (/developers/, /en/developers/), drawn by components/Developers.astro.
// Source of truth: uddokta-app's API.md and apps/api/src/api-keys.ts. When the API changes, change this file with it.
// Prose is our own trusted HTML (paragraphs, lists, <code>); code samples are the same in both languages.
import type { Lang } from "./site";

// false keeps the page out of the sitemap and tells search engines not to index it (for a page not launched yet).
export const DEVELOPERS_LISTED = true;

export const devPath = (lang: Lang) => (lang === "en" ? "/en/developers/" : "/developers/");
export const BASE_URL = "https://admin.uddokta.co/api/v1";

type T = Record<Lang, string>;
const L = (bn: string, en: string): T => ({ bn, en });
const p = (...lines: string[]) => lines.map((l) => `<p>${l}</p>`).join("");
const ul = (items: string[]) => `<ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>`;

export type Code = { label: string; code: string };
export type Param = { name: string; type: string; text: T };
export type Endpoint = {
  method: "GET" | "POST" | "PATCH";
  path: string;
  text: T;
  query?: Param[];
  body?: Param[];
  request?: string;
  response?: string;
  notes?: T;
};
export type Section = { id: string; title: T; body?: T; code?: Code[]; endpoints?: Endpoint[] };
export type Group = { title: T; sections: Section[] };

export const page = {
  kicker: L("ডেভেলপারদের জন্য", "For developers"),
  title: L("উদ্যোক্তা REST API", "Uddokta REST API"),
  lead: L(
    "নিজের সফটওয়্যার, হিসাবের শিট বা অ্যাপ থেকে দোকানের পণ্য, স্টক, অর্ডার আর কাস্টমার দেখুন ও বদলান। সাধারণ REST আর JSON, যেকোনো ভাষা থেকে চলে।",
    "Read and change a store's products, stock, orders and customers from your own software, sheet or app. Plain REST and JSON, from any language.",
  ),
  nav: L("এই পাতায়", "On this page"),
  query: L("কুয়েরি প্যারামিটার", "Query parameters"),
  body: L("বডি (JSON)", "Body (JSON)"),
  request: L("অনুরোধ", "Request"),
  response: L("উত্তর", "Response"),
  writeKey: L("লেখার কী লাগবে", "Needs a write key"),
  shortened: L("সংক্ষেপ করা", "shortened"),
  copy: L("কপি", "Copy"),
  copied: L("কপি হয়েছে", "Copied"),
  help: L("আগে থেকেই উদ্যোক্তায় আছেন? প্রশ্ন বা নতুন কিছু দরকার হলে ড্যাশবোর্ডের সাপোর্ট › লাইভ চ্যাটে লিখুন। কেনার আগে প্রশ্ন থাকলে সেলস টিম:", "Already on Uddokta? For questions, or something the API does not do yet, write to us from Support › Live chat in your dashboard. Questions before you buy? Our sales team is on"),
};

// Sample IDs used in every example.
const id = {
  product: "a16f2170-2fc0-459b-bfd9-a53d8da331a7",
  variantS: "9ef72405-9223-4b7f-a53b-60d59d1873d5",
  variantL: "098c23b4-3fba-4fdb-97a2-04940a5f2e01",
  warehouse: "3e6b2d3b-b6e5-4936-8c90-ef4d2857aa41",
  order: "517c7dd8-c2af-4bb4-b0b0-a284b2076f30",
  rate: "f2dcc3f9-817c-4dec-a0c2-f6783ad4e906",
  collection: "b80ac0c3-e658-4473-8767-a78f529b6833",
  media: "71ff2039-1146-452f-a8a6-c2b6d9e54dbd",
};
const json = (v: unknown) => JSON.stringify(v, null, 2);
const curl = (method: string, path: string, body?: unknown) =>
  [`curl${method === "GET" ? "" : ` -X ${method}`} "${BASE_URL}${path}"`, `  -H "Authorization: Bearer $UDDOKTA_KEY"`,
    ...(body === undefined ? [] : [`  -H "Content-Type: application/json"`, `  -d '${JSON.stringify(body)}'`])].join(" \\\n");

const offset: Param = { name: "offset", type: "integer", text: L("কত নম্বর থেকে শুরু: 0, 50, 100…", "Where to start: 0, 50, 100…") };
const q = (bn: string, en: string): Param => ({ name: "q", type: "string", text: L(bn, en) });

const productBody = {
  name: "সুতির পাঞ্জাবি",
  status: "draft",
  description: "<p>নরম সুতি, সারা বছর পরার মতো।</p>",
  productType: "পাঞ্জাবি",
  brand: "",
  tags: ["ঈদ"],
  options: [{ name: "Size", values: ["M", "L"] }],
  variants: [
    { options: ["M"], price: 1200, comparePrice: 1500, sku: "PJ-M", stock: 10 },
    { options: ["L"], price: 1200, comparePrice: 1500, sku: "PJ-L", stock: 8 },
  ],
};
const productAnswer = {
  id: id.product,
  name: "সুতির পাঞ্জাবি",
  handle: "সুতির-পাঞ্জাবি",
  status: "draft",
  description: "<p>নরম সুতি, সারা বছর পরার মতো।</p>",
  productType: "পাঞ্জাবি",
  brand: "",
  tags: ["ঈদ"],
  seoTitle: "",
  seoDescription: "",
  templateId: null,
  options: [{ name: "Size", values: ["M", "L"] }],
  variants: [
    { id: id.variantS, options: ["M"], price: 1200, comparePrice: 1500, cost: null, sku: "PJ-M", stock: 10, mediaId: null, stocks: { [id.warehouse]: 10 } },
    { id: id.variantL, options: ["L"], price: 1200, comparePrice: 1500, cost: null, sku: "PJ-L", stock: 8, mediaId: null, stocks: { [id.warehouse]: 8 } },
  ],
  media: [],
  collections: [],
  attributes: [],
  reviews: { published: 0, pending: 0, hidden: 0, average: null },
};
const orderBody = {
  items: [{ variantId: id.variantS, quantity: 2 }],
  customerName: "রহিম উদ্দিন",
  phone: "01811000000",
  address: "বাসা ১২, রোড ৪, মিরপুর ১০, ঢাকা",
  shippingRateId: id.rate,
  source: "messenger",
  coupon: "",
  note: "সন্ধ্যার পর ফোন দিবেন",
  tags: ["ফেসবুক বিজ্ঞাপন"],
};
const orderAnswer = {
  id: id.order,
  number: 3558,
  status: "new",
  customerName: "রহিম উদ্দিন",
  phone: "01811000000",
  address: "বাসা ১২, রোড ৪, মিরপুর ১০, ঢাকা",
  shippingRateId: id.rate,
  shippingName: "ঢাকার ভেতরে",
  subtotal: 2400,
  deliveryCharge: 70,
  discount: 0,
  discountCode: "",
  total: 2470,
  source: "messenger",
  note: "সন্ধ্যার পর ফোন দিবেন",
  tags: ["ফেসবুক বিজ্ঞাপন"],
  createdAt: "2026-12-05T05:07:30.863Z",
  updatedAt: "2026-12-05T05:07:30.863Z",
  items: [{ id: "56af3a10-e4db-4d61-9be1-89815c16cdc7", variantId: id.variantS, productId: id.product, productName: "সুতির পাঞ্জাবি", variantLabel: "M", price: 1200, quantity: 2, thumbUrl: null }],
  warehouse: { id: id.warehouse, name: "প্রধান গুদাম" },
  shipment: null,
  history: { total: 0, delivered: 0, returned: 0, cancelled: 0 },
  duplicate: false,
  blocked: false,
};

const sheetsScript = `// Extensions › Apps Script-এ পেস্ট করুন / Paste into Extensions › Apps Script
// Key: Project Settings › Script properties › UDDOKTA_KEY
const BASE = "${BASE_URL}";

function importTodaysOrders() {
  const key = PropertiesService.getScriptProperties().getProperty("UDDOKTA_KEY");
  const sheet = SpreadsheetApp.getActiveSheet();
  sheet.clear();
  sheet.appendRow(["Order", "Date", "Name", "Phone", "Status", "Total", "Items"]);

  let offset = 0, hasMore = true;
  while (hasMore) {
    const res = UrlFetchApp.fetch(BASE + "/orders?period=today&offset=" + offset, {
      headers: { Authorization: "Bearer " + key },
    });
    const page = JSON.parse(res.getContentText());
    page.items.forEach((o) => sheet.appendRow([o.number, new Date(o.createdAt), o.customerName, o.phone, o.status, o.total, o.items]));
    hasMore = page.hasMore;
    offset += page.items.length;
  }
}`;

const pagingLoop = `// Node.js 18+ (fetch built in)
const BASE = "${BASE_URL}";
const headers = { Authorization: \`Bearer \${process.env.UDDOKTA_KEY}\` };

async function allProducts() {
  const products = [];
  for (let offset = 0; ; offset += 50) {
    const res = await fetch(\`\${BASE}/products?status=active&offset=\${offset}\`, { headers });
    if (!res.ok) throw new Error((await res.json()).error);
    const page = await res.json();
    products.push(...page.items);
    if (!page.hasMore) return products;
  }
}`;

export const groups: Group[] = [
  {
    title: L("শুরু করুন", "Getting started"),
    sections: [
      {
        id: "overview",
        title: L("পরিচিতি", "Overview"),
        body: L(
          p(
            "উদ্যোক্তা REST API দিয়ে আপনার দোকান অন্য সফটওয়্যারের সাথে জুড়তে পারবেন: হিসাবের সফটওয়্যারে অর্ডার পাঠানো, নিজের গুদামের সফটওয়্যার থেকে স্টক মেলানো, Google Sheets-এ প্রতিদিনের অর্ডার নামানো, বা নিজের অ্যাপ থেকে অর্ডার নেওয়া।",
            `সব অনুরোধ যায় <code>${BASE_URL}</code> ঠিকানায়, আর উত্তর আসে JSON-এ। একটি কী শুধু একটি দোকানের জন্য কাজ করে।`,
          ) + ul([
            "পণ্য: তালিকা, একটি পণ্য, নতুন পণ্য, পণ্য বদলানো",
            "স্টক: গুদাম অনুযায়ী দেখা ও বদলানো",
            "অর্ডার: তালিকা, একটি অর্ডার, নতুন অর্ডার, অবস্থা বদলানো",
            "কাস্টমার আর কালেকশন: দেখা",
          ]) + p("API আছে সব পেইড প্ল্যানে, Starter থেকেই।"),
          p(
            "The Uddokta REST API connects a store to other software: send orders to your accounting tool, sync stock with your own warehouse system, pull each day's orders into Google Sheets, or take orders from your own app.",
            `Every request goes to <code>${BASE_URL}</code> and every answer is JSON. A key works for one store only.`,
          ) + ul([
            "Products: list, get one, create, change",
            "Stock: read and set per warehouse",
            "Orders: list, get one, place, change status",
            "Customers and collections: read",
          ]) + p("The API is included in every paid plan, from Starter."),
        ),
      },
      {
        id: "ai-apps",
        title: L("Claude ও ChatGPT-এ যুক্ত করুন", "Connect Claude or ChatGPT"),
        body: L(
          p(
            "কোড না লিখেই Claude বা ChatGPT-কে দোকানের কাজে লাগান: “আজ কয়টা অর্ডার এসেছে?”, “গত সপ্তাহের বিক্রি কেমন?”, “এই অর্ডারটা কনফার্ম করো”, “মধুর স্টক ২০ করে দাও” বা “এই ছবি দিয়ে একটা পণ্য বানাও”। কোনো কী কপি করতে হয় না।",
          ) + "<ol>" + [
            "Claude-এ <strong>Settings › Connectors › Add custom connector</strong>-এ যান।",
            `নাম দিন <code>Uddokta</code>, ঠিকানা দিন <code>https://admin.uddokta.co/api/mcp</code>।`,
            "<strong>Connect</strong> চাপুন। উদ্যোক্তার পাতা খুলবে: সাইন ইন করুন, কোন দোকান (একাধিকও বাছতে পারেন) আর অনুমতি (শুধু দেখা, বা দেখা ও বদলানো) বেছে <strong>অনুমতি দিন</strong> চাপুন।",
            "চ্যাটে Uddokta চালু করে কাজ বলুন। একাধিক দোকান দিলে বলুন “অমুক দোকানে যাও”।",
          ].map((i) => `<li>${i}</li>`).join("") + "</ol>" + p("<strong>ChatGPT-এ</strong> (পেইড প্ল্যানে; ব্যবসায়িক অ্যাকাউন্টে অ্যাডমিনকে চালু করতে হতে পারে):") + "<ol>" + [
            "<strong>Settings › Apps & Connectors › Advanced</strong>-এ গিয়ে <strong>Developer mode</strong> চালু করুন।",
            `<strong>Apps & Connectors</strong>-এ <strong>Create</strong> চাপুন। নাম দিন <code>Uddokta</code>, ঠিকানা <code>https://admin.uddokta.co/api/mcp</code>, Authentication-এ <strong>OAuth</strong> বেছে নিন।`,
            "উদ্যোক্তার পাতা খুললে দোকান ও অনুমতি বেছে <strong>অনুমতি দিন</strong> চাপুন।",
            "নতুন চ্যাটে <strong>+</strong> চেপে Developer mode থেকে Uddokta বেছে কাজ বলুন।",
          ].map((i) => `<li>${i}</li>`).join("") + "</ol>" + ul([
            "যা পারে: অর্ডার খোঁজা ও দেখা, অর্ডারের অবস্থা, নোট ও ট্যাগ বদলানো, নতুন অর্ডার নেওয়া; পণ্য, স্টক, কাস্টমার, কালেকশন আর বিক্রির হিসাব দেখা; স্টক বদলানো; পণ্য বানানো (সবসময় খসড়া হিসেবে, আপনি দেখে চালু করবেন) ও বদলানো; লিংক থেকে ছবি যোগ করা।",
            "যা পারে না: পণ্য বা অর্ডার মোছা, দাম বা মোট টাকা নিজে বসানো (উদ্যোক্তা নিজে হিসাব করে), টিম, বিলিং বা সেটিংস বদলানো।",
            "শুধু দোকানের মালিক বা অ্যাডমিন যুক্ত করতে পারেন, আর এটি আছে সব পেইড প্ল্যানে, Starter থেকেই। সীমা API-এর মতোই: মিনিটে ৬০টি অনুরোধ।",
            "সংযোগ বন্ধ করতে: দোকানের <strong>Settings › API keys › Connected AI apps</strong>-এ <strong>বিচ্ছিন্ন করুন</strong>।",
          ]) + "<blockquote>" + "AI অ্যাপ ক্রেতার নাম, ফোন ও ঠিকানা দেখতে পারে, আর সেগুলো সেই অ্যাপের প্রতিষ্ঠানে যায় (আমাদের গোপনীয়তা নীতি দেখুন)। বদলানোর অনুমতি দিলে, বড় কোনো পরিবর্তনের আগে AI কী করবে তা পড়ে নিন।" + "</blockquote>",
          p(
            "Put Claude or ChatGPT to work on your store without writing code: “How many orders came in today?”, “How were last week's sales?”, “Confirm this order”, “Set the honey's stock to 20” or “Make a product with this picture”. No key to copy.",
          ) + "<ol>" + [
            "In Claude, go to <strong>Settings › Connectors › Add custom connector</strong>.",
            `Name it <code>Uddokta</code> and give the address <code>https://admin.uddokta.co/api/mcp</code>.`,
            "Press <strong>Connect</strong>. An Uddokta page opens: sign in, pick the store (or several) and the access (read only, or read and change), and press <strong>Allow</strong>.",
            "Turn Uddokta on in a chat and ask. With several stores, say “switch to my other store”.",
          ].map((i) => `<li>${i}</li>`).join("") + "</ol>" + p("<strong>In ChatGPT</strong> (paid plans; on business accounts an admin may need to allow it):") + "<ol>" + [
            "Go to <strong>Settings › Apps & Connectors › Advanced</strong> and turn on <strong>Developer mode</strong>.",
            `In <strong>Apps & Connectors</strong>, press <strong>Create</strong>. Name it <code>Uddokta</code>, give the address <code>https://admin.uddokta.co/api/mcp</code> and choose <strong>OAuth</strong> for authentication.`,
            "When the Uddokta page opens, pick the store and the access and press <strong>Allow</strong>.",
            "In a new chat, press <strong>+</strong>, choose Uddokta under Developer mode, and ask.",
          ].map((i) => `<li>${i}</li>`).join("") + "</ol>" + ul([
            "What it can do: find and read orders, change an order's status, note and tags, place new orders; read products, stock, customers, collections and sales figures; set stock; create products (always as drafts for you to check and publish) and change them; add pictures from a link.",
            "What it cannot do: delete products or orders, set prices or totals itself (Uddokta works them out), or change your team, billing or settings.",
            "Only a store's owners and admins can connect it, and it is included in every paid plan, from Starter. The limit is the API's: 60 requests a minute.",
            "To disconnect: <strong>Settings › API keys › Connected AI apps › Disconnect</strong> in the store's dashboard.",
          ]) + "<blockquote>" + "An AI app can see buyers' names, phones and addresses, and they go to the company behind it (see our privacy policy). If you allow changes, read what the AI says it will do before a big change." + "</blockquote>",
        ),
      },
      {
        id: "keys",
        title: L("API কী", "API keys"),
        body: L(
          p("দোকানের ড্যাশবোর্ডে <strong>Settings › API keys › নতুন কী</strong>-তে যান (শুধু মালিক আর অ্যাডমিন)। একটি নাম দিন, যেমন “হিসাবের শিট”, আর অনুমতি বেছে নিন:") + ul([
            "<strong>শুধু দেখা:</strong> সব কিছু পড়তে পারে, কিছু বদলাতে পারে না।",
            "<strong>দেখা ও বদলানো:</strong> পণ্য বানানো ও বদলানো, স্টক বদলানো, অর্ডার নেওয়া আর অর্ডারের অবস্থা বদলানো।",
          ]) + p(
            "কী (<code>ud_live_…</code>) শুধু একবার দেখানো হয়; আমরা শুধু এর একটি হ্যাশ রাখি, তাই হারালে আর ফেরত পাওয়া যায় না। পুরনোটা বাতিল করে নতুন বানান। একটি দোকানে সর্বোচ্চ ১০টি কী।",
            "কী যিনি বানিয়েছেন তাঁর হয়ে কাজ করে। তিনি দোকান ছেড়ে গেলে, মালিক বা অ্যাডমিন না থাকলে, বা দোকানের প্ল্যানে API না থাকলে কী কাজ করা বন্ধ করে।",
          ) + "<blockquote>" + "কী পাসওয়ার্ডের মতো। শুধু নিজের সার্ভার, স্ক্রিপ্ট বা শিটে রাখুন। ওয়েবসাইট বা মোবাইল অ্যাপের কোডে রাখবেন না, যেখানে ক্রেতারা দেখতে পায়।" + "</blockquote>",
          p("In the store's dashboard go to <strong>Settings › API keys › New key</strong> (owners and admins only). Give it a name, such as “Accounts sheet”, and choose its access:") + ul([
            "<strong>Read only:</strong> can read everything and change nothing.",
            "<strong>Read and write:</strong> can create and edit products, change stock, place orders and change order status.",
          ]) + p(
            "The key (<code>ud_live_…</code>) is shown once. We keep only a hash of it, so a lost key cannot be recovered: revoke it and make a new one. A store can have up to 10 keys.",
            "A key acts as the person who created it. It stops working if they leave the store, are no longer an owner or admin, or the store's plan no longer includes the API.",
          ) + "<blockquote>" + "Treat a key like a password. Keep it on your own server, script or sheet, never in website or mobile app code that buyers can see." + "</blockquote>",
        ),
      },
      {
        id: "first-request",
        title: L("প্রথম অনুরোধ", "Your first request"),
        body: L(
          p("কী ঠিক আছে কিনা দেখতে <code>/store</code>-এ একটি অনুরোধ পাঠান। কী পাঠাতে হয় <code>Authorization</code> হেডারে, <code>Bearer</code>-এর পরে। উদাহরণে কী রাখা আছে <code>UDDOKTA_KEY</code> নামের environment variable-এ।"),
          p("Check the key with one request to <code>/store</code>. The key goes in the <code>Authorization</code> header after <code>Bearer</code>. The examples keep it in an environment variable named <code>UDDOKTA_KEY</code>."),
        ),
        code: [
          { label: "curl", code: curl("GET", "/store") },
          { label: "JavaScript", code: `const res = await fetch("${BASE_URL}/store", {\n  headers: { Authorization: \`Bearer \${process.env.UDDOKTA_KEY}\` },\n});\nconsole.log(await res.json());` },
          { label: "PHP", code: `$ch = curl_init("${BASE_URL}/store");\ncurl_setopt($ch, CURLOPT_HTTPHEADER, ["Authorization: Bearer " . getenv("UDDOKTA_KEY")]);\ncurl_setopt($ch, CURLOPT_RETURNTRANSFER, true);\n$store = json_decode(curl_exec($ch), true);` },
          { label: L("উত্তর", "Response").en, code: json({ handle: "my-shop", access: "write" }) },
        ],
      },
      {
        id: "google-sheets",
        title: L("উদাহরণ: Google Sheets-এ আজকের অর্ডার", "Example: today's orders in Google Sheets"),
        body: L(
          ul([
            "একটি নতুন Google Sheet খুলুন, তারপর <strong>Extensions › Apps Script</strong>।",
            "<strong>Project Settings › Script properties</strong>-এ <code>UDDOKTA_KEY</code> নামে আপনার কী রাখুন (“শুধু দেখা” কী যথেষ্ট)।",
            "নিচের কোড পেস্ট করে <code>importTodaysOrders</code> চালান। প্রথমবার Google অনুমতি চাইবে।",
            "প্রতি ঘণ্টায় নিজে থেকে চালাতে <strong>Triggers › Add trigger</strong>-এ সময় বেছে দিন।",
          ]),
          ul([
            "Open a new Google Sheet, then <strong>Extensions › Apps Script</strong>.",
            "Under <strong>Project Settings › Script properties</strong>, add your key as <code>UDDOKTA_KEY</code> (a read-only key is enough).",
            "Paste the code below and run <code>importTodaysOrders</code>. Google asks for permission the first time.",
            "To run it every hour, add a time-driven trigger under <strong>Triggers › Add trigger</strong>.",
          ]),
        ),
        code: [{ label: "Apps Script", code: sheetsScript }],
      },
    ],
  },
  {
    title: L("মূল বিষয়", "Basics"),
    sections: [
      {
        id: "requests",
        title: L("অনুরোধ ও উত্তর", "Requests and answers"),
        body: L(
          ul([
            "প্রতিটি অনুরোধে <code>Authorization: Bearer ud_live_…</code> হেডার।",
            "বডি থাকলে JSON, সাথে <code>Content-Type: application/json</code>।",
            "টাকা সবসময় পূর্ণ সংখ্যায় (৳১২০০ মানে <code>1200</code>), পয়সা নেই।",
            "তারিখ ISO 8601, UTC-তে: <code>2026-12-05T05:07:30.863Z</code>। বাংলাদেশ সময় UTC+6।",
            "ID হলো UUID। মোবাইল নম্বর বাংলাদেশি, <code>01XXXXXXXXX</code> (+880 দিয়েও পাঠাতে পারেন)।",
            "বাংলা লেখা UTF-8-এ যেমন আছে তেমন আসে-যায়।",
            "স্টক <code>null</code> মানে সেই পণ্যের স্টক গোনা হয় না।",
          ]),
          ul([
            "Every request has the <code>Authorization: Bearer ud_live_…</code> header.",
            "Bodies are JSON, sent with <code>Content-Type: application/json</code>.",
            "Money is always whole taka (৳1,200 is <code>1200</code>), no paisa.",
            "Dates are ISO 8601 in UTC: <code>2026-12-05T05:07:30.863Z</code>. Bangladesh time is UTC+6.",
            "IDs are UUIDs. Phone numbers are Bangladeshi mobiles, <code>01XXXXXXXXX</code> (+880 is accepted too).",
            "Bangla text goes both ways as UTF-8, unchanged.",
            "A stock of <code>null</code> means the item's stock is not tracked.",
          ]),
        ),
      },
      {
        id: "paging",
        title: L("তালিকা ও পাতা", "Lists and pages"),
        body: L(
          p("তালিকা একবারে ৫০টি করে আসে, সাথে <code>hasMore</code> (আরও আছে কিনা) আর অনেক তালিকায় <code>counts</code> (অবস্থা অনুযায়ী মোট সংখ্যা)। পরের পাতার জন্য <code>offset</code> ৫০ করে বাড়ান, যতক্ষণ <code>hasMore</code> সত্য।"),
          p("Lists come 50 at a time with <code>hasMore</code> (whether there are more) and, on most lists, <code>counts</code> (totals by status). For the next page, raise <code>offset</code> by 50 while <code>hasMore</code> is true."),
        ),
        code: [{ label: "JavaScript", code: pagingLoop }],
      },
      {
        id: "errors",
        title: L("ভুল হলে", "Errors"),
        body: L(
          p("ভুল হলে HTTP স্ট্যাটাসের সাথে <code>{\"error\": \"কোড\"}</code> আসে। কোড ইংরেজিতে, তাই কোডে মিলিয়ে দেখা সহজ।") + errorTable("bn"),
          p("A failed request answers an HTTP status and <code>{\"error\": \"code\"}</code>. Codes are stable English words, so match on them in your code.") + errorTable("en"),
        ),
      },
      {
        id: "limits",
        title: L("সীমা", "Limits"),
        body: L(
          ul([
            "প্রতি কী মিনিটে ৬০টি অনুরোধ। বেশি হলে <code>429 tooManyRequests</code>; এক মিনিট অপেক্ষা করে আবার চেষ্টা করুন।",
            "তালিকার প্রতি পাতায় ৫০টি।",
            "একটি অর্ডারে সর্বোচ্চ ২০টি লাইন, প্রতি লাইনে ১০০ পর্যন্ত।",
            "একটি পণ্যে ৩টি অপশন, ১০০টি ভ্যারিয়েন্ট, ২০টি ছবি।",
            "একটি দোকানে ১০টি কী। প্ল্যানের পণ্যের সীমাও API-তে খাটে (<code>409 productLimit</code>)।",
          ]),
          ul([
            "60 requests a minute per key. Past that you get <code>429 tooManyRequests</code>; wait a minute and try again.",
            "50 items a page on lists.",
            "Up to 20 lines an order, up to 100 of each.",
            "Up to 3 options, 100 variants and 20 pictures a product.",
            "10 keys a store. The plan's product limit applies to the API too (<code>409 productLimit</code>).",
          ]),
        ),
      },
    ],
  },
  {
    title: L("এন্ডপয়েন্ট", "Endpoints"),
    sections: [
      {
        id: "store",
        title: L("দোকান", "Store"),
        endpoints: [{
          method: "GET", path: "/store",
          text: L("কীটির দোকান আর অনুমতি। কী পরীক্ষা করতে ব্যবহার করুন।", "The key's store and access. Use it to check a key."),
          request: curl("GET", "/store"),
          response: json({ handle: "my-shop", access: "write" }),
        }],
      },
      {
        id: "products",
        title: L("পণ্য", "Products"),
        body: L(
          p("প্রতিটি পণ্যে কমপক্ষে একটি ভ্যারিয়েন্ট থাকে, আর দাম ও স্টক থাকে ভ্যারিয়েন্টে। অপশন (যেমন সাইজ, রং) থাকলে অপশনের প্রতিটি মিলের জন্য ঠিক একটি ভ্যারিয়েন্ট। অবস্থা: <code>active</code> (দোকানে দেখা যায়), <code>unlisted</code> (শুধু লিংকে), <code>draft</code> (লুকানো)।"),
          p("Every product has at least one variant, and price and stock live on the variant. With options (size, colour), there is exactly one variant for each combination. Status: <code>active</code> (listed), <code>unlisted</code> (by link only), <code>draft</code> (hidden)."),
        ),
        endpoints: [
          {
            method: "GET", path: "/products",
            text: L("পণ্যের তালিকা, নতুনটা আগে।", "Products, newest first."),
            query: [
              q("নাম বা SKU-তে খুঁজুন", "Search by name or SKU"),
              { name: "status", type: "string", text: L("active, unlisted বা draft", "active, unlisted or draft") },
              { name: "collection", type: "uuid", text: L("শুধু এই কালেকশনের পণ্য", "Only products in this collection") },
              { name: "variants", type: "1", text: L("প্রতিটি পণ্যের ভ্যারিয়েন্টও দিন", "Include each product's variants") },
              offset,
            ],
            request: curl("GET", "/products?status=active&variants=1"),
            response: json({
              items: [{ id: id.product, name: "সুতির পাঞ্জাবি", handle: "সুতির-পাঞ্জাবি", status: "active", thumbUrl: "https://…/thumb.webp", variantCount: 2, minPrice: 1200, maxPrice: 1200, stock: 18, reviews: { count: 4, average: 4.5 },
                variants: [{ id: id.variantS, options: ["M"], price: 1200, stock: 10, sku: "PJ-M", thumbUrl: null }, { id: id.variantL, options: ["L"], price: 1200, stock: 8, sku: "PJ-L", thumbUrl: null }] }],
              hasMore: true,
              counts: { active: 113, unlisted: 19, draft: 18 },
            }),
          },
          {
            method: "GET", path: "/products/{id}",
            text: L("একটি পণ্য: ভ্যারিয়েন্ট (গুদাম অনুযায়ী স্টক <code>stocks</code> সহ), ছবি, কালেকশন আর অ্যাট্রিবিউট। <code>cost</code> হলো কেনা দাম।", "One product: variants (with stock per warehouse in <code>stocks</code>), pictures, collections and attributes. <code>cost</code> is the buying price."),
            request: curl("GET", `/products/${id.product}`),
            response: json(productAnswer),
          },
          {
            method: "POST", path: "/products",
            text: L("নতুন পণ্য। উত্তরে পুরো পণ্য আসে, <code>201</code> স্ট্যাটাসে।", "Create a product. Answers the full product with status <code>201</code>."),
            body: [
              { name: "name", type: "string", text: L("নাম, দরকারি (২০০ অক্ষর পর্যন্ত)", "Name, required (up to 200 characters)") },
              { name: "variants", type: "array", text: L("দরকারি। প্রতিটিতে options, price; ইচ্ছামতো comparePrice, cost, sku, stock", "Required. Each has options and price; optional comparePrice, cost, sku, stock") },
              { name: "options", type: "array", text: L("যেমন [{\"name\": \"Size\", \"values\": [\"M\", \"L\"]}]; অপশন না থাকলে বাদ দিন, তখন একটি ভ্যারিয়েন্টে options: []", "For example [{\"name\": \"Size\", \"values\": [\"M\", \"L\"]}]; leave out for none, then one variant with options: []") },
              { name: "status", type: "string", text: L("active (ডিফল্ট), unlisted বা draft", "active (default), unlisted or draft") },
              { name: "description", type: "string", text: L("HTML: p, br, strong, em, ul, ol, li, h2, h3 আর লিংক থাকে; বাকিটা বাদ যায়", "HTML: paragraphs, bold, italic, lists, headings and links are kept; anything else is removed") },
              { name: "productType, brand", type: "string", text: L("ইচ্ছামতো", "Optional") },
              { name: "tags", type: "string[]", text: L("৩০টি পর্যন্ত", "Up to 30") },
              { name: "handle", type: "string", text: L("ওয়েব ঠিকানা; খালি রাখলে নাম থেকে বানানো হয়", "Web address; made from the name when blank") },
              { name: "seoTitle, seoDescription", type: "string", text: L("সার্চ ইঞ্জিনের জন্য", "For search engines") },
              { name: "mediaIds", type: "uuid[]", text: L("দোকানের মিডিয়া গ্যালারির ছবির ID, ক্রমানুসারে", "Picture IDs from the store's media gallery, in order") },
              { name: "collectionIds", type: "uuid[]", text: L("যেসব কালেকশনে যোগ হবে", "Collections to add it to") },
            ],
            request: curl("POST", "/products", productBody),
            response: json(productAnswer),
            notes: L("প্রথম গুদামে স্টক বসে। অন্য গুদামে বসাতে ভ্যারিয়েন্টে <code>stocks</code> দিন: <code>{\"&lt;warehouse id&gt;\": 5}</code>।", "Stock goes to the first warehouse. For others, give the variant <code>stocks</code>: <code>{\"&lt;warehouse id&gt;\": 5}</code>."),
          },
          {
            method: "PATCH", path: "/products/{id}",
            text: L("শুধু যে ঘরগুলো পাঠাবেন সেগুলো বদলায়; বাকিটা যেমন ছিল থাকে। উত্তরে পুরো পণ্য।", "Changes only the fields you send; everything else stays. Answers the full product."),
            request: curl("PATCH", `/products/${id.product}`, { name: "সুতির পাঞ্জাবি (নতুন কালেকশন)", tags: ["ঈদ", "নতুন"] }),
            response: json({ ...productAnswer, name: "সুতির পাঞ্জাবি (নতুন কালেকশন)", tags: ["ঈদ", "নতুন"] }),
            notes: L(
              ul([
                "ছবি আর কালেকশন থাকে, যদি না <code>mediaIds</code> / <code>collectionIds</code> পাঠান।",
                "<code>variants</code> পাঠালে পুরো তালিকা বদলে যায়: পুরনো প্রতিটির <code>id</code> রাখুন; যেটা বাদ দেবেন সেটা মুছে যাবে।",
                "পুরনো ভ্যারিয়েন্টের স্টক এখানে বদলায় না (মাঝে বিক্রি হলে তা যেন মুছে না যায়)। স্টক বদলাতে <a href=\"#inventory\">স্টক</a> দেখুন। নতুন ভ্যারিয়েন্ট (<code>id</code> ছাড়া) শুরুর স্টক নিতে পারে।",
              ]),
              ul([
                "Pictures and collections stay unless you send <code>mediaIds</code> / <code>collectionIds</code>.",
                "Sending <code>variants</code> replaces the list: keep each existing variant's <code>id</code>; one you leave out is deleted.",
                "Existing variants' stock never changes here (so sales made meanwhile are never overwritten). To change stock, see <a href=\"#inventory\">Stock</a>. New variants (no <code>id</code>) may set their starting stock.",
              ]),
            ),
          },
        ],
      },
      {
        id: "inventory",
        title: L("স্টক", "Stock"),
        body: L(
          p("স্টক রাখা হয় গুদাম অনুযায়ী; ভ্যারিয়েন্টের <code>stock</code> সব গুদামের যোগফল। অর্ডার নিলে স্টক নিজে থেকেই কমে, বাতিল বা ফেরত হলে ফিরে আসে।"),
          p("Stock is kept per warehouse; a variant's <code>stock</code> is the total of all warehouses. Orders take stock by themselves, and cancels and returns put it back."),
        ),
        endpoints: [
          {
            method: "GET", path: "/warehouses",
            text: L("দোকানের গুদাম, প্রতিটিতে মোট কত পিস।", "The store's warehouses, with how many units each holds."),
            request: curl("GET", "/warehouses"),
            response: json([{ id: id.warehouse, name: "প্রধান গুদাম", phone: "", address: "", units: 12688, hasStock: true }]),
          },
          {
            method: "GET", path: "/inventory",
            text: L("একটি গুদামের প্রতিটি ভ্যারিয়েন্টের স্টক। <code>reserved</code> হলো এখনো না পাঠানো অর্ডারে থাকা পিস (এগুলো স্টক থেকে আগেই বাদ গেছে)।", "Every variant's stock in one warehouse. <code>reserved</code> is units on orders not yet shipped (already taken out of stock)."),
            query: [
              { name: "warehouse", type: "uuid", text: L("কোন গুদাম; না দিলে প্রথমটি", "Which warehouse; the first when left out") },
              q("নাম, SKU বা বারকোডে খুঁজুন", "Search by name, SKU or barcode"),
              { name: "filter", type: "string", text: L("in (আছে), out (শেষ), untracked (গোনা হয় না), low (কম)", "in, out, untracked or low") },
              { name: "sort", type: "string", text: L("oldest দিলে পুরনোটা আগে", "oldest for oldest first") },
              offset,
            ],
            request: curl("GET", "/inventory?filter=low"),
            response: json({
              items: [{ variantId: id.variantS, productId: id.product, productName: "সুতির পাঞ্জাবি", status: "active", options: ["M"], sku: "PJ-M", barcode: "", lowStock: 5, stock: 3, total: 3, reserved: 2, createdAt: "2026-09-25T05:17:59.428Z", thumbUrl: null }],
              hasMore: false,
              counts: { all: 1100, in: 623, out: 271, untracked: 206, low: 225 },
              warehouseId: id.warehouse,
            }),
          },
          {
            method: "PATCH", path: "/inventory",
            text: L("একটি গুদামে একসাথে কয়েকটি ভ্যারিয়েন্টের স্টক, SKU, বারকোড বা কম-স্টকের সতর্কতা বসান।", "Set stock, SKU, barcode or the low-stock alert for several variants in one warehouse."),
            body: [
              { name: "warehouseId", type: "uuid", text: L("কোন গুদাম; না দিলে প্রথমটি", "Which warehouse; the first when left out") },
              { name: "changes", type: "array", text: L("প্রতিটিতে variantId আর stock, sku, barcode বা lowStock-এর যেকোনোটি", "Each has variantId and any of stock, sku, barcode, lowStock") },
            ],
            request: curl("PATCH", "/inventory", { warehouseId: id.warehouse, changes: [{ variantId: id.variantS, stock: 25 }, { variantId: id.variantL, sku: "PJ-L-2026", lowStock: 3 }] }),
            response: json({ ok: true }),
            notes: L("<code>stock</code> হলো তাকে এখন কত পিস আছে, যোগ-বিয়োগ নয়। <code>null</code> দিলে স্টক গোনা বন্ধ হয়।", "<code>stock</code> is the count on the shelf now, not an amount to add. <code>null</code> stops tracking it."),
          },
        ],
      },
      {
        id: "orders",
        title: L("অর্ডার", "Orders"),
        body: L(
          p("অর্ডারের ধাপ: <code>new</code> → <code>confirmed</code>, <code>hold</code> বা <code>cancelled</code>; <code>confirmed</code> → <code>packed</code> → <code>courier</code> → <code>delivered</code> বা <code>returned</code>। অন্য ধাপে গেলে <code>409 statusNotAllowed</code>।"),
          p("Order steps: <code>new</code> → <code>confirmed</code>, <code>hold</code> or <code>cancelled</code>; <code>confirmed</code> → <code>packed</code> → <code>courier</code> → <code>delivered</code> or <code>returned</code>. Any other step answers <code>409 statusNotAllowed</code>."),
        ),
        endpoints: [
          {
            method: "GET", path: "/orders",
            text: L("অর্ডারের তালিকা, নতুনটা আগে। <code>items</code> এখানে এক লাইনের সারাংশ; পুরো লাইন একক অর্ডারে।", "Orders, newest first. Here <code>items</code> is a one-line summary; the full lines are on a single order."),
            query: [
              q("নাম, মোবাইল নম্বর, অর্ডার নম্বর বা ট্যাগে খুঁজুন", "Search by name, phone, order number or tag"),
              { name: "status", type: "string", text: L("new, hold, confirmed, packed, courier, delivered, returned, cancelled", "new, hold, confirmed, packed, courier, delivered, returned, cancelled") },
              { name: "source", type: "string", text: L("landing_page, website, messenger, whatsapp, phone, facebook_comment, instagram, shop, other", "landing_page, website, messenger, whatsapp, phone, facebook_comment, instagram, shop, other") },
              { name: "tag", type: "string", text: L("ট্যাগ, কমা দিয়ে কয়েকটি", "Tags, several separated by commas") },
              { name: "period", type: "string", text: L("today, 7d, 30d বা custom", "today, 7d, 30d or custom") },
              { name: "from, to", type: "YYYY-MM-DD", text: L("custom-এর জন্য, বাংলাদেশ সময়ের তারিখ; শেষ দিনটি পুরোটা ধরে", "For custom, Bangladesh dates; the end day is included") },
              offset,
            ],
            request: curl("GET", "/orders?status=new&period=today"),
            response: json({
              items: [{ id: id.order, number: 3558, customerName: "রহিম উদ্দিন", phone: "01811000000", address: "বাসা ১২, রোড ৪, মিরপুর ১০, ঢাকা", status: "new", total: 2470, source: "messenger", createdAt: "2026-12-05T05:07:30.863Z", items: "সুতির পাঞ্জাবি (M) × 2", tags: ["ফেসবুক বিজ্ঞাপন"], duplicate: false, blocked: false }],
              hasMore: false,
              counts: { new: 18, confirmed: 10, hold: 8, packed: 17, courier: 30, delivered: 1927, returned: 287, cancelled: 261 },
            }),
            notes: L("<code>duplicate</code>: একই নম্বর থেকে ২৪ ঘণ্টার মধ্যে একই পণ্যের আরেকটি অর্ডার। <code>blocked</code>: নম্বরটি দোকানের ব্লক তালিকায়।", "<code>duplicate</code>: the same phone ordered the same product within 24 hours. <code>blocked</code>: the phone is on the store's block list."),
          },
          {
            method: "GET", path: "/orders/{id}",
            text: L("একটি অর্ডার: লাইন, দাম, ডেলিভারি, কোন গুদাম থেকে, কুরিয়ার (<code>shipment</code>, না পাঠালে null) আর এই নম্বরের আগের অর্ডারের হিসাব (<code>history</code>)।", "One order: lines, amounts, delivery, the warehouse it ships from, the courier booking (<code>shipment</code>, null until sent) and the phone's earlier orders (<code>history</code>)."),
            request: curl("GET", `/orders/${id.order}`),
            response: json(orderAnswer),
            notes: L("উত্তরে আরও কিছু ঘর থাকতে পারে (যেমন <code>events</code>, অর্ডারের ইতিহাস)।", "The answer may carry more fields (such as <code>events</code>, the order's history)."),
          },
          {
            method: "GET", path: "/shipping-rates",
            text: L("ডেলিভারির অপশন। অর্ডার নিতে একটির <code>id</code> লাগবে। <code>freeOver</code>, <code>freeMinQty</code>, <code>freeProducts</code>: কখন ফ্রি ডেলিভারি।", "Delivery options. Placing an order needs one's <code>id</code>. <code>freeOver</code>, <code>freeMinQty</code>, <code>freeProducts</code>: when delivery is free."),
            request: curl("GET", "/shipping-rates"),
            response: json([
              { id: id.rate, name: "ঢাকার ভেতরে", note: "", price: 70, active: true, freeOver: null, freeMinQty: null, freeProducts: [] },
              { id: "78b7fcf9-a5b1-444e-8078-3f255c021706", name: "ঢাকার বাইরে", note: "", price: 130, active: true, freeOver: 5000, freeMinQty: null, freeProducts: [] },
            ]),
          },
          {
            method: "POST", path: "/orders",
            text: L("নতুন অর্ডার। দাম, ডেলিভারি চার্জ আর ছাড় উদ্যোক্তা নিজে হিসাব করে, আর স্টক কমায়; আপনি কোনো টাকার অঙ্ক পাঠান না। উত্তরে পুরো অর্ডার, <code>201</code> স্ট্যাটাসে।", "Place an order. Uddokta prices the lines, delivery and discount itself and takes the stock; you never send amounts. Answers the full order with status <code>201</code>."),
            body: [
              { name: "items", type: "array", text: L("দরকারি: [{variantId, quantity}], ২০টি পর্যন্ত", "Required: [{variantId, quantity}], up to 20") },
              { name: "customerName", type: "string", text: L("দরকারি, ১০০ অক্ষর পর্যন্ত", "Required, up to 100 characters") },
              { name: "phone", type: "string", text: L("দরকারি, বাংলাদেশি মোবাইল", "Required, Bangladeshi mobile") },
              { name: "address", type: "string", text: L("দরকারি, ৫০০ অক্ষর পর্যন্ত", "Required, up to 500 characters") },
              { name: "shippingRateId", type: "uuid", text: L("দরকারি, /shipping-rates থেকে", "Required, from /shipping-rates") },
              { name: "source", type: "string", text: L("দরকারি: messenger, whatsapp, phone, facebook_comment, instagram, shop বা other", "Required: messenger, whatsapp, phone, facebook_comment, instagram, shop or other") },
              { name: "coupon", type: "string", text: L("কুপন কোড; না মিললে 400 couponInvalid", "Coupon code; one that does not apply answers 400 couponInvalid") },
              { name: "note", type: "string", text: L("টিমের নোট", "Team note") },
              { name: "tags", type: "string[]", text: L("অর্ডারের ট্যাগ", "Order tags") },
            ],
            request: curl("POST", "/orders", orderBody),
            response: json(orderAnswer),
            notes: L("স্টক না থাকলে <code>409 soldOut</code>, পণ্য বিক্রিতে না থাকলে (ড্রাফট) <code>400 notOnSale</code>।", "Not enough stock answers <code>409 soldOut</code>; a product not on sale (draft) answers <code>400 notOnSale</code>."),
          },
          {
            method: "PATCH", path: "/orders/{id}",
            text: L("অবস্থা, নোট, ট্যাগ বা ক্রেতার ঠিকানা বদলান। যা পাঠাবেন শুধু সেটাই বদলায়; উত্তরে পুরো অর্ডার।", "Change the status, note, tags or the buyer's details. Only what you send changes; answers the full order."),
            body: [
              { name: "status", type: "string", text: L("পরের ধাপ (উপরের ধাপগুলো দেখুন)। বাতিল বা ফেরতে স্টক ফিরে আসে।", "The next step (see the steps above). Cancelling or returning puts the stock back.") },
              { name: "note", type: "string", text: L("টিমের নোট", "Team note") },
              { name: "tags", type: "string[]", text: L("সব ট্যাগ বদলে যায়", "Replaces the tags") },
              { name: "customerName, phone, address", type: "string", text: L("তিনটি একসাথে; প্যাক হওয়ার পরে বদলানো যায় না (409 orderLocked)", "All three together; locked once packed (409 orderLocked)") },
            ],
            request: curl("PATCH", `/orders/${id.order}`, { status: "confirmed", note: "ফোনে কনফার্ম করেছেন" }),
            response: json({ ...orderAnswer, status: "confirmed", note: "ফোনে কনফার্ম করেছেন" }),
          },
        ],
      },
      {
        id: "customers",
        title: L("কাস্টমার ও কালেকশন", "Customers and collections"),
        endpoints: [
          {
            method: "GET", path: "/customers",
            text: L("কাস্টমার, মোবাইল নম্বর ধরে (একই নম্বরের সব অর্ডার এক কাস্টমার)। <code>spent</code>: ডেলিভারি হওয়া অর্ডারের মোট।", "Customers, grouped by phone number. <code>spent</code>: the total of delivered orders."),
            query: [
              q("নাম বা নম্বরে খুঁজুন", "Search by name or phone"),
              { name: "segment", type: "string", text: L("new (৩০ দিনে প্রথম অর্ডার), once, repeat (২+ ডেলিভারি), best (৪+), quiet (৯০ দিন অর্ডার নেই), returns, never", "new (first order in 30 days), once, repeat (2+ delivered), best (4+), quiet (no order in 90 days), returns, never") },
              offset,
            ],
            request: curl("GET", "/customers?segment=repeat"),
            response: json({
              items: [{ phone: "01811000000", name: "রহিম উদ্দিন", address: "বাসা ১২, রোড ৪, মিরপুর ১০, ঢাকা", orders: 5, delivered: 4, returned: 0, spent: 9850, lastOrder: "2026-12-05T05:07:30.863Z" }],
              hasMore: true,
              counts: { all: 2170, new: 330, once: 1569, repeat: 118, best: 33, quiet: 1047, returns: 21, never: 402 },
            }),
          },
          {
            method: "GET", path: "/collections",
            text: L("কালেকশনের তালিকা।", "Collections."),
            query: [q("নামে খুঁজুন", "Search by name"), { name: "status", type: "string", text: L("active, unlisted বা draft", "active, unlisted or draft") }, offset],
            request: curl("GET", "/collections"),
            response: json({
              items: [{ id: id.collection, name: "ঈদ কালেকশন", handle: "ঈদ-কালেকশন", status: "active", sort: "manual", thumbUrl: null, productCount: 24, activeCount: 21, updatedAt: "2026-12-01T16:49:18.533Z" }],
              hasMore: false,
              counts: { active: 96, unlisted: 12, draft: 12 },
            }),
          },
          {
            method: "GET", path: "/collections/{id}",
            text: L("একটি কালেকশন আর এর পণ্য, দোকানে যে ক্রমে দেখায়।", "One collection with its products, in the store's order."),
            request: curl("GET", `/collections/${id.collection}`),
            response: json({
              id: id.collection, name: "ঈদ কালেকশন", handle: "ঈদ-কালেকশন", status: "active", sort: "manual", description: "<p>ঈদের বাছাই করা পোশাক।</p>", seoTitle: "", seoDescription: "", templateId: null, media: null,
              products: [{ id: id.product, name: "সুতির পাঞ্জাবি", status: "active", thumbUrl: null, minPrice: 1200, maxPrice: 1200 }],
            }),
          },
        ],
      },
      {
        id: "analytics-media",
        title: L("হিসাব ও ছবি", "Analytics and pictures"),
        endpoints: [
          {
            method: "GET", path: "/analytics",
            text: L("বিক্রি, অর্ডার, ডেলিভারি হওয়া বিক্রি, লাভ, ফেরত আর কাস্টমার: এই সময় (<code>now</code>) আর ঠিক আগের একই কয়েক দিন (<code>before</code>), পাশাপাশি দিনভিত্তিক সারি, সেরা পণ্য, উৎস, এলাকা আর ঘণ্টা। দিন গোনা হয় বাংলাদেশের সময়ে, অর্ডার নেওয়ার দিন ধরে।", "Sales, orders, delivered sales, profit, returns and customers for the period (<code>now</code>) and the same number of days just before (<code>before</code>), with the daily series, top products, sources, areas and hours. Days are Bangladesh days, by when the order was placed."),
            query: [{ name: "days", type: "number", text: L("7, 30, 90 বা 365 (ফাঁকা: 30)", "7, 30, 90 or 365 (default 30)") }],
            request: curl("GET", "/analytics?days=30"),
            response: json({
              days: 30,
              now: { sales: 184500, orders: 162, delivered: 118, returned: 9, cancelled: 11, revenue: 131200, cost: 78400, profit: 52800, customers: 140, newCustomers: 97 },
              before: { sales: 151200, orders: 139, delivered: 101, returned: 12, cancelled: 8, revenue: 112900, cost: 68100, profit: 44800, customers: 121, newCustomers: 88 },
              series: "…", top: "…", sources: "…", areas: "…", hours: "…",
            }),
            notes: L("লাভ = ডেলিভারি হওয়া বিক্রি − কেনা দাম।", "Profit = delivered sales − buying price."),
          },
          {
            method: "POST", path: "/media/import",
            text: L("সর্বজনীন <code>https</code> লিংক থেকে একটি ছবি মিডিয়া গ্যালারিতে যোগ করে (JPG, PNG, WebP বা AVIF; WebP-তে বদলানো হয়, প্ল্যানের স্টোরেজে গোনা হয়)। ফেরত আসা <code>id</code> পণ্যের <code>mediaIds</code>-এ দিন। লেখার অনুমতির কী লাগে।", "Adds a picture to the media gallery from a public <code>https</code> link (JPG, PNG, WebP or AVIF; converted to WebP, counted against the plan's storage). Put the returned <code>id</code> in a product's <code>mediaIds</code>. Needs a write key."),
            body: [
              { name: "url", type: "string", text: L("ছবির সর্বজনীন https লিংক", "The picture's public https link") },
              { name: "alt", type: "string", text: L("ছবির বিবরণ (ঐচ্ছিক)", "Alt text (optional)") },
            ],
            request: curl("POST", "/media/import", { url: "https://example.com/panjabi.jpg", alt: "সুতির পাঞ্জাবি" }),
            response: json({ id: id.media, name: "panjabi.jpg", alt: "সুতির পাঞ্জাবি", width: 1200, height: 1500, sizeBytes: 148231, sourceFormat: "jpeg", source: "store", createdAt: "2026-12-21T06:12:40.112Z", url: "https://…/panjabi.webp", thumbUrl: "https://…/panjabi-thumb.webp" }),
            notes: L("ব্যক্তিগত বা লোকাল ঠিকানা নেওয়া হয় না। স্টোরেজ ভরা থাকলে <code>storageFull</code>।", "Private and local addresses are refused. A full storage answers <code>storageFull</code>."),
          },
        ],
      },
      {
        id: "not-yet",
        title: L("এখনো যা নেই", "Not available yet"),
        body: L(
          ul([
            "ওয়েবহুক (নতুন অর্ডার বা অবস্থা বদলালে আপনার সার্ভারে খবর)। এখন নিয়মিত <code>GET /orders</code> দিয়ে দেখে নিন।",
            "API দিয়ে কিছু মোছা।",
            "ফাইল থেকে ছবি আপলোড (লিংক থেকে যোগ করতে <code>POST /media/import</code>)।",
            "ডিসকাউন্ট, ল্যান্ডিং পেজ আর স্টোর পেজ।",
          ]),
          ul([
            "Webhooks (a call to your server when an order arrives or changes). For now, check <code>GET /orders</code> on a schedule.",
            "Deleting anything through the API.",
            "Uploading picture files (to add one from a link, use <code>POST /media/import</code>).",
            "Discounts, landing pages and store pages.",
          ]),
        ),
      },
    ],
  },
];

function errorTable(lang: Lang) {
  const rows: [string, string, T][] = [
    ["400", "invalidRequest, nameRequired, phoneInvalid, addressRequired, shippingRateInvalid, notOnSale, couponInvalid, invalidOrderFilters", L("পাঠানো তথ্যে ভুল", "Something in the request is wrong")],
    ["401", "apiKeyMissing, apiKeyInvalid", L("কী নেই, ভুল, বাতিল, অথবা যিনি বানিয়েছেন তাঁর অনুমতি নেই", "No key, a wrong or revoked key, or its creator lost access")],
    ["403", "apiKeyReadOnly, planFeature:api", L("শুধু-দেখার কী দিয়ে বদলানোর চেষ্টা, বা প্ল্যানে API নেই", "A read-only key tried to change something, or the plan has no API")],
    ["404", "notFound", L("পাওয়া যায়নি (অন্য দোকানের জিনিসও)", "Not found (including anything in another store)")],
    ["409", "soldOut, statusNotAllowed, orderLocked, productHandleTaken, productLimit", L("এই অবস্থায় করা যায় না", "Not possible in the current state")],
    ["423", "storeSuspended, storeDeleting", L("দোকান বন্ধ বা মুছে ফেলার অপেক্ষায়; দেখা যায়, বদলানো যায় না", "The store is suspended or being deleted; reading still works")],
    ["429", "tooManyRequests", L("মিনিটে ৬০টির বেশি অনুরোধ", "More than 60 requests a minute")],
  ];
  const head = lang === "bn" ? ["স্ট্যাটাস", "কোড", "মানে"] : ["Status", "Codes", "Meaning"];
  return `<div class="doc-table"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows
    .map(([s, codes, t]) => `<tr><td><code>${s}</code></td><td>${codes.split(", ").map((c) => `<code>${c}</code>`).join(" ")}</td><td>${t[lang]}</td></tr>`)
    .join("")}</tbody></table></div>`;
}
