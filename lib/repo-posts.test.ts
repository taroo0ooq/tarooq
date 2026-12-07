import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { renderLlms } from "./llms-text.ts";
import { getPosts, parseFrontmatter } from "./posts.ts";
import { pillarForSlug } from "./pillars.ts";
import { pickPostForLocale } from "./post-locale.ts";
import { personId, websiteId } from "./person-schema.ts";
import {
  assertRepoPostsAllowed,
  getRepoPosts,
  hasTareqPlaceholder,
  mergeRepoPosts,
  repoPlaceholderFiles,
  repoPlaceholderGuardActive,
  repoPostDateWarning,
  repoPostIsDraft,
  repoPostListed,
  riyadhCalendarDay,
} from "./repo-posts.ts";
import { absoluteUrl } from "./site.ts";
import { buildSitemap, postHreflangLanguages } from "./sitemap-data.ts";
import { blogPostingLd } from "./structured-data.ts";

const slug = "sdaia-ai-ethics-badge-evidence-pack";
const opened = "2026-12-07";
const names = [`${slug}.ar.md`, `${slug}.en.md`];

describe("repo posts", () => {
  it("loads the English and Arabic pair and keeps file posts", () => {
    const repo = getRepoPosts();
    assert.deepEqual(
      repo.map((post) => `${post.slug}:${post.lang}`),
      [`${slug}:ar`, `${slug}:en`],
    );
    for (const post of repo) {
      assert.equal(post.linkedinStatus, "hold");
      assert.equal(post.linkedinUrn, "");
      assert.equal(post.linkedinUrl, "");
      assert.equal(post.linkedinText, "");
      assert.equal(post.date, opened);
      assert.equal(post.updatedAt, opened);
      assert.equal(post.image, "");
      assert.equal(post.html.includes("FAQPage"), false);
      assert.equal(post.html.includes("<h1>"), false);
    }
    assert.equal(pillarForSlug(slug), "ai");

    const english = repo.find((post) => post.lang === "en");
    const arabic = repo.find((post) => post.lang === "ar");
    assert.ok(english);
    assert.ok(arabic);
    assert.equal(english.tag, "SDAIA AI ethics badge");
    assert.match(english.html, /AI Ethics Seal/);
    assert.equal(english.html.split("Nusuk AI").length - 1, 1);
    assert.match(english.html, /working exception path/);
    assert.match(english.html, /landing zone versus subscription/);
    assert.match(english.html, /AI pilot note/);
    assert.doesNotMatch(arabic.html, /alghazzi\.org\/posts\//);
    assert.match(arabic.html, /نسك/);
    assert.match(arabic.html, /AI Ethics Seal/);
    assert.equal(arabic.html.split("نسك").length - 1, 1);

    const merged = mergeRepoPosts(getPosts());
    assert.equal(merged.some((post) => post.slug === "2026-10-20-kubernetes-isnt-cloud"), true);
    assert.equal(pickPostForLocale(merged, slug, "en")?.lang, "en");
    assert.equal(pickPostForLocale(merged, slug, "ar")?.lang, "ar");

    const languages = postHreflangLanguages(english, merged);
    assert.deepEqual(languages, {
      en: absoluteUrl(`/posts/${slug}`),
      ar: absoluteUrl(`/ar/posts/${slug}`),
      "x-default": absoluteUrl(`/posts/${slug}`),
    });
    const sitemap = buildSitemap(merged);
    const entry = sitemap.find((item) => item.url === absoluteUrl(`/ar/posts/${slug}`));
    assert.deepEqual(entry?.alternates?.languages, languages);

    const posting = blogPostingLd(english);
    assert.equal(posting["@type"], "BlogPosting");
    assert.deepEqual(posting.author, { "@type": "Person", "@id": personId });
    assert.deepEqual(posting.isPartOf, { "@id": websiteId });
    assert.equal(posting.inLanguage, "en");
    assert.equal(posting.datePublished, opened);
    assert.equal(posting.dateModified, opened);
    assert.equal(posting.about, "SDAIA AI ethics badge");
    assert.equal(JSON.stringify(posting).includes("FAQPage"), false);
    assert.deepEqual(
      (posting.mentions as { name: string }[]).map((item) => item.name),
      ["Saudi Data and AI Authority (SDAIA)", "Ministry of Hajj and Umrah", "Nusuk AI"],
    );
    const text = renderLlms(merged);
    assert.match(text, new RegExp(`${absoluteUrl(`/posts/${slug}`)}\\) \\(English\\)\\.`));
    assert.match(text, new RegExp(`${absoluteUrl(`/ar/posts/${slug}`)}\\) \\(Arabic\\)\\.`));
  });

  it("keeps one labelled placeholder and refuses it in production", () => {
    const dir = path.join(process.cwd(), "content/repo-posts");
    for (const name of names) {
      const raw = readFileSync(path.join(dir, name), "utf8");
      const { data, body } = parseFrontmatter(raw);
      assert.equal(data.date, opened);
      assert.equal(data.updatedAt, opened);
      assert.equal(data.pillar, "ai");
      assert.equal(data.linkedinStatus, "hold");
      assert.equal(data.title.length > 0, true);
      assert.equal(data.description.length > 0, true);
      assert.equal(data.seoDescription.length > 0, true);
      assert.equal(data.mentions?.includes("Saudi Data and AI Authority (SDAIA)"), true);
      assert.equal(/[\u2014\u2013\u201C\u201D\u2018\u2019]/.test(raw), false);
      assert.equal((body.match(/\[needs Tareq/g) || []).length, 1);
      for (const line of raw.split("\n")) {
        if (line.startsWith("#")) assert.equal(/label/i.test(line), false);
      }
    }
    assert.deepEqual(repoPlaceholderFiles(), names);
    assert.equal(repoPlaceholderGuardActive({ VERCEL_ENV: "preview" }), false);
    assert.equal(repoPlaceholderGuardActive({}), false);
    assert.equal(repoPlaceholderGuardActive({ VERCEL_ENV: "production" }), true);
    assert.equal(repoPlaceholderGuardActive({ VERCEL_ENV: "production", REPO_POST_PLACEHOLDERS: "allow" }), true);
    assert.equal(repoPlaceholderGuardActive({ REPO_POST_PLACEHOLDERS: "allow" }), false);
    assert.doesNotThrow(() => assertRepoPostsAllowed({ VERCEL_ENV: "preview" }));
    assert.throws(() => assertRepoPostsAllowed({ VERCEL_ENV: "production" }), /\[needs Tareq/);
    assert.equal(hasTareqPlaceholder("[Needs Tareq: a scene]"), true);
    assert.equal(hasTareqPlaceholder("[Tareq Alghazzi](https://alghazzi.org)"), false);
    assert.equal(hasTareqPlaceholder("needs Tareq without a bracket"), false);
  });

  it("hides a future date in production and keeps it on preview", () => {
    const before = new Date("2026-12-06T20:59:00Z");
    const onDay = new Date("2026-12-06T21:00:00Z");
    assert.deepEqual(riyadhCalendarDay(before), { year: 2026, month: 12, day: 6 });
    assert.deepEqual(riyadhCalendarDay(onDay), { year: 2026, month: 12, day: 7 });
    assert.equal(repoPostListed({ date: opened }, { VERCEL_ENV: "production" }, before), false);
    assert.equal(repoPostListed({ date: opened }, { VERCEL_ENV: "production" }, onDay), true);
    assert.equal(repoPostListed({ date: opened }, { VERCEL_ENV: "preview" }, before), true);
    assert.equal(repoPostDateWarning("example.en.md", opened), null);
    assert.match(repoPostDateWarning("example.en.md", "2026-13-01") ?? "", /invalid date/);
    assert.equal(repoPostIsDraft(undefined), false);
    assert.equal(repoPostIsDraft("yes"), true);
    assert.equal(getRepoPosts({ env: { VERCEL_ENV: "production" }, now: before }).length, 0);
    assert.equal(getRepoPosts({ env: { VERCEL_ENV: "preview" }, now: before }).length, 2);
    const hidden = mergeRepoPosts(getPosts(), getRepoPosts({ env: { VERCEL_ENV: "production" }, now: before }));
    assert.equal(hidden.some((post) => post.slug === slug), false);
    assert.equal(buildSitemap(hidden).some((entry) => entry.url?.includes(slug)), false);
    assert.equal(renderLlms(hidden).includes(slug), false);
  });

  it("is invisible to the owner desk, the daily draft, and LinkedIn publishing", () => {
    const files = [
      "lib/owner-actions.ts",
      "lib/daily-draft.ts",
      "lib/linkedin-publish.ts",
      "lib/linkedin.ts",
      "lib/supabase-posts.ts",
      "scripts/draft-post.mjs",
      "app/(en)/api/posts/route.ts",
    ];
    for (const file of files) {
      const source = readFileSync(path.join(process.cwd(), file), "utf8");
      assert.equal(source.includes("getRepoPosts"), false, file);
      assert.equal(source.includes("content/repo-posts"), false, file);
    }
  });
});
