import type { MetadataRoute } from "next";
import { localizePath } from "./locale";
import { postCanonicalPath, postLanguage } from "./post-locale";
import { absoluteUrl } from "./site";

function localized(path: string, lastModified?: string): MetadataRoute.Sitemap {
  const alternates = {
    languages: {
      en: absoluteUrl(path),
      ar: absoluteUrl(localizePath(path, "ar")),
      "x-default": absoluteUrl(path),
    },
  };
  const shared = lastModified ? { lastModified, alternates } : { alternates };
  return [
    { url: absoluteUrl(path), ...shared },
    { url: absoluteUrl(localizePath(path, "ar")), ...shared },
  ];
}

export function postHreflangLanguages(
  post: { slug: string; lang: string },
  posts: { slug: string; lang: string }[] = [post],
) {
  const language = postLanguage(post.lang);
  const self = absoluteUrl(postCanonicalPath(post.slug, post.lang));
  const pair = posts.find((item) => item.slug === post.slug && postLanguage(item.lang) !== language);
  if (!pair) {
    return { [language]: self, "x-default": self };
  }
  const english = language === "en" ? post : pair;
  const arabic = language === "ar" ? post : pair;
  const en = absoluteUrl(postCanonicalPath(english.slug, english.lang));
  const ar = absoluteUrl(postCanonicalPath(arabic.slug, arabic.lang));
  return { en, ar, "x-default": en };
}

export function postSitemapEntry(
  post: { slug: string; date: string; lang: string },
  posts: { slug: string; lang: string }[] = [post],
): MetadataRoute.Sitemap[number] {
  const url = absoluteUrl(postCanonicalPath(post.slug, post.lang));
  return {
    url,
    lastModified: post.date,
    alternates: {
      languages: postHreflangLanguages(post, posts),
    },
  };
}

export function buildSitemap(posts: { slug: string; date: string; lang: string }[]): MetadataRoute.Sitemap {
  return [
    ...localized("/"),
    ...localized("/for-you"),
    ...localized("/business"),
    ...localized("/posts"),
    ...posts.map((post) => postSitemapEntry(post, posts)),
    ...localized("/contact"),
    ...localized("/privacy"),
  ];
}
