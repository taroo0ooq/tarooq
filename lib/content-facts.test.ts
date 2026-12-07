import assert from "node:assert/strict";
import { describe, it } from "node:test";
import * as ar from "./content.ar.ts";
import * as en from "./content.ts";

describe("Bank Albilad dates", () => {
  it("uses December 2022 to November 2025 and keeps the title", () => {
    const english = en.roles.find((role) => role.id === "albilad");
    const arabic = ar.roles.find((role) => role.id === "albilad");
    assert.ok(english);
    assert.ok(arabic);
    assert.equal(english.title, "Lead Cloud Architect");
    assert.equal(english.start, "December 2022");
    assert.equal(english.end, "November 2025");
    assert.equal(english.span, "December 2022 — November 2025");
    assert.equal(arabic.title, "المعماري الرئيسي للسحابة");
    assert.equal(arabic.start, "ديسمبر 2022");
    assert.equal(arabic.end, "نوفمبر 2025");
    assert.equal(arabic.span, "ديسمبر 2022 — نوفمبر 2025");
    assert.equal(en.about.some((line) => line.includes("June 2022") || line.includes("February 2026")), false);
    assert.equal(ar.about.some((line) => line.includes("يونيو 2022") || line.includes("فبراير 2026")), false);
  });
});

describe("certifications", () => {
  it("drops the undated-cv note and keeps official badges off personal Credly links", () => {
    assert.equal("certsNote" in en.ui.home, false);
    assert.equal("certsNote" in ar.ui.home, false);
    assert.equal(JSON.stringify(en.ui).includes("Named as earned on the CV"), false);
    assert.equal(JSON.stringify(ar.ui).includes("مذكورة كما وردت في السيرة"), false);
    const names = en.certifications.map((item) => item.name);
    assert.deepEqual(names, ar.certifications.map((item) => item.name));
    const badged = en.certifications.filter((item) => item.image);
    assert.deepEqual(badged.map((item) => item.name), [
      "Microsoft Certified: Azure Security Engineer Associate",
      "AZ-300 Microsoft Azure Architect Technologies",
      "AWS Certified Solutions Architect – Associate",
    ]);
    for (const item of badged) {
      assert.equal(item.href?.includes("credly.com/badges/"), false);
      assert.equal(item.image, ar.certifications.find((other) => other.name === item.name)?.image);
      assert.equal(item.href, ar.certifications.find((other) => other.name === item.name)?.href);
    }
    assert.equal(en.certifications.find((item) => item.name.startsWith("Microsoft Certified: Azure Security"))?.alt?.endsWith("badge"), true);
    assert.equal(ar.certifications.find((item) => item.name.startsWith("Microsoft Certified: Azure Security"))?.alt?.startsWith("شارة "), true);
    assert.equal(en.certifications.every((item) => item.image && item.href && item.alt), true);
    const bundled = JSON.stringify({ en: en.certifications, ar: ar.certifications, enHome: en.ui.home, arHome: ar.ui.home });
    assert.equal(bundled.includes("Private Cloud"), false);
    assert.equal(bundled.includes("MCPS"), false);
  });
});

describe("Business practice", () => {
  it("frames an independent practice and keeps the employer off this page", () => {
    assert.equal(en.profile.availability, "My own practice is on the Business page.");
    assert.equal(ar.profile.availability, "ممارستي الخاصة موضحة في صفحة الأعمال.");
    assert.equal(en.businessPage.title, "Cloud, AI and security, assessed before they're built.");
    assert.equal(en.businessPage.subline, "I start with the gaps, then I design the architecture and the controls. I stay with the design while a trusted partner builds it.");
    assert.equal(ar.businessPage.title, "Cloud وAI والأمن، بيتقيّموا قبل ما ينبنوا.");
    assert.equal(ar.businessPage.subline, "ببلّش بالنواقص، بعدين بصمّم الهندسة والضوابط. بضلّ مع التصميم وشريك موثوق بيتولّى البناء.");
    assert.equal(en.ui.meta.businessTitle, "Cloud, AI and Security Advisory for Regulated MENA | Tareq Al-Ghazzi");
    assert.equal(ar.ui.meta.businessTitle, "استشارات cloud وAI والأمن للمؤسسات الخاضعة للتنظيم | طارق الغزي");
    assert.match(en.businessPage.metaDescription, /Independent assessment, architecture and design authority/);
    assert.match(ar.businessPage.metaDescription, /تقييم مستقل وهندسة/);
    assert.equal(en.offers.length, 8);
    assert.deepEqual(en.offers.map((offer) => offer.id), ar.offers.map((offer) => offer.id));
    assert.deepEqual(
      en.offers.map((offer) => offer.id),
      ["assessment", "security", "ai", "architecture", "migration", "finops", "diligence", "advisory"],
    );
    assert.match(JSON.stringify(en.offers), /SAMA, NCA and SDAIA/);
    assert.match(JSON.stringify(en.offers), /This is not a certification, an official audit or legal advice/);
    assert.match(JSON.stringify(ar.offers), /هاد مو شهادة، ومو تدقيق رسمي، ومو استشارة قانونية/);
    assert.match(JSON.stringify(en.offers), /November 2026/);
    assert.match(JSON.stringify(en.offers), /Q1 2027/);
    assert.equal(en.topics.some((topic) => topic.id === "strategy" || topic.id === "resilience" || topic.id === "landing"), false);
    assert.equal(en.businessPage.posts.length, 3);
    const page = JSON.stringify({
      en: { businessPage: en.businessPage, offers: en.offers, topics: en.topics, business: en.ui.business, title: en.ui.meta.businessTitle, description: en.businessPage.metaDescription },
      ar: { businessPage: ar.businessPage, offers: ar.offers, topics: ar.topics, business: ar.ui.business, title: ar.ui.meta.businessTitle, description: ar.businessPage.metaDescription },
    });
    assert.equal(page.includes("Mobiz"), false);
    assert.equal(page.includes("\u2014"), false);
    assert.equal(page.includes("\u2013"), false);
    assert.equal(page.includes("contact@alghazzi.org"), false);
    assert.equal(page.includes("أزور"), false);
    assert.equal(page.includes("FAQ"), false);
    assert.equal(/\blive\b/i.test(page), false);
    assert.equal(/\bGA\b/.test(page), false);
    const bundled = JSON.stringify({ en, ar });
    for (const phrase of ["doesn't endorse", "does not endorse", "names no Mobiz", "I'll say if the work is mine", "لا يتبن"]) {
      assert.equal(bundled.includes(phrase), false, phrase);
    }
  });
});

describe("hero", () => {
  it("uses the approved positioning, the regulated line, and the six sectors", () => {
    assert.equal(en.ui.home.positioning, "Head of Cloud Services, MENA. Cloud platforms that survive reality.");
    assert.equal(en.ui.home.regulated, "I work with regulated organizations across the GCC and MENA.");
    assert.equal(
      en.ui.home.sectors,
      "Banking and financial services; government and public sector; telecom; energy and oil & gas; tourism and hospitality; large and giga enterprises.",
    );
    assert.equal(en.ui.home.postsCta, "Read the posts");
    assert.equal(en.ui.home.contactCta, "Start a conversation");
    assert.equal(ar.ui.home.positioning, "أبني منصات سحابية تصمد في الواقع.");
    assert.equal(ar.ui.home.regulated, "أعمل مع مؤسسات خاضعة للتنظيم في الخليج والشرق الأوسط وشمال أفريقيا.");
    assert.equal(
      ar.ui.home.sectors,
      "المصارف والخدمات المالية؛ الحكومة والقطاع العام؛ الاتصالات؛ الطاقة والنفط والغاز؛ السياحة والضيافة؛ المؤسسات الكبرى ومشاريع الجيجا.",
    );
    assert.equal(ar.ui.home.postsCta, "اقرأ المقالات");
    assert.equal(ar.ui.home.contactCta, "ابدأ المحادثة");
    for (const line of [en.ui.home.positioning, en.ui.home.regulated, en.ui.home.sectors, ar.ui.home.positioning, ar.ui.home.regulated, ar.ui.home.sectors]) {
      assert.equal(line.includes("—"), false);
      assert.equal(line.includes("–"), false);
    }
  });
});