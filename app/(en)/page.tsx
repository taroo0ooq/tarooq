import type { Metadata } from "next";
import { HomePage } from "@/components/pages/HomePage";
import { getCopy } from "@/lib/copy";
import { homeMetadata } from "@/lib/site";

const copy = getCopy("en");

export const metadata: Metadata = homeMetadata("en", copy.ui.meta.homeTitle, copy.ui.meta.shareTitle, copy.profile.deck);

export default function Page() {
  return <HomePage locale="en" />;
}
