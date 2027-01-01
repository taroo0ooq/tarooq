import type { Metadata } from "next";
import { alternatePaths, isArabicPath, type Locale } from "./locale";
import { absoluteUrl, resolveSiteUrl, siteUrl } from "./site-url.mjs";

export { absoluteUrl, resolveSiteUrl, siteUrl };

const branding = {
  en: { siteName: "Tareq Al-Ghazzi", locale: "en_US", alternateLocale: ["ar_SA"] },
  ar: { siteName: "طارق الغزي", locale: "ar_SA", alternateLocale: ["en_US"] },
} as const;

function socialTitle(title: Metadata["title"], siteName: string) {
  if (typeof title !== "string" || title.length === 0) return undefined;
  return title.includes(siteName) ? title : `${title} — ${siteName}`;
}

export const defaultShareImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
} as const;

export const shareImages = {
  homeEn: {
    url: "/og/home-en-v1.png",
    width: 1200,
    height: 630,
    type: "image/png",
    alt: "Tareq Al-Ghazzi. Head of Cloud Services, MENA. Cloud platforms that survive reality.",
  },
  homeAr: {
    url: "/og/home-ar-v1.png",
    width: 1200,
    height: 630,
    type: "image/png",
    alt: "طارق الغزي. أبني منصات سحابية تصمد في الواقع.",
  },
  businessEn: {
    url: "/og/business-en-v1.png",
    width: 1200,
    height: 630,
    type: "image/png",
    alt: "Work I take on directly. Regional strategy, landing zones, and security and resilience, then handover.",
  },
  businessAr: {
    url: "/og/business-ar-v1.png",
    width: 1200,
    height: 630,
    type: "image/png",
    alt: "عمل أقوم به بنفسي. استراتيجية إقليمية، وLanding zones، والأمن والمرونة ثم التسليم.",
  },
} as const;

export function shareMetadata(image: (typeof shareImages)[keyof typeof shareImages]) {
  return {
    openGraph: { images: [image] },
    twitter: { images: [image.url] },
  };
}

export function homeMetadata(locale: Locale, homeTitle: string, shareTitle: string, description: string): Metadata {
  const image = locale === "ar" ? shareImages.homeAr : shareImages.homeEn;
  const share = shareMetadata(image);
  return pageMetadata(locale === "ar" ? "/ar" : "/", {
    // homeTitle already includes the site name; absolute skips the layout template.
    title: { absolute: homeTitle },
    description,
    openGraph: {
      type: "profile",
      title: shareTitle,
      description,
      images: share.openGraph.images,
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: share.twitter.images,
    },
  });
}

type PageMetadataOptions = {
  languages?: Record<string, string>;
};

export function pageMetadata(path: string, metadata: Metadata = {}, options: PageMetadataOptions = {}): Metadata {
  const canonical = absoluteUrl(path);
  const brand = isArabicPath(path) ? branding.ar : branding.en;
  const paths = alternatePaths(path);
  const { openGraph, twitter, alternates, title, description, ...rest } = metadata;
  const branded = socialTitle(title, brand.siteName);
  const paired = {
    en: absoluteUrl(paths.en),
    ar: absoluteUrl(paths.ar),
    "x-default": absoluteUrl(paths["x-default"]),
  };
  return {
    ...rest,
    title,
    description,
    alternates: {
      ...alternates,
      languages: options.languages ?? paired,
      canonical,
    },
    openGraph: {
      type: "website",
      images: [{ ...defaultShareImage, alt: brand.siteName }],
      ...(branded ? { title: branded } : {}),
      ...(description ? { description } : {}),
      ...openGraph,
      siteName: brand.siteName,
      locale: brand.locale,
      alternateLocale: [...brand.alternateLocale],
      url: canonical,
    },
    twitter: {
      card: "summary_large_image",
      images: [defaultShareImage.url],
      ...(branded ? { title: branded } : {}),
      ...(description ? { description } : {}),
      ...twitter,
    },
  };
}
