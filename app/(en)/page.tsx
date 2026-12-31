import type { Metadata } from "next";
import { HomePage } from "@/components/pages/HomePage";
import { shareImages, shareMetadata } from "@/lib/site";

export const metadata: Metadata = shareMetadata(shareImages.homeEn);

export default function Page() {
  return <HomePage locale="en" />;
}
