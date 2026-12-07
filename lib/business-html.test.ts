import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { BusinessPage } from "../components/pages/BusinessPage.tsx";
import { BOOKING_ENABLED, resolveTopicId } from "./business.ts";
import * as ar from "./content.ar.ts";
import * as en from "./content.ts";

const email = ["contact", "@", "alghazzi.org"].join("");

function pageHtml(locale: "en" | "ar") {
  return renderToStaticMarkup(createElement(BusinessPage, { locale }));
}

describe("business page html", () => {
  it("renders both languages without the employer, an em dash, or a plain email", () => {
    for (const locale of ["en", "ar"] as const) {
      const html = pageHtml(locale);
      const copy = locale === "ar" ? ar : en;
      const visible = html.replace(/&#x27;/g, "'").replace(/&amp;/g, "&").replace(/[\u2066\u2069]/g, "");
      assert.ok(visible.includes(copy.businessPage.title), copy.businessPage.title);
      assert.equal(html.includes("Mobiz"), false);
      assert.equal(html.includes("\u2014"), false);
      assert.equal(html.includes(email), false);
      assert.equal(html.includes("mailto:"), false);
      assert.equal(html.includes("FAQPage"), false);
      assert.equal(html.includes("FAQ"), false);
      assert.equal(/\blive\b/i.test(html), false);
      assert.equal(/\bGA\b/.test(html), false);
      assert.match(html, /ProfessionalService/);
      assert.match(html, /"@type":"Service"/);
      assert.equal((html.match(/"@type":"Service"/g) ?? []).length, 8);
      if (!BOOKING_ENABLED) assert.equal(html.includes("cal.com"), false);
      if (locale === "en") {
        assert.match(html, /Start a conversation/);
        assert.match(html, /What work does this practice take on/);
        assert.match(html, /\/posts\/2026-11-05-your-landing-zone-needs-a-working-exception-path/);
      } else {
        assert.match(html, /ابدأ محادثة/);
        assert.match(html, /شو بقبل أشتغل فيه/);
        assert.equal(html.includes("أزور"), false);
        assert.equal(html.includes("/posts/2026-"), false);
      }
    }
  });

  it("keeps old topic links on the eight services", () => {
    assert.equal(resolveTopicId("strategy"), "assessment");
    assert.equal(resolveTopicId("landing"), "architecture");
    assert.equal(resolveTopicId("resilience"), "security");
    assert.equal(resolveTopicId("conversation"), "conversation");
    assert.equal(resolveTopicId(undefined), undefined);
    assert.equal(BOOKING_ENABLED, false);
  });

  it("keeps the address out of the server component sources", () => {
    for (const file of ["components/pages/BusinessPage.tsx", "components/RevealEmail.tsx", "lib/structured-data.ts", "content/llms.txt"]) {
      const source = readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
      assert.equal(source.includes(email), false, file);
    }
    const businessLine = readFileSync(new URL("../content/llms.txt", import.meta.url), "utf8")
      .split("\n")
      .find((line) => line.includes("https://alghazzi.org/business"));
    assert.ok(businessLine);
    assert.equal(businessLine.includes("Mobiz"), false);
    assert.equal(businessLine.includes("\u2014"), false);
  });
});
