import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { getPosts } from "./posts.ts";
import { pillarForSlug } from "./pillars.ts";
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

const repoDir = path.join(process.cwd(), "content/repo-posts");

describe("repo posts", () => {
  it("checks each repo post on its own, without a fixed set or placeholder count", () => {
    const names = readdirSync(repoDir).filter((name) => name.endsWith(".md")).sort();
    assert.equal(names.length > 0, true);
    const loaded = getRepoPosts();
    for (const name of names) {
      const match = /^(.+)\.(en|ar)\.md$/.exec(name);
      assert.ok(match, name);
      const slug = match[1];
      const lang = match[2];
      const post = loaded.find((item) => item.slug === slug && item.lang === lang);
      assert.ok(post, name);
      assert.equal(post.linkedinStatus, "hold");
      assert.equal(post.html.includes("FAQPage"), false);
      assert.equal(post.html.includes("<h1>"), false);
      const raw = readFileSync(path.join(repoDir, name), "utf8");
      assert.equal(/[\u2014\u2013\u201C\u201D\u2018\u2019]/.test(raw), false);
      const pillar = pillarForSlug(slug);
      assert.equal(pillar === null || ["platforms", "regional", "ai", "talent"].includes(pillar), true);
    }
    const placeholders = repoPlaceholderFiles();
    for (const name of placeholders) assert.equal(names.includes(name), true);
    const merged = mergeRepoPosts(getPosts(), loaded);
    for (const post of loaded) {
      assert.equal(merged.some((item) => item.slug === post.slug && item.lang === post.lang), true);
    }
  });

  it("keeps the production placeholder guard independent of how many markers remain", () => {
    assert.equal(repoPlaceholderGuardActive({ VERCEL_ENV: "preview" }), false);
    assert.equal(repoPlaceholderGuardActive({}), false);
    assert.equal(repoPlaceholderGuardActive({ VERCEL_ENV: "production" }), true);
    assert.equal(repoPlaceholderGuardActive({ VERCEL_ENV: "production", REPO_POST_PLACEHOLDERS: "allow" }), true);
    assert.equal(repoPlaceholderGuardActive({ REPO_POST_PLACEHOLDERS: "allow" }), false);
    assert.doesNotThrow(() => assertRepoPostsAllowed({ VERCEL_ENV: "preview" }));
    if (repoPlaceholderFiles().length > 0) {
      assert.throws(() => assertRepoPostsAllowed({ VERCEL_ENV: "production" }), /\[needs Tareq/);
    } else {
      assert.doesNotThrow(() => assertRepoPostsAllowed({ VERCEL_ENV: "production" }));
    }
    assert.equal(hasTareqPlaceholder("[Needs Tareq: a scene]"), true);
    assert.equal(hasTareqPlaceholder("[Tareq Alghazzi](https://alghazzi.org)"), false);
    assert.equal(hasTareqPlaceholder("needs Tareq without a bracket"), false);
  });

  it("uses the Riyadh calendar for listing and does not treat the current files as a fixed count", () => {
    const before = new Date("2026-12-06T20:59:00Z");
    const onDay = new Date("2026-12-06T21:00:00Z");
    assert.deepEqual(riyadhCalendarDay(before), { year: 2026, month: 12, day: 6 });
    assert.deepEqual(riyadhCalendarDay(onDay), { year: 2026, month: 12, day: 7 });
    assert.equal(repoPostListed({ date: "2026-12-07" }, { VERCEL_ENV: "production" }, before), false);
    assert.equal(repoPostListed({ date: "2026-12-07" }, { VERCEL_ENV: "production" }, onDay), true);
    assert.equal(repoPostListed({ date: "2026-12-07" }, { VERCEL_ENV: "preview" }, before), true);
    assert.equal(repoPostDateWarning("example.en.md", "2026-12-07"), null);
    assert.match(repoPostDateWarning("example.en.md", "2026-13-01") ?? "", /invalid date/);
    assert.equal(repoPostIsDraft(undefined), false);
    assert.equal(repoPostIsDraft("yes"), true);
    const preview = getRepoPosts({ env: { VERCEL_ENV: "preview" }, now: before });
    const production = getRepoPosts({ env: { VERCEL_ENV: "production" }, now: before });
    assert.equal(preview.length >= production.length, true);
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
