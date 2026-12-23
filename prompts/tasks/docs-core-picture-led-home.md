# Picture-led docs home

STATUS: active
OWNER: core-design-worktree (claude-jobs/core/design)
UPDATED: 2026-12-23T03:01:40Z
DONE: Measured the live home page: 767 words and no picture of the product.
NEXT: Lead with current screenshots, protocol logos and a key for reading values, then open a PR.
BLOCKER: none
REF: bitcoinuniverseio/core PR #923

## Requirements

- The home page shows the product before it explains it.
- Facts that leave the home page stay available on the page that owns them.
- Light, dark, phone and desktop. All docs checks pass.

## Paths

- src/content/docs/index.mdx
- src/components/HomeShowcase.astro (new)
- src/assets/home/ (new)
