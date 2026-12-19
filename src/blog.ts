// Helpers shared by the blog list and post pages.
import type { CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"blog">;

const bnDigits = (s: string) => s.replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[Number(d)]);

// Newest first; posts from the same moment keep their title order.
export const byNewest = (a: Post, b: Post) => b.data.pubDate.getTime() - a.data.pubDate.getTime() || a.data.title.localeCompare(b.data.title, "bn");

// "১৯ ডিসেম্বর, ২০২৬", in Bangladesh time.
export const bnDate = (d: Date) =>
  bnDigits(new Intl.DateTimeFormat("bn-BD", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Dhaka" }).format(d));

// Reading time from the markdown body, at about 200 words a minute, at least 1 minute.
export const readMinutes = (body = "") => Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 200));
export const bnReadTime = (body?: string) => `${bnDigits(String(readMinutes(body)))} মিনিট`;
