import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ReactEdgeWidget } from "@reactedge/nextjs-adapter/components";
import { MapPin } from "lucide-react";
import SellerFinderTheme from "./SellerFinderTheme";

// ReactEdge needs CSS text to style the widget inside its shadow root.
const finderStyles = readFileSync(
  join(process.cwd(), "src/app/directory/styles/seller-finder-theme.css"),
  "utf8",
);

export default function Intro() {
  return (
    <section className="tc-hero" aria-labelledby="finder-title">
      <div className="tc-wrap tc-finder">
        <div className="tc-finder-intro">
          <p className="tc-location"><MapPin size={18} /> Poole, Dorset</p>
          <h1 id="finder-title">Find local services<span>.</span></h1>
          <p>
            Choose a trade or service, or enter a postcode to search nearby.
            Map pins show approximate locations. Check coverage with each provider.
          </p>
          <a href="#trades">Search by trade or service</a>
        </div>
        <SellerFinderTheme styles={finderStyles}>
          <ReactEdgeWidget widgetInstance="sellerfinder" />
        </SellerFinderTheme>
      </div>
    </section>
  );
}
