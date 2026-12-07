import type { Metadata } from "next";
import { BusinessPage } from "@/components/pages/BusinessPage";
import { getCopy } from "@/lib/copy";
import { pageMetadata } from "@/lib/site";

const copy = getCopy("ar");

const title = copy.ui.meta.businessTitle;

export const metadata: Metadata = pageMetadata("/ar/business", {
  title: { absolute: title },
  description: copy.businessPage.metaDescription,
  openGraph: { title },
  twitter: { title },
});

export default function Page() {
  return <BusinessPage locale="ar" />;
}
