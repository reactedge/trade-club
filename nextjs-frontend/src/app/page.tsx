import DirectoryResults from "@/components/directory/DirectoryResults";
import { pageMetadata } from "@/lib/page-metadata";
import { ReactEdgeWidget } from "@reactedge/nextjs-adapter/components";
import DirectoryProvider from "@/components/directory/DirectoryProvider";
import SiteHeader from "@/components/directory/SiteHeader";
import Intro from "@/components/directory/Intro";
import HowItWorks from "@/components/directory/HowItWorks";
import SiteFooter from "@/components/directory/SiteFooter";
import "./directory.css";

export const metadata = pageMetadata({
  path: "/",
  title: "Find local tradespeople in Poole, Dorset",
  description:
    "Search by postcode or browse by trade to find plumbers, electricians and other tradespeople serving Poole. Save businesses and visit their websites for quotes.",
});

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
