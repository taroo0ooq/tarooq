import type { NextConfig } from "next";
import { securityHeaders } from "./lib/content-security";
import { assertRepoPostsAllowed } from "./lib/repo-posts";

assertRepoPostsAllowed();

const postContent = ["./content/posts/**/*", "./content/repo-posts/**/*"];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "edbgctmcyinzrectewel.supabase.co",
        pathname: "/storage/v1/object/public/post-images/**",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "tarooq.vercel.app" }],
        destination: "https://alghazzi.org/:path*",
        permanent: true,
      },
      { source: "/experience", destination: "/", permanent: false },
      { source: "/expertise", destination: "/business", permanent: false },
      { source: "/posts/2026-10-12-regional-capability", destination: "/posts", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/posts/new",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
      {
        source: "/posts/new/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
      {
        source: "/(.*)",
        headers: securityHeaders(),
      },
    ];
  },
  outputFileTracingIncludes: {
    "/": ["./content/person-jsonld.json"],
    "/ar": ["./content/person-jsonld.json"],
    "/llms.txt": ["./content/llms.txt", "./content/repo-posts/**/*"],
    "/opengraph-image": ["./public/personal-image.jpg"],
    "/posts": postContent,
    "/posts/[slug]": postContent,
    "/ar/posts": postContent,
    "/ar/posts/[slug]": postContent,
    "/sitemap.xml": postContent,
  },
};

export default nextConfig;
