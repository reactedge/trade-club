import type { Metadata } from "next";
import Privacy from "@/components/Privacy";
import InfoPage from "@/components/directory/InfoPage";

const title = "Privacy policy | Trader Club";
const description =
  "Learn how Trader Club handles saved traders, contact messages and optional analytics.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/privacy" },
  openGraph: { title, description, siteName: "Trader Club", url: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <InfoPage>
      <Privacy />
    </InfoPage>
  );
}
