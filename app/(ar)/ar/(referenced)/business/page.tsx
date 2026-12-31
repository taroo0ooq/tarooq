import type { Metadata } from "next";
import { BusinessPage } from "@/components/pages/BusinessPage";
import { getCopy } from "@/lib/copy";
import { pageMetadata, shareImages, shareMetadata } from "@/lib/site";

const copy = getCopy("ar");
const share = shareMetadata(shareImages.businessAr);

export const metadata: Metadata = pageMetadata("/ar/business", {
  title: copy.ui.meta.businessTitle,
  description: copy.businessPage.audience,
  openGraph: share.openGraph,
  twitter: share.twitter,
});

export default function Page() {
  return <BusinessPage locale="ar" />;
}
