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

Set `MEMBER_API_ORIGIN` on the Next.js server (default `http://127.0.0.1:8100`).
Set `MEMBER_API_DIRECTORY` on the same server to select the catalogue (default `tradehome`).
The homepage and the finder's same-origin GET `/api/members` use this value
for the `directory` query parameter on `/members`. Browser parameters are ignored.
The server validates the catalogue and shares concurrent reads. Production
caches successful reads for one hour per process. Development fetches again
on the next request. The service can cache for another five minutes. Failed reads
allow an immediate retry. An empty array indicates an empty directory.

The homepage renders all traders before JavaScript runs. After hydration,
SellerListing receives the initial results through browser events. Featured
members use the original four IDs in `FeaturedMembers.tsx` when the entire
catalogue omits `verified`. If any record supplies verification data, only
members with boolean `verified: true` qualify, excluding IDs starting with
`demo-trader-`. The section is hidden if no members qualify.
[Bookmarks](seller-bookmarks.md)
resolve against the full directory even when search results are filtered.
Append `?reactedge_mount=0` to inspect the finder and contact previews.

Set these public values before building the frontend.

- `NEXT_PUBLIC_GOOGLE_API_KEY` enables the map and search. Without it the
  finder links to the trader listing.
- `NEXT_PUBLIC_CLOUDFLARE_KEY` enables Turnstile for the contact form.
  Submission requires a token.

The contact contract posts to `/api/send/message`. Keep
`CONTACT_MESSAGE_SERVICE_URL` on the server. Mock submissions in browser tests.

After a production build, run `node --test tests/reactedge.test.mjs` from
`nextjs-frontend/` to check the rendered HTML and directory endpoint against a local test service.
