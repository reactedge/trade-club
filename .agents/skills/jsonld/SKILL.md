---
name: jsonld
description: Generate, integrate and verify ReactEdge Go CMSBlock JSON-LD contracts for WebSite, Organization and WebPage entities in server-rendered Next.js pages.
---

# ReactEdge Go JSON-LD

Work from `nextjs-frontend/`. Follow the [ReactEdge](../reactedge/SKILL.md)
and [SEO](../seo/SKILL.md) conventions. Preserve the existing design,
functionality, visible content and SEO metadata.

## Inspect the site and references

- Inventory public pages under `src/app/`, including concrete dynamic routes.
  Check layouts, metadata, `site.ts`, the sitemap and existing JSON-LD emitters.
  Map each page to its canonical URL, title, description and available image.
- In ReactEdge Go, inspect `src/app/reactedge/contracts/jsonldblock/index.ts`
  and `src/app/reactedge/widgets/JsonLdBlock.tsx` for template fields,
  integration settings and SSR placement.
- In the sibling `florist-casestudy/nextjs-frontend/`, inspect
  `src/app/reactedge/contracts/cmsblock/` and the consumers in `src/app/Home/`
  for individual JSON files and CMSBlock wiring. Use the target site's own
  business identity and content. Never invent contact details, social profiles
  or other business facts.

## Create or update contracts

Store individual files in `src/app/reactedge/contracts/cmsblock/`.
Use the filename stem as the stable block ID.

| File | Template ID | Purpose |
| --- | --- | --- |
| `website.json` | `website` | WebSite identity |
| `organization.json` | `organization` | Organization identity when an established publisher exists |
| `page-home.json` | `webpage` | Homepage metadata |
| `page-<slug>.json` | `webpage` | One per remaining page, including `page-privacy.json` for /privacy |

Use distinct slugs for nested routes. Preserve the CMSBlock envelope,
including `integration.requires` for `cmsblockApi` and `data.structured` with
`blockId`, `templateId`, editable `fields` and matching `initialContent`.
Keep field keys, labels and types compatible with the template. Seed values
from existing copy and metadata. Preserve editable source values such as
an organisation's own URL or image path. Keep computed values out of the
editable fields and initial content.

## Derive and render the entities

Use only WebSite, Organization and WebPage, regardless of industry.
Use the configured site URL and the same route logic as canonical metadata.
Resolve image paths to absolute URLs with the URL API. Preserve canonical
path and trailing slash conventions. Normalise root URLs to one trailing
slash before appending the fragment.

| Entity | Computed @id | References |
| --- | --- | --- |
| WebSite | `{siteUrl}/#website` | publisher → Organization when present |
| Organization | `{organizationUrl}/#organization` | |
| WebPage | `{canonicalPageUrl}#webpage` | isPartOf → WebSite, publisher → Organization when present |

Use shared identifiers and reference objects of the form `{ "@id": "…" }`.
Derive the organisation ID from its verified URL, which may differ from
the site URL. Omit both publisher references when there is no organisation.
Omit empty optional properties from emitted JSON-LD.

Reuse the ReactEdge CMSBlock SSR integration. ReactEdge Go uses
`WidgetComponent` from `@reactedge/jsonldblock/ssr` for structured data.
Check the installed public API for supported inputs and built-in derivations.
Supply runtime context through the host wrapper. Never edit published widget
code. Replace superseded contract sources and rendering paths so each page
renders its own WebPage once. Render WebSite and the applicable Organization
once each on the homepage only.

## Verify the production output

Run `pnpm run build` and serve the production build locally with
`pnpm run start`. Fetch every inventoried page without running client JavaScript.

- Parse actual `script[type="application/ld+json"]` elements in the response
  HTML. Exclude framework payloads. Parse each script as JSON and inspect
  entity definitions, including any arrays or `@graph` entries.
- Check the Schema.org context, expected types and counts, unique definitions,
  nonempty optional values and absolute image URLs. Compare each WebPage URL
  and ID with the page's canonical link and verify the metadata remains intact.
- Independently compute the expected IDs from the configured URLs and canonical
  links. Match every isPartOf and publisher reference exactly against the
  homepage definitions across all routes. Check for missing or duplicate
  entities and absent publishers when no organisation applies.
- Fix discrepancies and rerun the checks. Report build status, routes verified
  and any gaps in coverage.
