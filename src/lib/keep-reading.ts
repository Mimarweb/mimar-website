import { articleCategories } from "./legacy-seo";

type Entry = { path: string; published: string; categories: string[] };

const category = (entry: Entry) => articleCategories(entry)[0] ?? "";
const newestFirst = (a: Entry, b: Entry) => b.published.localeCompare(a.published) || a.path.localeCompare(b.path);

/**
 * The three articles in an article's "Keep reading" block. The first is the newest in its category, so a new
 * post is linked from its whole category at once. The other two are the next ones in a circle of all articles
 * (by category, then newest first), so every article is linked from at least two others however old it is.
 * Until 30 Dec 2026 all three were the newest: three articles had more than 30 links each, while 22 of the 80
 * English and 34 of the 80 Arabic articles had none from another article (SEO_MIGRATION.md point 78).
 */
export function keepReadingPicks<T extends Entry>(path: string, entries: T[]): T[] {
  const circle = [...entries].sort((a, b) => category(a).localeCompare(category(b)) || newestFirst(a, b));
  const at = circle.findIndex((entry) => entry.path === path);
  if (at < 0) return circle.sort(newestFirst).slice(0, 3);
  const following = [...circle.slice(at + 1), ...circle.slice(0, at)];
  const newest = following.filter((entry) => category(entry) === category(circle[at])).sort(newestFirst)[0];
  return [...new Set([newest, ...following].filter((entry) => entry !== undefined))].slice(0, 3);
}
