import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { renderLlms } from "./llms-text.ts";
import { getPosts, parseFrontmatter } from "./posts.ts";
import { pillarForSlug } from "./pillars.ts";
import { pickPostForLocale } from "./post-locale.ts";
import { personId, websiteId } from "./person-schema.ts";
import { getRepoPosts, mergeRepoPosts } from "./repo-posts.ts";
import { absoluteUrl } from "./site.ts";
import { buildSitemap, postHreflangLanguages } from "./sitemap-data.ts";
import { blogPostingLd } from "./structured-data.ts";

const slug = "sdaia-ai-ethics-badge-evidence-pack";
const opened = "2026-12-07";

describe(slug, () => {
  it("loads this language pair without depending on other repo posts", () => {
    const pair = getRepoPosts().filter((post) => post.slug === slug);
    assert.deepEqual(
      pair.map((post) => post.lang).sort(),
      ["ar", "en"],
    );
    for (const post of pair) {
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

    const english = pair.find((post) => post.lang === "en");
    const arabic = pair.find((post) => post.lang === "ar");
    assert.ok(english);
    assert.ok(arabic);
    assert.equal(english.tag, "SDAIA AI ethics badge");
    assert.match(english.html, /AI Ethics Seal/);
    assert.equal(english.html.split("Nusuk AI").length - 1, 1);
    assert.match(english.html, /Consultation Status/);
    assert.match(english.html, /Results/);
    assert.match(english.html, /03\/04\/2026 - 07\/06\/2026/);
    assert.match(english.html, /working exception path/);
    assert.match(english.html, /landing zone versus subscription/);
    assert.match(english.html, /AI pilot note/);
    assert.doesNotMatch(arabic.html, /alghazzi\.org\/posts\//);
    assert.match(arabic.html, /نسك/);
    assert.match(arabic.html, /AI Ethics Seal/);
    assert.equal(arabic.html.split("نسك").length - 1, 1);
    assert.match(arabic.html, /Consultation Status/);
    assert.match(arabic.html, /Results/);
    assert.match(arabic.html, /03\/04\/2026 - 07\/06\/2026/);
    assert.match(arabic.html, /بطريقة دورية ومستمرة/);
    assert.match(arabic.html, /خاضعة للتدخل/);

    const merged = mergeRepoPosts(getPosts());
    assert.equal(pickPostForLocale(merged, slug, "en")?.lang, "en");
    assert.equal(pickPostForLocale(merged, slug, "ar")?.lang, "ar");
    const languages = postHreflangLanguages(english, merged);
    assert.deepEqual(languages, {
      en: absoluteUrl(`/posts/${slug}`),
      ar: absoluteUrl(`/ar/posts/${slug}`),
      "x-default": absoluteUrl(`/posts/${slug}`),
    });
    const entry = buildSitemap(merged).find((item) => item.url === absoluteUrl(`/ar/posts/${slug}`));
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

  it("keeps this slug's frontmatter and hides it before its Riyadh date", () => {
    const dir = path.join(process.cwd(), "content/repo-posts");
    for (const name of [`${slug}.ar.md`, `${slug}.en.md`]) {
      const raw = readFileSync(path.join(dir, name), "utf8");
      const { data } = parseFrontmatter(raw);
      assert.equal(data.date, opened);
      assert.equal(data.updatedAt, opened);
      assert.equal(data.pillar, "ai");
      assert.equal(data.linkedinStatus, "hold");
      assert.equal(data.title.length > 0, true);
      assert.equal(data.description.length > 0, true);
      assert.equal(data.seoDescription.length > 0, true);
      assert.equal(data.mentions?.includes("Saudi Data and AI Authority (SDAIA)"), true);
      assert.equal(/[\u2014\u2013\u201C\u201D\u2018\u2019]/.test(raw), false);
      for (const line of raw.split("\n")) {
        if (line.startsWith("#")) assert.equal(/label/i.test(line), false);
      }
    }
    assert.equal(pillarForSlug(slug), "ai");
    assert.equal(pillarForSlug("cloud-maturity-not-migration-volume"), "regional");
    assert.equal(pillarForSlug("before-you-move-a-workload-to-saudi-arabia-east"), "platforms");

    const before = new Date("2026-12-06T20:59:00Z");
    const onDay = new Date("2026-12-06T21:00:00Z");
    const hidden = getRepoPosts({ env: { VERCEL_ENV: "production" }, now: before });
    const listed = getRepoPosts({ env: { VERCEL_ENV: "production" }, now: onDay });
    const preview = getRepoPosts({ env: { VERCEL_ENV: "preview" }, now: before });
    assert.equal(hidden.some((post) => post.slug === slug), false);
    assert.equal(listed.filter((post) => post.slug === slug).length, 2);
    assert.equal(preview.filter((post) => post.slug === slug).length, 2);
    const merged = mergeRepoPosts(getPosts(), hidden);
    assert.equal(buildSitemap(merged).some((entry) => entry.url?.includes(slug)), false);
    assert.equal(renderLlms(merged).includes(slug), false);
  });
});
