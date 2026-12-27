// Documentation site for Core, the Bitcoin Universe explorer, portfolio,
// activity, and marketplace application.
//
// Static build, deployed to GitHub Pages from main. Search is Pagefind,
// bundled by Starlight: it runs locally in the reader's browser and contacts
// no external service. Nothing on this site loads from a third-party origin.
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';
import rehypeTableScroll from './scripts/rehype-table-scroll.mjs';
import { codeBlockAccessibility } from './scripts/ec-code-block-a11y.mjs';

export default defineConfig({
  site: 'https://bitcoinuniverseio.github.io',
  base: '/docs-core',
  trailingSlash: 'ignore',
  markdown: {
    processor: unified({ rehypePlugins: [rehypeTableScroll] }),
  },
  integrations: [
    starlight({
      // Expressive Code makes an overflowing code block focusable at runtime and
      // gives it no accessible name. This plugin names it at build time, and
      // marks it a group rather than a region so a page's landmark list stays
      // navigation and content rather than one entry per code sample.
      expressiveCode: { plugins: [codeBlockAccessibility()] },
      title: 'Core docs',
      description:
        'Product documentation for Core, the Bitcoin Universe explorer, portfolio, activity, and marketplace application: what every screen reads, where each number comes from, and which of the 29 marketplace protocols can actually be traded.',
      logo: { src: './src/assets/mark.svg', alt: '' },
      favicon: '/favicon.svg',
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
      social: [
        {
          icon: 'discord',
          label: 'Discord',
          href: 'https://discord.gg/Tza3V9aNBx',
        },
        {
          icon: 'x.com',
          label: 'X',
          href: 'https://x.com/bitcoinunified',
        },
        {
          icon: 'telegram',
          label: 'Telegram',
          href: 'https://t.me/bitcoinunified',
        },
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/bitcoinuniverseio/docs-core',
        },
      ],
      customCss: ['./src/styles/terminal.css'],
      editLink: {
        baseUrl: 'https://github.com/bitcoinuniverseio/docs-core/edit/develop/',
      },
      lastUpdated: true,
      pagination: true,
      credits: false,
      components: {
        Footer: './src/components/Footer.astro',
      },
      head: [
        {
          tag: 'meta',
          attrs: {
            property: 'og:image',
            content:
              'https://bitcoinuniverseio.github.io/docs-core/social-card.png',
          },
        },
        {
          tag: 'meta',
          attrs: {
            name: 'twitter:image',
            content:
              'https://bitcoinuniverseio.github.io/docs-core/social-card.png',
          },
        },
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
        { tag: 'meta', attrs: { name: 'color-scheme', content: 'dark light' } },
      ],
      sidebar: [
        {
          label: 'Start here',
          items: [
            { label: 'What Core is', slug: 'start/what-core-is' },
            { label: 'Your first five minutes', slug: 'start/first-five-minutes' },
            { label: 'Connect a wallet', slug: 'wallets/connecting' },
            { label: 'Safety in sixty seconds', slug: 'start/safety' },
            { label: 'Product tour', slug: 'start/product-tour' },
          ],
        },
        {
          label: 'Buy and sell',
          items: [
            { label: 'What you can trade', slug: 'protocols/support-matrix' },
            { label: 'Before your first trade', slug: 'wallets/market-safety' },
            { label: 'How a market works', slug: 'markets/how-markets-work' },
            { label: 'Browsing a market', slug: 'markets/browsing' },
            { label: 'Buy', slug: 'markets/buy' },
            { label: 'Sell', slug: 'markets/list' },
            { label: 'Change a price or stop selling', slug: 'markets/update-and-delist' },
            { label: 'How long a trade takes', slug: 'protocols/confirmation-and-reorg' },
            { label: 'Collections', slug: 'markets/collection-markets' },
            { label: 'Add your collection', slug: 'markets/collection-imports' },
            { label: 'Atomicals', slug: 'markets/atomicals' },
            { label: 'Ordex', slug: 'markets/ordex' },
            {
              label: 'Every protocol',
              collapsed: true,
              items: [{ autogenerate: { directory: 'protocols/detail' } }],
            },
          ],
        },
        {
          label: 'Your items',
          items: [
            { label: 'Portfolio', slug: 'portfolio/portfolio' },
            { label: 'Activity', slug: 'portfolio/activity' },
            { label: 'Do more with what you own', slug: 'portfolio/manage-assets' },
            { label: 'Keep an item safe', slug: 'explorer/asset-bearing-outputs' },
            { label: 'Transaction safety', slug: 'wallets/transaction-safety' },
            { label: 'Universe Web Wallet', slug: 'wallets/universe-web-and-shielded' },
          ],
        },
        {
          label: 'Look things up',
          items: [
            { label: 'Search', slug: 'explorer/search' },
            { label: 'The page of an item', slug: 'explorer/protocol-assets' },
            { label: 'Addresses', slug: 'explorer/addresses' },
            { label: 'Coins in your wallet', slug: 'explorer/utxos' },
            { label: 'Payments', slug: 'explorer/transactions' },
            { label: 'Blocks', slug: 'explorer/blocks' },
            { label: 'Reading the numbers', slug: 'start/reading-the-numbers' },
            { label: 'Prices in dollars', slug: 'data/fiat-prices' },
            { label: 'Pictures and files', slug: 'markets/collection-media' },
          ],
        },
        {
          label: 'More to do',
          items: [
            { label: 'Atomicals Studio', slug: 'create/atomicals-studio' },
            { label: 'Let Core help you', slug: 'start/assisted-actions' },
            { label: 'Sign in to private chat', slug: 'wallets/chat-verification' },
            { label: 'More tools', slug: 'start/protocol-workspaces' },
          ],
        },
        {
          label: 'Something is wrong',
          items: [
            { label: 'Start here', slug: 'troubleshooting' },
            { label: 'What a message means', slug: 'troubleshooting/states' },
            { label: 'The wallet does not work', slug: 'troubleshooting/wallet' },
            { label: 'Words you will meet', slug: 'reference/glossary' },
            { label: 'Ask us', slug: 'reference/support' },
          ],
        },
        {
          label: 'For developers',
          collapsed: true,
          items: [
            { label: 'What is public', slug: 'api/overview' },
            { label: 'What the public API allows', slug: 'data/reader-boundary' },
            { label: 'OpenAPI reference', slug: 'api/reference' },
            { label: 'Health and readiness', slug: 'api/health' },
            { label: 'When trading opens and closes', slug: 'markets/marketplace-v1' },
            { label: 'Is an index up to date?', slug: 'data/indexer-freshness' },
            { label: 'Where protocol data comes from', slug: 'protocols/indexer-sources' },
            { label: 'Where each number comes from', slug: 'data/provenance' },
            { label: 'Bitcoin and Dogecoin data', slug: 'data/chain-data' },
            { label: 'What the words mean', slug: 'protocols/how-to-read' },
            { label: 'Coverage beyond the marketplace', slug: 'protocols/coverage' },
            { label: 'Protocol indexes', slug: 'explorer/protocol-indexes' },
            { label: 'Public integrations', slug: 'api/integrations' },
            { label: 'Design and accessibility', slug: 'quality/design-and-accessibility' },
            { label: 'Responsive behaviour', slug: 'quality/responsive' },
            { label: 'Performance', slug: 'quality/performance' },
            { label: 'Release evidence', slug: 'quality/release-evidence' },
            { label: 'Changelog', slug: 'reference/changelog' },
            { label: 'Moved pages', slug: 'reference/moved-pages' },
          ],
        },
      ],
    }),
    starlightLinksValidator({
      errorOnRelativeLinks: false,
      errorOnLocalLinks: false,
    }),
  ],
});
