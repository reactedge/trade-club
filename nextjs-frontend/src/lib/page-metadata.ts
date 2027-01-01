import type { Metadata } from "next";
import website from "@/app/reactedge/contracts/cmsblock/website.json";

export const { name: siteName, description: siteDescription } = website.data.structured.initialContent;

type PageDetails = {
  title: string;
  description: string;
  image: string;
};

export function pageMetadata(path: string, { title, description, image }: PageDetails) {
  const fullTitle = `${title} | ${siteName}`;

  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_GB",
      siteName,
      title: fullTitle,
      description,
      url: path,
      images: image ? [image] : undefined,
    },
  } satisfies Metadata;
}
