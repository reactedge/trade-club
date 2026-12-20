# ReactEdge widgets

The frontend installs the published widgets with pnpm. Keep the three business
contracts in `nextjs-frontend/src/app/reactedge/contracts/`. SellerFinder's
`data.sellers` also supplies the initial results and [bookmarks](seller-bookmarks.md).

SellerListing renders the package's React component directly. SellerFinder and
ContactUs use the package previews until the interactive widgets mount.
Append `?reactedge_mount=0` to inspect those previews. With JavaScript disabled,
expand the trader list on the home page to check the catalogue.

Set these public values before building the frontend.

- `NEXT_PUBLIC_GOOGLE_API_KEY` enables the map and search. Without it the
  directory retains the accessible seller preview.
- `NEXT_PUBLIC_CLOUDFLARE_KEY` enables Turnstile for the contact form.
  Submission requires a token.

The contact contract posts to `/api/send/message`. Keep
`CONTACT_MESSAGE_SERVICE_URL` on the server. Mock submissions in browser tests.

After a production build, run `node --test tests/reactedge.test.mjs` from
`nextjs-frontend/` to check the static previews outside script payloads.
