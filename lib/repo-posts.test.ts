import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { localCoverSize } from "./cover-image.ts";
import { renderLlms } from "./llms-text.ts";
import { getPosts, parseFrontmatter } from "./posts.ts";
import { pillarForSlug } from "./pillars.ts";
import { pickPostForLocale, postRedirectPath } from "./post-locale.ts";
import {
  assertRepoPostsAllowed,
  getRepoPosts,
  mergeRepoPosts,
  repoPlaceholderFiles,
  repoPlaceholderGuardActive,
} from "./repo-posts.ts";
import { absoluteUrl } from "./site.ts";
import { buildSitemap, postHreflangLanguages } from "./sitemap-data.ts";
import { blogPostingLd } from "./structured-data.ts";
import { personId, websiteId } from "./person-schema.ts";

const maturity = "cloud-maturity-not-migration-volume";
const region = "before-you-move-a-workload-to-saudi-arabia-east";
const opened = "2026-12-01";

const forbidden = [
  { name: "dash or curly quote", pattern: /[\u2014\u2013\u201C\u201D\u2018\u2019]/ },
  { name: "region status wording", pattern: /\b(?:live|GA|generally available|general availability|preview|early access|launch)\b/i },
  { name: "email", pattern: /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[a-z]{2,}/ },
  { name: "off-limits phrase", pattern: /github|open to|available for|next chapter|mobiz/i },
  { name: "statistic", pattern: /[0-9]+ ?%|\$[0-9]/ },
];

describe("repo posts", () => {
  it("loads both languages, holds LinkedIn, and merges without dropping file posts", () => {
    const repo = getRepoPosts();
    assert.deepEqual(repo.map((post) => `${post.slug}:${post.lang}`), [
      `${maturity}:ar`,
      `${maturity}:en`,
      `${region}:ar`,
      `${region}:en`,
    ]);
    for (const post of repo) {
      assert.equal(post.linkedinStatus, "hold");
      assert.equal(post.linkedinUrn, "");
      assert.equal(post.linkedinUrl, "");
      assert.equal(post.linkedinText, "");
      assert.equal(post.date, opened);
      assert.equal(post.updatedAt, opened);
      assert.deepEqual(localCoverSize(post.image), { width: 1200, height: 627 });
      assert.equal(post.html.includes("<blockquote>"), post.slug === maturity);
      assert.equal(post.html.includes("FAQPage"), false);
    }

    const maturityEn = repo.find((post) => post.slug === maturity && post.lang === "en");
    const regionAr = repo.find((post) => post.slug === region && post.lang === "ar");
    assert.ok(maturityEn);
    assert.ok(regionAr);
    assert.equal(pillarForSlug(maturity), "regional");
    assert.equal(pillarForSlug(region), "platforms");
    assert.equal(maturityEn.tag, "Cloud as a regional capability");
    assert.equal(regionAr.tag, "Platforms that survive reality");
    assert.match(maturityEn.imageAlt, /^Light glossy isometric illustration of a brass balance scale\./);
    assert.match(regionAr.imageAlt, /^رسم ثلاثي الأبعاد فاتح ولامع لشاحنة صغيرة/);

    const merged = mergeRepoPosts(getPosts());
    assert.equal(merged.some((post) => post.slug === "2026-10-20-kubernetes-isnt-cloud" && post.lang === "ar"), true);
    assert.equal(merged.filter((post) => post.slug === maturity).length, 2);
    const duplicate = mergeRepoPosts(merged);
    assert.equal(duplicate.filter((post) => post.slug === maturity).length, 2);

    const kubernetes = pickPostForLocale(merged, "2026-10-20-kubernetes-isnt-cloud", "en");
    const syria = pickPostForLocale(merged, "2026-10-21-syrias-digital-systems", "ar");
    assert.ok(kubernetes);
    assert.ok(syria);
    assert.equal(postRedirectPath(kubernetes.slug, kubernetes.lang, "en"), "/ar/posts/2026-10-20-kubernetes-isnt-cloud");
    assert.equal(postRedirectPath(kubernetes.slug, kubernetes.lang, "ar"), null);
    assert.equal(postRedirectPath(syria.slug, syria.lang, "ar"), "/posts/2026-10-21-syrias-digital-systems");
    assert.equal(postRedirectPath(syria.slug, syria.lang, "en"), null);

    const maturityOnEnglish = pickPostForLocale(merged, maturity, "en");
    const maturityOnArabic = pickPostForLocale(merged, maturity, "ar");
    assert.equal(maturityOnEnglish?.lang, "en");
    assert.equal(maturityOnArabic?.lang, "ar");
    assert.equal(postRedirectPath(maturity, maturityOnEnglish!.lang, "en"), null);
    assert.equal(postRedirectPath(maturity, maturityOnArabic!.lang, "ar"), null);
    assert.equal(pickPostForLocale(merged, region, "ar")?.title.startsWith("قبل ما تنقل"), true);
  });

  it("emits en, ar, and x-default hreflang for a pair and leaves single-language posts alone", () => {
    const files = getPosts();
    const merged = mergeRepoPosts(files);
    const before = buildSitemap(files);
    const after = buildSitemap(merged);
    for (const entry of before) {
      const found = after.find((item) => item.url === entry.url);
      assert.ok(found, entry.url);
      assert.deepEqual(found, entry);
    }
    const english = merged.find((post) => post.slug === region && post.lang === "en");
    assert.ok(english);
    const languages = postHreflangLanguages(english, merged);
    assert.deepEqual(languages, {
      en: absoluteUrl(`/posts/${region}`),
      ar: absoluteUrl(`/ar/posts/${region}`),
      "x-default": absoluteUrl(`/posts/${region}`),
    });
    const entry = after.find((item) => item.url === absoluteUrl(`/ar/posts/${maturity}`));
    assert.deepEqual(entry?.alternates?.languages, {
      en: absoluteUrl(`/posts/${maturity}`),
      ar: absoluteUrl(`/ar/posts/${maturity}`),
      "x-default": absoluteUrl(`/posts/${maturity}`),
    });
    assert.equal(after.filter((item) => item.url?.includes(maturity) || item.url?.includes(region)).length, 4);

    const posting = blogPostingLd(english);
    assert.equal(posting["@type"], "BlogPosting");
    assert.deepEqual(posting.author, { "@type": "Person", "@id": personId });
    assert.deepEqual(posting.isPartOf, { "@id": websiteId });
    assert.equal(posting.inLanguage, "en");
    assert.equal(posting.datePublished, opened);
    assert.equal(posting.dateModified, opened);
    assert.equal(posting.about, "Platforms that survive reality");
    assert.equal(posting.image, absoluteUrl(`/posts/${region}-en.png`));
    assert.equal(JSON.stringify(posting).includes("FAQPage"), false);
    assert.deepEqual(
      (posting.mentions as { "@type": string; name: string }[]).map((item) => item.name),
      ["Microsoft Azure", "Azure Saudi Arabia East", "availability zones", "Azure Policy", "Microsoft Entra ID", "Azure Private Link", "Azure DNS", "Azure Site Recovery"],
    );

    const text = renderLlms(merged);
    assert.match(text, new RegExp(`\\[${english.title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\]\\(${absoluteUrl(`/posts/${region}`)}\\) \\(English\\)\\.`));
    assert.match(text, new RegExp(`${absoluteUrl(`/ar/posts/${maturity}`)}\\) \\(Arabic\\)\\.`));
    assert.equal(readFileSync(path.join(process.cwd(), "content/llms.txt"), "utf8").includes(maturity), false);
  });

  it("keeps the supplied copy free of banned wording and shows the D9 placeholder once per language", () => {
    const dir = path.join(process.cwd(), "content/repo-posts");
    const names = [
      `${maturity}.en.md`,
      `${maturity}.ar.md`,
      `${region}.en.md`,
      `${region}.ar.md`,
    ];
    for (const name of names) {
      const raw = readFileSync(path.join(dir, name), "utf8");
      const { data, body } = parseFrontmatter(raw);
      assert.equal(data.pairSlug, name.replace(/\.(en|ar)\.md$/, ""));
      assert.equal(data.linkedinStatus, "hold");
      assert.equal(data.linkedinUrn, undefined);
      for (const rule of forbidden) {
        assert.equal(rule.pattern.test(raw), false, `${name} ${rule.name}`);
      }
      assert.equal((body.match(/\[needs Tareq/g) || []).length, name.startsWith(region) ? 1 : 0);
    }
    assert.deepEqual(repoPlaceholderFiles(), [`${region}.ar.md`, `${region}.en.md`]);
    assert.equal(repoPlaceholderGuardActive({ VERCEL_ENV: "preview" }), false);
    assert.equal(repoPlaceholderGuardActive({}), false);
    assert.equal(repoPlaceholderGuardActive({ VERCEL_ENV: "production" }), true);
    assert.doesNotThrow(() => assertRepoPostsAllowed({ VERCEL_ENV: "preview" }));
    assert.throws(() => assertRepoPostsAllowed({ VERCEL_ENV: "production" }), /\[needs Tareq/);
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
      assert.equal(source.includes("repo-posts"), false, file);
      assert.equal(source.includes("content/repo-posts"), false, file);
    }
  });
});
