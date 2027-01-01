import JsonLdBlock from "@/app/reactedge/widgets/JsonLdBlock";
import page from "@/app/reactedge/contracts/cmsblock/page-privacy.json";
import { pageMetadata } from "@/lib/page-metadata";
import Privacy from "@/components/Privacy";
import InfoPage from "@/app/directory/components/InfoPage";

export const metadata = pageMetadata("/privacy", page.data.structured.initialContent);

export default function PrivacyPage() {
  return (
    <InfoPage>
      <JsonLdBlock metadata={metadata} />
      <Privacy />
    </InfoPage>
  );
}
