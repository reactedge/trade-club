import type { Metadata } from "next";
import Directory from "./Directory";

const title = "Trader Club | Find local tradespeople in Poole";
const description =
  "Search for tradespeople serving Poole, Dorset. Browse services, save businesses and contact them directly.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: {
    siteName: "Trader Club",
    title,
    description,
    locale: "en_GB",
    type: "website",
  },
};

export default function Home() {
  return <Directory />;
}
