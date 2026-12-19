---
name: deploy
description: Check TradeHome frontend dependency changes and verify the release commit before tagging or dispatching Publish Trader Club.
---

# TradeHome deployment checks

Use Node 22 and the pnpm version pinned in `nextjs-frontend/package.json` as in [publish.yml](../../../.github/workflows/publish.yml). Run commands from `nextjs-frontend/`.

## When frontend dependencies change

Run `pnpm install --lockfile-only` after editing dependency ranges. Review the resolved versions and commit `pnpm-lock.yaml` alongside `package.json` in the same change. Updating `package-lock.json` alone leaves pnpm's lockfile stale.

## Before pushing dependency changes or releasing

Run both checks. Before creating a release tag or dispatching the workflow, repeat them in a clean checkout of the exact commit to publish.

```bash
pnpm install --frozen-lockfile
pnpm run typecheck
```

Stop on failure. For `ERR_PNPM_OUTDATED_LOCKFILE`, regenerate the lockfile on the development branch, review and commit the diff, then verify the corrected commit. Keep frozen installs and supply-chain policies enabled.

Report the verified commit and results. A failed tag still points to the old commit. Use a fresh release tag or dispatch the corrected ref when authorised.
