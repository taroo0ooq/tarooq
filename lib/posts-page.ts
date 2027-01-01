import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCopy } from "./copy";
import { localizePath, type Locale } from "./locale";
import { pageMetadata } from "./site";
import { legacyPillarRedirect, parseTopicParam } from "./topics";

export type PostsSearch = { topic?: string | string[]; pillar?: string | string[] };

export function postsMetadata(locale: Locale, search: PostsSearch): Metadata {
  const copy = getCopy(locale);
  const path = localizePath("/posts", locale);
  const topic = parseTopicParam(search.topic);
  const label = copy.pillars.find((item) => item.id === topic)?.label;
  const title = topic && label ? `${label} posts` : copy.ui.meta.postsTitle;
  const arabicTitle = topic && label ? `مقالات ${label}` : copy.ui.meta.postsTitle;
  return pageMetadata(path, {
    title: locale === "ar" ? arabicTitle : title,
    description: copy.ui.meta.postsDescription,
  });
}

export function redirectLegacyPillar(locale: Locale, search: PostsSearch) {
  if (search.topic) return;
  const mapped = legacyPillarRedirect(search.pillar);
  if (!mapped) return;
  const path = localizePath("/posts", locale);
  redirect(mapped === "all" ? path : `${path}?topic=${mapped}`);
}
