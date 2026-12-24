# ReactEdge widgets

SellerFinder 2.0.1 is installed from npm. Its contract requires both
`googleMaps` and `directoryApi`. Keep the widget settings in
`nextjs-frontend/src/app/reactedge/contracts/`.
Seller records come from the shared Members API.

TradeHome has no Poole-specific coverage constraint. The SellerFinder contract
starts with a UK-wide map and `country: "gb"` for postcode searches. The map
centre, zoom and country are host configuration, not part of the shared API or
member records. Other national deployments can set their own values. Searching
across countries in one instance requires a separate SellerFinder capability
change for country selection or unrestricted location search and distance units.

Set `NEXT_PUBLIC_SELLERFINDER_URL` to the full public Members API URL at build
time and on the running server. For local development use
`http://127.0.0.1:8100/members?directory=tradehome`. In production use a public
HTTPS URL reachable from both the server and visitors' browsers. Allow the
site origin through CORS when the API is on another origin. Keep credentials
out of the URL. Rebuild and restart after changing it.

SellerFinder fetches the URL directly through `runtime.integrations.directoryApi.url`.
The homepage and GET `/api/members` read the same setting on the server,
falling back to the local development URL. The browser widget bypasses the
Next.js cache and validates its own response.
The Next.js server validates the catalogue, shares concurrent reads and caches
successful reads for one hour per process in all environments.
The service can cache for another five minutes. Failed reads
allow an immediate retry. An empty array indicates an empty directory.

The homepage renders all traders before JavaScript runs. After hydration,
SellerListing receives the initial results through browser events. Only members
with a boolean `featured: true` in the directory API response appear in
Featured members. The section is hidden if no members qualify.
[Bookmarks](seller-bookmarks.md)
resolve against the full directory even when search results are filtered.
Append `?reactedge_mount=0` to inspect the finder and contact previews.

Set these public values before building the frontend.

- `NEXT_PUBLIC_GOOGLE_API_KEY` and `NEXT_PUBLIC_SELLERFINDER_URL` enable the
  map and search. If either is missing, the finder links to the trader listing.
- `NEXT_PUBLIC_CLOUDFLARE_KEY` enables Turnstile for the contact form.
  Submission requires a token.

The contact contract posts to `/api/send/message`. Keep
`CONTACT_MESSAGE_SERVICE_URL` on the server. Mock submissions in browser tests.

After a production build, run `node --test tests/reactedge.test.mjs` from
`nextjs-frontend/` to check the rendered HTML and directory endpoint against a local test service.
