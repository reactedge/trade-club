import JsonLdBlock from "@/app/reactedge/widgets/JsonLdBlock";
import page from "@/app/reactedge/contracts/cmsblock/page-contact.json";
import { pageMetadata } from "@/lib/page-metadata";
import Contact from "@/components/Contact";
import InfoPage from "@/app/directory/components/InfoPage";

export const metadata = pageMetadata("/contact", page.data.structured.initialContent);

export default function ContactPage() {
  return (
    <InfoPage>
      <JsonLdBlock metadata={metadata} />
      <Contact />
    </InfoPage>
  );
}
