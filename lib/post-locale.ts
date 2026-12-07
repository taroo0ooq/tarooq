import { localizePath, type Locale } from "./locale";

export function postLanguage(lang: string): Locale {
  return lang === "ar" ? "ar" : "en";
}

export function postCanonicalPath(slug: string, lang: string) {
  return localizePath(`/posts/${slug}`, postLanguage(lang));
}

export function postRedirectPath(slug: string, lang: string, requested: Locale) {
  const canonical = postCanonicalPath(slug, lang);
  const current = localizePath(`/posts/${slug}`, requested);
  return canonical === current ? null : canonical;
}

/** Prefer the post written for this route. A slug that exists in only one language still returns that post. */
export function pickPostForLocale<T extends { slug: string; lang: string }>(posts: T[], slug: string, locale?: Locale) {
  const matches = posts.filter((post) => post.slug === slug);
  if (locale) {
    const preferred = matches.find((post) => postLanguage(post.lang) === locale);
    if (preferred) return preferred;
  }
  return matches[0] ?? null;
}
