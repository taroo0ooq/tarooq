import { pillars } from "./content";
import { getCopy } from "./copy";
import { localizePath, type Locale } from "./locale";
import { personId, websiteId } from "./person-schema";
import { pillarForSlug } from "./pillars";
import { absoluteImageUrl } from "./post-image";
import { postCanonicalPath } from "./post-locale";
import { absoluteUrl } from "./site";

const fallbackAbout = "Cloud platforms";

export function postAbout(post: { slug: string; tag?: string }) {
  const tag = post.tag?.trim();
  if (tag) return tag;
  const pillarId = pillarForSlug(post.slug);
  if (!pillarId) return fallbackAbout;
  return pillars.find((item) => item.id === pillarId)?.label ?? fallbackAbout;
}

export type Crumb = { name: string; path: string };

/**
 * JSON-LD for a script tag. `<` is `\u003c` so a title cannot close the element.
 * `>`, `&`, and line separators are escaped the same way.
 */
export function jsonLdScript(data: object) {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

export function breadcrumbList(items: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

const pagePath = {
  posts: "/posts",
  business: "/business",
  contact: "/contact",
  "for-you": "/for-you",
} as const;

export function pageBreadcrumbs(
  locale: Locale,
  page: keyof typeof pagePath,
  names: { home: string; current: string },
  extra?: Crumb,
) {
  const items: Crumb[] = [
    { name: names.home, path: localizePath("/", locale) },
    { name: names.current, path: localizePath(pagePath[page], locale) },
  ];
  if (extra) items.push(extra);
  return breadcrumbList(items);
}

export function businessPageLd(locale: Locale) {
  const copy = getCopy(locale);
  const arabic = locale === "ar";
  const path = localizePath("/business", locale);
  const url = absoluteUrl(path);
  const crumbs = pageBreadcrumbs(locale, "business", {
    home: copy.ui.nav.home,
    current: copy.ui.nav.business,
  });
  const { "@context": _context, ...crumbList } = crumbs;
  const service = {
    "@type": "ProfessionalService",
    "@id": `${url}#service`,
    name: arabic
      ? "طارق الغزي، استشارات مستقلة في Cloud وAI والأمن"
      : "Tareq Al-Ghazzi, independent advisory on cloud, AI and security",
    url,
    inLanguage: arabic ? "ar" : "en",
    description: copy.businessPage.metaDescription,
    provider: { "@id": personId },
    founder: { "@id": personId },
    isPartOf: { "@id": websiteId },
    serviceType: arabic
      ? ["استشارات Cloud", "استشارات AI", "استشارات الأمن", "التقييم"]
      : ["Cloud platform advisory", "Governed AI advisory", "Security advisory", "Assessment"],
    areaServed: [
      { "@type": "Country", name: "Saudi Arabia" },
      { "@type": "Place", name: "Middle East and North Africa" },
    ],
    availableLanguage: ["English", "Arabic"],
    location: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: arabic ? "الرياض" : "Riyadh",
        addressCountry: "SA",
      },
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: arabic ? "أعمال الاستشارة" : "Advisory work",
      itemListElement: copy.offers.map((offer) => ({
        "@type": "Service",
        name: offer.title,
        description: offer.summary,
        provider: { "@id": personId },
      })),
    },
  };
  return {
    "@context": "https://schema.org",
    "@graph": [service, { "@type": "Person", "@id": personId }, { "@type": "WebSite", "@id": websiteId }, crumbList],
  };
}

export function blogPostingLd(post: {
  title: string;
  description: string;
  date: string;
  lang: string;
  slug: string;
  image?: string;
  tag?: string;
  updatedAt?: string | null;
}) {
  const postLocale = post.lang === "ar" ? "ar" : "en";
  const postUrl = absoluteUrl(postCanonicalPath(post.slug, post.lang));
  const updated = post.updatedAt?.trim();
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: updated || post.date,
    inLanguage: postLocale,
    url: postUrl,
    mainEntityOfPage: postUrl,
    isPartOf: { "@id": websiteId },
    about: postAbout(post),
    author: {
      "@type": "Person",
      "@id": personId,
    },
  };
  if (post.image) {
    const image = absoluteImageUrl(post.image);
    if (image) data.image = image;
  }
  return data;
}
