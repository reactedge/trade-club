import DirectoryResults from "@/components/directory/DirectoryResults";
import type { Metadata } from "next";
import { ReactEdgeWidget } from "@reactedge/nextjs-adapter/components";
import DirectoryProvider from "@/components/directory/DirectoryProvider";
import SiteHeader from "@/components/directory/SiteHeader";
import Intro from "@/components/directory/Intro";
import HowItWorks from "@/components/directory/HowItWorks";
import SiteFooter from "@/components/directory/SiteFooter";
import "./directory.css";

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
  return (
    <div className="tc-home" id="top">
      <link rel="icon" sizes="any" type="image/svg+xml" href="/trader.svg" />
      <DirectoryProvider>
        <SiteHeader directory />
        <main>
          <Intro />
          <div className="tc-wrap">
            <DirectoryResults>
              <ReactEdgeWidget widgetInstance="sellerlisting" />
            </DirectoryResults>
            <HowItWorks />
          </div>
        </main>
      </DirectoryProvider>
      <SiteFooter />
    </div>
  );
}
