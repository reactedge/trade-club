import { registerHooks } from "node:module";
import { writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import finder from "../../reactedge/trader/manifests/sellerfinder.json" with { type: "json" };
import listing from "../../reactedge/trader/manifests/sellerlisting.json" with { type: "json" };

// The release lives outside the app. Resolve its React imports from this app.
registerHooks({
  resolve(name, context, next) {
    if (name === "react" || name === "react/jsx-runtime" || name === "react-dom/client") {
      return next(name, { ...context, parentURL: import.meta.url });
    }
    return next(name, context);
  },
});
const { WidgetComponent } = await import("../../reactedge/trader/release/source/sellerlisting/index.js");
const bootstrap = { sellers: finder.contract.data.sellers };
const html = renderToString(createElement(WidgetComponent, { contract: listing.contract, bootstrap }));
if (!html.includes('class="sellerGrid"') && bootstrap.sellers.length) {
  throw new Error("SellerListing must render the initial catalogue from bootstrap.");
}
await writeFile(
  new URL("../../reactedge/trader/ssr/sellerlisting/output.json", import.meta.url),
  JSON.stringify({ html, bootstrap }) + "\n",
);
