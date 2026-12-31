import type { Metadata } from "next";
import { PostsIndex } from "@/components/pages/PostsIndex";
import { postsMetadata, redirectLegacyPillar, type PostsSearch } from "@/lib/posts-page";
import { loadPublicPosts } from "@/lib/published-posts";

export const revalidate = 10;

type PageProps = { searchParams: Promise<PostsSearch> };

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  return postsMetadata("en", await searchParams);
}

export default async function Page({ searchParams }: PageProps) {
  const search = await searchParams;
  redirectLegacyPillar("en", search);
  const posts = await loadPublicPosts();
  return <PostsIndex locale="en" posts={posts} topic={search.topic} />;
}
