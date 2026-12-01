import type { Metadata } from "next";
import { getCopy } from "./copy";
import { localizePath, type Locale } from "./locale";
import { pickPostForLocale, postCanonicalPath } from "./post-locale";
import { absoluteImageUrl } from "./post-image";
import { getPublishedPosts } from "./published-posts";
import { pageMetadata } from "./site";
import { postHreflangLanguages } from "./sitemap-data";

export async function postMetadata(slug: string, locale: Locale): Promise<Metadata> {
  const posts = await getPublishedPosts();
  const post = pickPostForLocale(posts, slug, locale);
  if (!post) {
    return pageMetadata(localizePath(`/posts/${slug}`, locale), {
      title: getCopy(locale).ui.meta.postFallbackTitle,
    });
  }
  const path = postCanonicalPath(post.slug, post.lang);
  const title = post.seoTitle || post.title;
  const description = post.seoDescription || post.description;
  const imageUrl = post.image ? absoluteImageUrl(post.image) : "";
  const image = imageUrl ? [{ url: imageUrl, alt: post.imageAlt || post.title }] : undefined;
  return pageMetadata(
    path,
    {
      title,
      description,
      openGraph: {
        type: "article",
        publishedTime: post.date,
        ...(image ? { images: image } : {}),
      },
      ...(image ? { twitter: { images: image } } : {}),
    },
    {
      languages: postHreflangLanguages(post, posts),
    },
  );
}
