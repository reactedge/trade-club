import { connection } from "next/server";
import { getTraders } from "./directory/data/listings";
import FeaturedMembers from "@/app/directory/components/FeaturedMembers";
import DirectoryResults from "@/app/directory/components/DirectoryResults";
import { pageMetadata } from "@/lib/page-metadata";
import SellerListing from "@/app/reactedge/widgets/SellerListing";
import DirectoryProvider from "@/app/directory/context/DirectoryProvider";
import SiteHeader from "@/app/directory/components/SiteHeader";
import Intro from "@/app/directory/components/Intro";
import HowItWorks from "@/app/directory/components/HowItWorks";
import SiteFooter from "@/app/directory/components/SiteFooter";
import "./directory/styles/directory.css";

export const metadata = pageMetadata({
  path: "/",
  title: "Find local tradespeople and services in Poole, Dorset",
  description:
    "Search by postcode or browse by trade or service to find local providers in Poole. Save listings and visit providers’ websites for quotes or bookings.",
});

export default async function Home() {
  await connection();
  const traders = await getTraders().catch(() => null);

  return (
    <div className="tc-home" id="top">
      <link rel="icon" sizes="any" type="image/svg+xml" href="/trader.svg" />
      <DirectoryProvider traders={traders}>
        <SiteHeader directory />
        <main>
          <Intro />
          <div className="tc-wrap">
            <FeaturedMembers />
            <DirectoryResults>
              <SellerListing />
            </DirectoryResults>
            <HowItWorks />
          </div>
        </main>
      </DirectoryProvider>
      <SiteFooter />
    </div>
  );
}
