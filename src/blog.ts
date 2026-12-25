// Helpers shared by the blog list and post pages.
import type { CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"blog">;

// Scheduled posts. A post goes live on its pubDate's day in Bangladesh time. The site is static, so the daily rebuild
// in .github/workflows/astro.yml (about 6:15 AM Dhaka) is what publishes it. Until that day a post gets no page and
// stays out of the blog list, "আরও পড়ুন" and the sitemap. `yarn dev` shows every post, so you can read ahead.
const dhakaDay = (d: Date) => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dhaka" }).format(d); // "2026-12-26"
export const isPublished = (post: Post, now = new Date()) => import.meta.env.DEV || dhakaDay(post.data.pubDate) <= dhakaDay(now);

const bnDigits = (s: string) => s.replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[Number(d)]);

// Newest first; posts from the same moment keep their title order.
export const byNewest = (a: Post, b: Post) => b.data.pubDate.getTime() - a.data.pubDate.getTime() || a.data.title.localeCompare(b.data.title, "bn");

// "১৯ ডিসেম্বর, ২০২৬", in Bangladesh time.
export const bnDate = (d: Date) =>
  bnDigits(new Intl.DateTimeFormat("bn-BD", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Dhaka" }).format(d));

// Reading time from the markdown body, at about 200 words a minute, at least 1 minute.
export const readMinutes = (body = "") => Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 200));
export const bnReadTime = (body?: string) => `${bnDigits(String(readMinutes(body)))} মিনিট`;
