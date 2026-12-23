# Picture-led docs home and tour

STATUS: active
OWNER: core-design-worktree (claude-jobs/core/design)
UPDATED: 2026-12-23T05:05:50Z
DONE: PR #81 is open into develop. Home, tour and first five minutes lead with current screens. Checks, build, axe and links passed locally on all three.
NEXT: Merge once production serves Core 1e18a7b0b or later, then check the published pages.
BLOCKER: Production still serves Core f1e3294, an older interface than the screens show.
REF: https://github.com/bitcoinuniverseio/docs-core/pull/81

## Requirements

- The home page and the tour show the product before they explain it.
- Facts that leave the home page stay available on the page that owns them.
- Light, dark, phone and desktop. All docs checks pass.

## Paths

- src/content/docs/index.mdx
- src/content/docs/start/first-five-minutes.mdx
- src/content/docs/start/product-tour.mdx
- src/components/HomeShowcase.astro (new)
- src/components/Shot.astro (new)
- src/components/Footer.astro
- src/components/LiveReadout.astro (removed)
- src/assets/home/ (new)
- src/assets/shots/
