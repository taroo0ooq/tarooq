import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { renderMarkdown } from "./markdown";
import { comparePosts } from "./post-view";
import { parseFrontmatter, type PostMeta } from "./posts";

const repoPostsDir = path.join(process.cwd(), "content", "repo-posts");
const placeholderPattern = /\[needs Tareq|\[TAREQ/;

export function repoPostFileName(fileName: string) {
  const match = /^(.+)\.(en|ar)\.md$/.exec(fileName);
  if (!match) return null;
  return { slug: match[1], lang: match[2] };
}

function readRepoPost(fileName: string): PostMeta | null {
  const parsedName = repoPostFileName(fileName);
  if (!parsedName) return null;
  const raw = readFileSync(path.join(repoPostsDir, fileName), "utf8");
  const { data, body } = parseFrontmatter(raw);
  if (!data.title || !data.date) return null;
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

export function getRepoPosts() {
  let names: string[] = [];
  try {
    names = readdirSync(repoPostsDir);
  } catch {
    return [];
  }
  return names
    .map(readRepoPost)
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
    .filter((name) => placeholderPattern.test(readFileSync(path.join(repoPostsDir, name), "utf8")))
    .sort();
}

/**
 * Production builds refuse an unfilled `[needs Tareq` line.
 * Preview deploys (and local checks, where VERCEL_ENV is unset) keep the line visible for review.
 */
export function repoPlaceholderGuardActive(env: NodeJS.ProcessEnv = process.env) {
  if (env.VERCEL_ENV === "preview") return false;
  if (env.REPO_POST_PLACEHOLDERS === "allow") return false;
  return env.VERCEL_ENV === "production" || env.REPO_POST_PLACEHOLDERS === "enforce";
}

export function assertRepoPostsAllowed(env: NodeJS.ProcessEnv = process.env) {
  if (!repoPlaceholderGuardActive(env)) return;
  const hits = repoPlaceholderFiles();
  if (hits.length === 0) return;
  throw new Error(
    `content/repo-posts still contains a [needs Tareq placeholder in ${hits.join(", ")}. Fill or remove it before production.`,
  );
}
