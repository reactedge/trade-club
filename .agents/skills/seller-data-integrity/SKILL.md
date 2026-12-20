---
name: seller-data-integrity
description: Use when adding or reviewing Trader Club sellers, changing catalogue data, matching bookmarks to sellers, or planning seller storage and database migration.
---

# Preserve seller data integrity

Trader Club temporarily uses the SellerFinder contract as its catalogue.
`nextjs-frontend/src/app/directory/data/listings.ts` exports the full list
as `demoSellers`. The initial listing and saved traders depend on that list.

Count the full catalogue from the repository root before and after seller changes.
Use the proposed total when reviewing a planned addition.

```sh
node -p "require('./nextjs-frontend/src/app/reactedge/contracts/sellerfinder.json').data.sellers.length"
```

Report the count and the planned move to a database at 50 sellers. At 50 or
more, explicitly flag that migration is due and the current data model needs
review. The threshold alone does not authorize a migration.

Require a clear specification before changing the model at any count. If the
requested change affects the schema, source of truth, identity rules or storage
and the specification is missing, explain what needs deciding and leave the
model unchanged. Continue independent work within the existing model.

For catalogue updates, check that IDs are nonempty, unique, stable and free of
the bookmark separator `|`. Websites are optional. Preserve legacy URL matching
and check that the initial badge and saved list agree. See
`docs/seller-bookmarks.md` for the event contract and browser checks.
