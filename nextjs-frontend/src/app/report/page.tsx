import JsonLdBlock from "@/app/reactedge/widgets/JsonLdBlock";
import page from "@/app/reactedge/contracts/cmsblock/page-report.json";
import { pageMetadata } from "@/lib/page-metadata";
import ListingEnquiry from "@/components/ListingEnquiry";

export const metadata = {
  ...pageMetadata("/report", page.data.structured.initialContent),
  robots: { index: false },
};

export default async function ReportPage({ searchParams }: PageProps<"/report">) {
  const { trader } = await searchParams;
  return (
    <>
      <JsonLdBlock metadata={metadata} />
      <ListingEnquiry id={trader} kind="report" />
    </>
  );
}
