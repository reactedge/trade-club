import { WidgetComponent } from "@reactedge/jsonldblock/ssr";
import type { pageMetadata } from "@/lib/page-metadata";
import { getSiteUrl } from "@/lib/site-config";
import website from "../contracts/cmsblock/website.json";

export default function JsonLdBlock({ metadata }: { metadata: ReturnType<typeof pageMetadata> }) {
  const siteUrl = getSiteUrl();
  const path = metadata.alternates.canonical;
  const url = new URL(path, siteUrl).href;
  const image = metadata.openGraph.images?.[0];

  // JsonLdBlock 0.0.1 cannot supply WebPage identifiers or isPartOf.
  const page = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": url + "#webpage",
    url,
    name: metadata.title,
    description: metadata.description,
    ...(image && { image: new URL(image, siteUrl).href }),
    isPartOf: { "@id": new URL("/#website", siteUrl).href },
  };

  return (
    <>
      {path === "/" && <WidgetComponent contract={{ ...website, data: { ...website.data, siteUrl } }} />}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(page).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
