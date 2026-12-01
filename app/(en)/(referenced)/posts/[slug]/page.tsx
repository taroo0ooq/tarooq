import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { PostArticle } from "@/components/pages/PostArticle";
import { postMetadata } from "@/lib/post-meta";
import { pickPostForLocale, postLanguage, postRedirectPath } from "@/lib/post-locale";
import { getPublishedPosts, loadPublicPosts } from "@/lib/published-posts";

export const revalidate = 10;
export const dynamicParams = true;

type PageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const posts = await getPublishedPosts();
  return [...new Set(posts.map((post) => post.slug))].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  return postMetadata(slug, "en");
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const post = pickPostForLocale(await loadPublicPosts(), slug, "en");
  if (!post) notFound();
  const redirectTo = postRedirectPath(post.slug, post.lang, "en");
  if (redirectTo) permanentRedirect(redirectTo);
  return <PostArticle post={post} locale={postLanguage(post.lang)} />;
}
