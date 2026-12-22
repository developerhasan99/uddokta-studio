// The tutorials shown at /tutorials/ and /en/tutorials/. Everything here comes from the dashboard's Support › Tutorials
// through scripts/sync-tutorials.mjs (src/tutorials.json, src/tutorials/<lang>/*.md, src/assets/tutorials/*.png):
// change a guide in uddokta-app, then run the sync. Lesson numbers are the order of the list, as in the dashboard.
import type { ImageMetadata } from "astro";
import type { MarkdownInstance } from "astro";
import data from "./tutorials.json";
import type { Lang } from "./site";

export type Topic = (typeof data.topics)[number];
export type Lesson = (typeof data.guides)[number] & { n: number };

export const topics: Topic[] = data.topics;
export const lessons: Lesson[] = data.guides.map((g, i) => ({ ...g, n: i + 1 }));

export const tutorialsPath = (lang: Lang) => (lang === "en" ? "/en/tutorials/" : "/tutorials/");
export const lessonPath = (slug: string, lang: Lang) => `${tutorialsPath(lang)}${slug}/`;

const texts = import.meta.glob<MarkdownInstance<Record<string, never>>>("./tutorials/*/*.md", { eager: true });
export const lessonText = (slug: string, lang: Lang) => texts[`./tutorials/${lang}/${slug}.md`];

const thumbs = import.meta.glob<{ default: ImageMetadata }>("./assets/tutorials/*.png", { eager: true });
export const lessonThumb = (slug: string) => thumbs[`./assets/tutorials/${slug}.png`]?.default;
