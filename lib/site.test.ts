import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { absoluteUrl, pageMetadata, resolveSiteUrl, siteUrl } from "./site.ts";

describe("site url", () => {
  it("defaults to the production origin", () => {
    assert.equal(resolveSiteUrl(""), "https://alghazzi.org");
    assert.equal(resolveSiteUrl("   "), "https://alghazzi.org");
    assert.equal(resolveSiteUrl("not a url"), "https://alghazzi.org");
  });

  it("drops a trailing slash, a path, and www", () => {
    assert.equal(resolveSiteUrl("https://alghazzi.org/"), "https://alghazzi.org");
    assert.equal(resolveSiteUrl("https://alghazzi.org/posts/"), "https://alghazzi.org");
    assert.equal(resolveSiteUrl("https://www.alghazzi.org"), "https://alghazzi.org");
    assert.equal(resolveSiteUrl("http://alghazzi.org"), "https://alghazzi.org");
  });

  it("honors an explicit override, including local http", () => {
    assert.equal(resolveSiteUrl("https://example.com/"), "https://example.com");
    assert.equal(resolveSiteUrl("http://localhost:3000"), "http://localhost:3000");
  });

  it("builds page urls without a trailing slash", () => {
    const base = "https://alghazzi.org";
    assert.equal(absoluteUrl("/", base), base);
    assert.equal(absoluteUrl("", base), base);
    assert.equal(absoluteUrl("/posts/hello/", base), `${base}/posts/hello`);
    assert.equal(absoluteUrl("contact", base), `${base}/contact`);
    const supabase = "https://edbgctmcyinzrectewel.supabase.co/storage/v1/object/public/post-images/a.png";
    assert.equal(absoluteUrl(supabase, base), supabase);
  });

  it("uses the resolved origin as the shared constant", () => {
    assert.equal(siteUrl, resolveSiteUrl());
  });

  it("sets a canonical, share title, and image for a page", () => {
    const metadata = pageMetadata("/posts/example", {
      title: "Example",
      description: "A note",
      openGraph: { type: "article", publishedTime: "2026-10-12" },
    });
    assert.equal(metadata.alternates && "canonical" in metadata.alternates ? metadata.alternates.canonical : "", "https://alghazzi.org/posts/example");
    assert.equal(metadata.openGraph?.url, "https://alghazzi.org/posts/example");
    assert.equal(metadata.openGraph && "type" in metadata.openGraph ? metadata.openGraph.type : "", "article");
    assert.equal(metadata.openGraph?.title, "Example — Tareq Al-Ghazzi");
    const images = metadata.openGraph?.images;
    const image = Array.isArray(images) ? images[0] : images;
    assert.equal(image && typeof image === "object" && "url" in image ? image.url : "", "/opengraph-image");
  });

  it("lets a page replace the share image", () => {
    const metadata = pageMetadata("/posts/example", {
      title: "Example",
      description: "A note",
      openGraph: {
        type: "article",
        images: [{ url: "/posts/example.png", alt: "Diagram" }],
      },
      twitter: { images: ["/posts/example.png"] },
    });
    const images = metadata.openGraph?.images;
    const image = Array.isArray(images) ? images[0] : images;
    assert.equal(image && typeof image === "object" && "url" in image ? image.url : "", "/posts/example.png");
    assert.equal(image && typeof image === "object" && "alt" in image ? image.alt : "", "Diagram");
    const twitterImages = metadata.twitter?.images;
    const twitterImage = Array.isArray(twitterImages) ? twitterImages[0] : twitterImages;
    assert.equal(twitterImage, "/posts/example.png");
  });

  it("points home and business at locale share images", async () => {
    const { shareImages } = await import("./site.ts");
    assert.equal(shareImages.homeEn.url, "/og/home-en-v1.png");
    assert.equal(shareImages.homeAr.alt.includes("طارق الغزي"), true);
    assert.equal(shareImages.businessEn.width, 1200);
    assert.equal(shareImages.businessAr.height, 630);
  });

  it("keeps the home share title, locale, and profile type in English and Arabic", async () => {
    const { homeMetadata, shareImages } = await import("./site.ts");
    const en = homeMetadata(
      "en",
      "Tareq Al-Ghazzi — Head of Cloud Services, MENA",
      "Tareq Al-Ghazzi — I build cloud platforms that actually survive reality",
      "Tareq Al-Ghazzi, Head of Cloud Services, MENA.",
    );
    const ar = homeMetadata(
      "ar",
      "طارق الغزي — رئيس خدمات السحابة، الشرق الأوسط وشمال أفريقيا",
      "طارق الغزي — أبني منصات سحابية تصمد في الواقع",
      "طارق الغزي، رئيس خدمات السحابة في الشرق الأوسط وشمال أفريقيا.",
    );
    assert.deepEqual(en.title, { absolute: "Tareq Al-Ghazzi — Head of Cloud Services, MENA" });
    assert.equal(en.openGraph?.title, "Tareq Al-Ghazzi — I build cloud platforms that actually survive reality");
    assert.equal(en.openGraph && "locale" in en.openGraph ? en.openGraph.locale : "", "en_US");
    assert.equal(en.openGraph && "type" in en.openGraph ? en.openGraph.type : "", "profile");
    assert.equal(en.openGraph?.url, "https://alghazzi.org");
    assert.equal(en.openGraph?.siteName, "Tareq Al-Ghazzi");
    assert.deepEqual(en.openGraph && "alternateLocale" in en.openGraph ? en.openGraph.alternateLocale : [], ["ar_SA"]);
    assert.equal(en.twitter?.title, "Tareq Al-Ghazzi — I build cloud platforms that actually survive reality");
    const enImages = en.openGraph?.images;
    const enImage = Array.isArray(enImages) ? enImages[0] : enImages;
    assert.equal(enImage && typeof enImage === "object" && "url" in enImage ? enImage.url : "", shareImages.homeEn.url);

    assert.deepEqual(ar.title, { absolute: "طارق الغزي — رئيس خدمات السحابة، الشرق الأوسط وشمال أفريقيا" });
    assert.equal(ar.openGraph?.title, "طارق الغزي — أبني منصات سحابية تصمد في الواقع");
    assert.equal(ar.openGraph && "locale" in ar.openGraph ? ar.openGraph.locale : "", "ar_SA");
    assert.equal(ar.openGraph && "type" in ar.openGraph ? ar.openGraph.type : "", "profile");
    assert.equal(ar.openGraph?.url, "https://alghazzi.org/ar");
    assert.equal(ar.openGraph?.siteName, "طارق الغزي");
    assert.deepEqual(ar.openGraph && "alternateLocale" in ar.openGraph ? ar.openGraph.alternateLocale : [], ["en_US"]);
    assert.equal(ar.twitter?.title, "طارق الغزي — أبني منصات سحابية تصمد في الواقع");
    const arImages = ar.openGraph?.images;
    const arImage = Array.isArray(arImages) ? arImages[0] : arImages;
    assert.equal(arImage && typeof arImage === "object" && "url" in arImage ? arImage.url : "", shareImages.homeAr.url);
  });
});
