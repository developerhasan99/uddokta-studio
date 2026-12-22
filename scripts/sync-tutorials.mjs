// Copies the dashboard's tutorials (uddokta-app, Support › Tutorials) into this site, so a guide is written once.
// Run after a guide, its video or its thumbnail changes:  node scripts/sync-tutorials.mjs  (then build and commit).
// Reads: ../uddokta-app/apps/dashboard/src/tutorials (guides.ts and bn|en/<slug>.md) and
// ../uddokta-video/tutorials/thumbs/<slug>.png. Writes: src/tutorials.json, src/tutorials/<lang>/<slug>.md,
// src/assets/tutorials/<slug>.png. Never edit those by hand: the next sync overwrites them.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync, rmSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const app = process.env.UDDOKTA_APP ?? join(homedir(), "Desktop/uddokta-app");
const thumbs = process.env.UDDOKTA_THUMBS ?? join(homedir(), "Desktop/uddokta-video/tutorials/thumbs");
const src = join(app, "apps/dashboard/src/tutorials");
const out = new URL("../src/", import.meta.url).pathname;

// guides.ts only imports a type, so Node's own type stripping can load it.
const { guides, topics } = await import(join(src, "guides.ts"));

const videoId = (v) => (v.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/)?.[1] ?? (/^[\w-]{11}$/.test(v) ? v : ""));
const base = { bn: "/tutorials/", en: "/en/tutorials/" };

// The dashboard's own link kinds become public ones: another guide → its page here; a dashboard screen
// (`/orders`, `@/account`) → plain text, since a visitor has no store; a [video: …] line → a YouTube link.
const publicMarkdown = (md, lang) =>
  md
    .replace(/\[([^\]]+)\]\(@?\/[^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\(guide:([\w-]+)\)/g, (_, text, slug) => `[${text}](${base[lang]}${slug}/)`)
    .replace(/^\[video:\s*([^\]]+)\]\s*$/gm, (_, v) => `[▶ YouTube](https://youtu.be/${videoId(v.trim())})`);

for (const dir of ["tutorials/bn", "tutorials/en", "assets/tutorials"]) {
  rmSync(join(out, dir), { recursive: true, force: true });
  mkdirSync(join(out, dir), { recursive: true });
}

const missing = [];
for (const g of guides) {
  for (const lang of ["bn", "en"]) {
    writeFileSync(join(out, "tutorials", lang, `${g.slug}.md`), publicMarkdown(readFileSync(join(src, lang, `${g.slug}.md`), "utf8"), lang));
  }
  const png = join(thumbs, `${g.slug}.png`);
  if (existsSync(png)) copyFileSync(png, join(out, "assets/tutorials", `${g.slug}.png`));
  else missing.push(g.slug);
}

const pair = ([bn, en]) => ({ bn, en });
writeFileSync(
  join(out, "tutorials.json"),
  JSON.stringify(
    {
      topics: topics.map((t) => ({ key: t.key, title: pair(t.title), body: pair(t.body) })),
      guides: guides.map((g) => ({ slug: g.slug, topic: g.topic, minutes: g.minutes, video: videoId(g.video), title: pair(g.title), summary: pair(g.summary) })),
    },
    null,
    1,
  ) + "\n",
);
console.log(`${guides.length} guides synced${missing.length ? `; no thumbnail for ${missing.join(", ")}` : ""}`);
