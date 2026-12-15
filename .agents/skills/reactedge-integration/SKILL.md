---
name: reactedge-integration
description: Use when working on Trader Club's ReactEdge widgets, release updates, server rendering, hydration or integration with Next.js.
---

# Integrate ReactEdge releases

Treat ReactEdge bundles under `reactedge/*/release/` and generated HTML under
`reactedge/*/ssr/` as read-only upstream output. Never patch a bundle directly
or add a local SSR generator. ReactEdge owns widget code and SSR generation.

Inspect manifests and output to diagnose issues. Compare the page with
`?reactedge_mount=0` against the mounted widget. Keep app changes in the
Next.js integration, such as event handlers, layout and theme styles.

If the fix requires widget logic or different SSR markup, identify the upstream
change and report it. For a requested release import, use the matching unmodified
ReactEdge artifacts together as described in `docs/reactedge-nextjs-adapter.md`.
Check the diff for unintended changes to generated files before committing.
