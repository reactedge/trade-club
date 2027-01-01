## ReactEdge

Use [reactedge](.agents/skills/reactedge/SKILL.md) for ReactEdge widget work. Never edit bundled widget code directly. ReactEdge owns bundle builds and SSR generation.

Use [jsonld](.agents/skills/jsonld/SKILL.md) for structured data and [pm2](.agents/skills/pm2/SKILL.md) for production startup configuration.

## Seller data

Use [seller-data-integrity](.agents/skills/seller-data-integrity/SKILL.md) when working on the seller catalogue, identity, bookmark matching or storage model. Report the database migration requirement at 50 sellers. Only change the model with a clear specification.

## Deployment

Follow [deploy](.agents/skills/deploy/SKILL.md) when changing frontend dependencies and before tagging or dispatching a release.

## Frontend conventions

Use [nextjs-systems](.agents/skills/nextjs-systems/SKILL.md) for architecture,
[jsx-content](.agents/skills/jsx-content/SKILL.md) for page composition,
[design](.agents/skills/design/SKILL.md) for visual components,
[seo](.agents/skills/seo/SKILL.md) for metadata and accessibility, and
[gdpr](.agents/skills/GDPR/SKILL.md) for consent.
Use [ci](.agents/skills/CI/SKILL.md) for workflow changes while preserving
Trader Club deployment targets and the npm-based widget integration.

## Project setup

Use [project-setup](.agents/skills/project-setup/SKILL.md) when setting up TradeHome or checking VS Code formatting. Report any missing formatting files.
