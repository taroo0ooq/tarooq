import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { importPostBody, loadMdxPosts, missingTopicColumn, postFromMdx, renderSeedSql } from "./mdx-import.ts";

describe("content import", () => {
  it("seeds every bundled post without copying image bytes", () => {
    const posts = loadMdxPosts();
    const slugs = posts.map((post) => post.slug).sort();
    assert.deepEqual(slugs, ["2026-10-20-kubernetes-isnt-cloud", "2026-10-21-syrias-digital-systems"]);
    const kubernetes = posts.find((post) => post.slug.startsWith("2026-10-20"));
    const syria = posts.find((post) => post.slug.startsWith("2026-10-21"));
    assert.equal(kubernetes?.lang, "ar");
    assert.equal(kubernetes?.cover_path, "/posts/2026-10-20-kubernetes-isnt-cloud.png");
    assert.equal(kubernetes?.linkedin_urn, "urn:li:share:7518440656445267968");
    assert.equal(syria?.lang, "en");
    assert.equal(syria?.cover_path, "/posts/syrias-digital-systems.png");
    assert.equal(syria?.linkedin_status, "posted");
    const seed = readFileSync("supabase/migrations/20261021120100_posts_seed.sql", "utf8");
    const rendered = renderSeedSql(posts);
    for (const slug of slugs) assert.match(seed, new RegExp(slug));
    assert.match(seed, /on conflict \(slug\) do nothing/);
    assert.match(seed, /on conflict \(post_id\) do nothing/);
    assert.equal(seed.includes("base64"), false);
    assert.match(rendered, /\/posts\/syrias-digital-systems\.png/);
    assert.match(readFileSync("supabase/migrations/20261021120000_posts.sql", "utf8"), /posts_public_read/);
    assert.match(readFileSync("supabase/migrations/20261021120000_posts.sql", "utf8"), /post-images/);
    const topicsSql = readFileSync("supabase/migrations/20261231120000_posts_topics.sql", "utf8");
    const backfillSql = readFileSync("supabase/migrations/20261231120100_posts_topics_backfill.sql", "utf8");
    const rollbackSql = readFileSync("supabase/rollback/posts_topics.sql", "utf8");
    assert.match(topicsSql, /^begin;/m);
    assert.match(topicsSql, /notify pgrst, 'reload schema'/);
    assert.match(backfillSql, /and topic is null and secondary_topic is null/);
    assert.match(rollbackSql, /drop column if exists topic/);
    assert.equal("topic" in (kubernetes ?? {}), false);
    assert.equal("topic" in importPostBody(syria!), false);
  });

  it("keeps allowlisted frontmatter topics and rejects a value outside the list", () => {
    const tagged = postFromMdx("2026-10-20-kubernetes-isnt-cloud", `---
title: Kubernetes
date: 2026-10-20
topic: talent
secondaryTopic: cloud
---
Body
`);
    assert.equal(tagged?.topic, "talent");
    assert.equal(tagged?.secondary_topic, "cloud");
    assert.deepEqual(importPostBody(tagged!).topic, "talent");
    assert.throws(
      () => postFromMdx("bad-topic", `---
title: Bad
date: 2026-10-20
topic: platforms
---
Body
`),
      /must be one of/,
    );
    assert.equal(missingTopicColumn(400, "Could not find the 'topic' column of 'posts' in the schema cache PGRST204"), true);
    assert.equal(missingTopicColumn(400, "violates check constraint posts_topic_check"), false);
  });

  it("removes GitHub commit publishing and the LinkedIn workflow", () => {
    assert.equal(existsSync(".github/workflows/publish-linkedin.yml"), false);
    assert.equal(existsSync(".github/workflows/linkedin-token-reminder.yml"), false);
    assert.equal(existsSync("scripts/publish-linkedin.mjs"), false);
    assert.equal(existsSync("scripts/commit-dispatch.mjs"), false);
    assert.equal(existsSync("scripts/token-reminder.mjs"), false);
    assert.equal(existsSync("lib/github-contents.ts"), false);
    assert.equal(existsSync("lib/verified-git.ts"), false);
    const source = readFileSync("lib/posts-http.ts", "utf8") + readFileSync("lib/owner-actions.ts", "utf8");
    assert.equal(source.includes("GITHUB_CONTENTS_TOKEN"), false);
    assert.equal(source.includes("github.com"), false);
  });
});
