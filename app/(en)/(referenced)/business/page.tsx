import type { Metadata } from "next";
import { BusinessPage } from "@/components/pages/BusinessPage";
import { getCopy } from "@/lib/copy";
import { pageMetadata, shareImages, shareMetadata } from "@/lib/site";

const copy = getCopy("en");
const share = shareMetadata(shareImages.businessEn);

export const metadata: Metadata = pageMetadata("/business", {
  title: copy.ui.meta.businessTitle,
  description: copy.businessPage.audience,
  openGraph: share.openGraph,
  twitter: share.twitter,
});

export default function Page() {
  return <BusinessPage locale="en" />;
}
