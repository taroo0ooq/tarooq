import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { renderMarkdown } from "./markdown";
import { comparePosts } from "./post-view";
import { parseFrontmatter, type PostMeta } from "./posts";

const repoPostsDir = path.join(process.cwd(), "content", "repo-posts");

/**
 * Case- and spacing-insensitive. Callers normalize non-breaking spaces first,
 * because this pattern only sees ordinary whitespace.
 */
const placeholderPattern = /\[\s*needs\s+tareq|\[\s*tareq\b/i;

export function hasTareqPlaceholder(text: string) {
  const normalized = text.replace(/[\u00A0\u202F]/g, " ");
  return placeholderPattern.test(normalized);
}

export function repoPostFileName(fileName: string) {
  const match = /^(.+)\.(en|ar)\.md$/.exec(fileName);
  if (!match) return null;
  return { slug: match[1], lang: match[2] };
}

/** UTC calendar day. A Riyadh build clock is fine; the comparison uses this UTC date. */
export function utcDate(now = new Date()) {
  return now.toISOString().slice(0, 10);
}

/**
 * Production hides a repo post marked `draft: true` or dated after today.
 * Preview and local builds keep it, so a draft can still be reviewed.
 */
export function repoPostListed(
  post: { date: string; draft?: string },
  env: NodeJS.ProcessEnv = process.env,
  now = new Date(),
) {
  if (env.VERCEL_ENV !== "production") return true;
  if (post.draft?.trim().toLowerCase() === "true") return false;
  return post.date <= utcDate(now);
}

function readRepoPost(fileName: string, env: NodeJS.ProcessEnv, now: Date): PostMeta | null {
  const parsedName = repoPostFileName(fileName);
  if (!parsedName) return null;
  const raw = readFileSync(path.join(repoPostsDir, fileName), "utf8");
  const { data, body } = parseFrontmatter(raw);
  if (!data.title || !data.date) return null;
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
