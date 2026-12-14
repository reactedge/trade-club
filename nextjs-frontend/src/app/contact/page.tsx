import type { Metadata } from "next";
import Contact from "@/components/Contact";
import InfoPage from "@/components/directory/InfoPage";

const title = "Contact Trader Club";
const description =
  "Get in touch about a Poole business listing, report incorrect details or ask a question about Trader Club.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title, description, siteName: "Trader Club", url: "/contact" },
};

export default function ContactPage() {
  return (
    <InfoPage>
      <Contact />
    </InfoPage>
  );
}
