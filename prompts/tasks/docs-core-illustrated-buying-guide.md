# Illustrated buying guide

STATUS: active
OWNER: core-design-worktree (claude-jobs/core/design)
UPDATED: 2026-12-23T05:56:30Z
DONE: PR #82 passed CI, including the full accessibility audit, and is merged into develop at af28815fc.
NEXT: Publish by merging develop into main, then check the live page.
BLOCKER: Merging to main publishes the site. The coordinator decides when, because project policy says not to deploy only for documentation.
REF: https://github.com/bitcoinuniverseio/docs-core/pull/82

## Requirements

- A first-time buyer can follow the pictures alone.
- Every fee, proof limit and safety fact stays on the page. Sample amounts are labelled.
- Light, dark, phone and desktop. All docs checks pass.

## Paths

- src/content/docs/markets/buy.mdx
- src/components/BuySteps.astro (new)
