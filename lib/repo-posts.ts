import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { renderMarkdown } from "./markdown";
import { comparePosts } from "./post-view";
import { parseFrontmatter, type PostMeta } from "./posts";

const repoPostsDir = path.join(process.cwd(), "content", "repo-posts");

/**
 * Case- and spacing-insensitive. Invisible characters are stripped before the match.
 * Matches a review marker, not a name link such as `[Tareq Alghazzi](...)`.
 * `needs` may be separated from `Tareq` by spaces, hyphens, or underscores.
 * A bare `[Tareq` marker matches too, unless it is a normal markdown link.
 */
const placeholderPattern = /\[\s*(?:needs[\s_-]+tareq|tareq\s*:|todo\s*:\s*tareq)|\[\s*tareq\b(?![^\]\n]*\]\()/i;

export function hasTareqPlaceholder(text: string) {
  const normalized = text
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .replace(/[\u00A0\u202F]/g, " ");
  return placeholderPattern.test(normalized);
}

export function repoPostFileName(fileName: string) {
  const match = /^(.+)\.(en|ar)\.md$/.exec(fileName);
  if (!match) return null;
  return { slug: match[1], lang: match[2] };
}

type CalendarDay = { year: number; month: number; day: number };

/** Calendar day in Asia/Riyadh. The build clock can be UTC; the day is not. */
export function riyadhCalendarDay(now = new Date()): CalendarDay {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Riyadh",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const value = (type: Intl.DateTimeFormatPartTypes) => Number(parts.find((part) => part.type === type)?.value);
  return { year: value("year"), month: value("month"), day: value("day") };
}

function parseCalendarDay(value: string): CalendarDay | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const probe = new Date(Date.UTC(year, month - 1, day));
  if (probe.getUTCFullYear() !== year || probe.getUTCMonth() !== month - 1 || probe.getUTCDate() !== day) return null;
  return { year, month, day };
}

function calendarOnOrBefore(post: CalendarDay, today: CalendarDay) {
  if (post.year !== today.year) return post.year < today.year;
  if (post.month !== today.month) return post.month < today.month;
  return post.day <= today.day;
}

/** Absent, blank, or the literal `false`. Any other draft value is a draft. */
export function repoPostIsDraft(draft?: string) {
  if (draft == null) return false;
  const value = draft.trim().toLowerCase();
  return value !== "" && value !== "false";
}

/**
 * Production hides a draft, an unparseable date, or a date after today's Asia/Riyadh day.
 * Preview and local builds keep it, so a draft can still be reviewed.
 */
export function repoPostListed(
  post: { date: string; draft?: string },
  env: NodeJS.ProcessEnv = process.env,
  now = new Date(),
) {
  if (env.VERCEL_ENV !== "production") return true;
  if (repoPostIsDraft(post.draft)) return false;
  const day = parseCalendarDay(post.date);
  if (!day) return false;
  return calendarOnOrBefore(day, riyadhCalendarDay(now));
}

/** A warning string for a date that is not a real YYYY-MM-DD. Valid dates return null. */
export function repoPostDateWarning(fileName: string, date: string) {
  if (parseCalendarDay(date)) return null;
  return `content/repo-posts/${fileName} has an invalid date "${date}". Expected YYYY-MM-DD.`;
}

function readRepoPost(fileName: string, env: NodeJS.ProcessEnv, now: Date): PostMeta | null {
  const parsedName = repoPostFileName(fileName);
  if (!parsedName) return null;
  const raw = readFileSync(path.join(repoPostsDir, fileName), "utf8");
  const { data, body } = parseFrontmatter(raw);
  if (!data.title || !data.date) return null;
  const dateWarning = repoPostDateWarning(fileName, data.date);
  if (dateWarning) console.warn(dateWarning);
  if (!repoPostListed({ date: data.date, draft: data.draft }, env, now)) return null;
  return {
    slug: parsedName.slug,
    title: data.title,
    date: data.date,
    description: data.description ?? "",
    lang: parsedName.lang,
    image: data.image ?? "",
    imageAlt: data.imageAlt ?? "",
    linkedinText: data.linkedinText ?? "",
    linkedinStatus: data.linkedinStatus ?? "hold",
    linkedinUrn: data.linkedinUrn ?? "",
    linkedinUrl: data.linkedinUrl ?? "",
    html: renderMarkdown(body, parsedName.lang),
    seoTitle: data.seoTitle ?? "",
    seoDescription: data.seoDescription ?? "",
    tag: data.tag ?? "",
    updatedAt: data.updatedAt || data.updated || "",
    mentions: data.mentions ?? "",
  };
}

export function getRepoPosts(options: { env?: NodeJS.ProcessEnv; now?: Date } = {}) {
  const env = options.env ?? process.env;
  const now = options.now ?? new Date();
  let names: string[] = [];
  try {
    names = readdirSync(repoPostsDir);
  } catch {
    return [];
  }
  return names
    .map((name) => readRepoPost(name, env, now))
    .filter((post): post is PostMeta => post != null)
    .sort((a, b) => comparePosts(a, b) || a.lang.localeCompare(b.lang));
}

/** Supabase rows win on the same slug and language. Repo posts fill the rest. */
export function mergeRepoPosts(posts: PostMeta[], repo = getRepoPosts()) {
  const seen = new Set(posts.map((post) => `${post.slug}\0${post.lang}`));
  const extra = repo.filter((post) => {
    const key = `${post.slug}\0${post.lang}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  return [...posts, ...extra].sort((a, b) => comparePosts(a, b) || a.lang.localeCompare(b.lang));
}

export function repoPlaceholderFiles() {
  let names: string[] = [];
  try {
    names = readdirSync(repoPostsDir);
  } catch {
    return [];
  }
  return names
    .filter((name) => name.endsWith(".md"))
    .filter((name) => hasTareqPlaceholder(readFileSync(path.join(repoPostsDir, name), "utf8")))
    .sort();
}

/**
 * Production always refuses an unfilled Tareq placeholder. `REPO_POST_PLACEHOLDERS=allow`
 * cannot turn that off. The scan covers only `content/repo-posts`. It does not read
 * `content/posts/*.mdx` or Supabase posts.
 * Preview deploys, and local checks where `VERCEL_ENV` is unset, keep the line visible.
 */
export function repoPlaceholderGuardActive(env: NodeJS.ProcessEnv = process.env) {
  if (env.VERCEL_ENV === "production") return true;
  if (env.VERCEL_ENV === "preview") return false;
  if (env.REPO_POST_PLACEHOLDERS === "allow") return false;
  return env.REPO_POST_PLACEHOLDERS === "enforce";
}

export function assertRepoPostsAllowed(env: NodeJS.ProcessEnv = process.env) {
  if (!repoPlaceholderGuardActive(env)) return;
  const hits = repoPlaceholderFiles();
  if (hits.length === 0) return;
  throw new Error(
    `content/repo-posts still contains a [needs Tareq placeholder in ${hits.join(", ")}. Fill or remove it before production.`,
  );
}
