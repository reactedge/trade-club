import DirectoryResults from "@/app/directory/components/DirectoryResults";
import { pageMetadata } from "@/lib/page-metadata";
import { ReactEdgeWidget } from "@reactedge/nextjs-adapter/components";
import DirectoryProvider from "@/app/directory/context/DirectoryProvider";
import SiteHeader from "@/app/directory/components/SiteHeader";
import Intro from "@/app/directory/components/Intro";
import HowItWorks from "@/app/directory/components/HowItWorks";
import SiteFooter from "@/app/directory/components/SiteFooter";
import "./directory/styles/directory.css";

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
