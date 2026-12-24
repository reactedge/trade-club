import { pageMetadata } from "@/lib/page-metadata";
import ListingEnquiry from "@/components/ListingEnquiry";

export const metadata = {
  ...pageMetadata({
    path: "/report",
    title: "Report a listing issue",
    description: "Tell Trader Club about a business listing that needs review.",
  }),
  robots: { index: false },
};

export default async function ReportPage({ searchParams }: PageProps<"/report">) {
  const { trader } = await searchParams;
  return <ListingEnquiry id={trader} kind="report" />;
}
