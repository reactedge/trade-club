# ReactEdge widgets

SellerFinder uses `@reactedge/sellerfinder` 2.0.0 from the npm registry.
Keep the widget settings in `nextjs-frontend/src/app/reactedge/contracts/`.
The finder and listing share the homepage’s validated Members API data.
The finder wrapper supplies these records as `data.sellers` at render time.

Set `MEMBER_API_ORIGIN` on the Next.js server (default `http://127.0.0.1:8100`).
Set `MEMBER_API_DIRECTORY` on the same server to select the catalogue (default `tradehome`).
The homepage and the same-origin GET `/api/members` use this value
for the `directory` query parameter on `/members`. Browser parameters are ignored.
The server validates the catalogue and caches successful reads for one hour
per process. The service can cache for another five minutes. Failed reads
allow an immediate retry. An empty array indicates an empty directory.

The homepage renders all traders before JavaScript runs. After hydration,
SellerListing receives the initial results through browser events. Featured
members exclude IDs starting with `demo-trader-`. [Bookmarks](seller-bookmarks.md)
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
