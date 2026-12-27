// Second step after a snapshot refresh.
//
// The snapshot is generated from the Core registry by the ecosystem-registry
// package in bitcoinuniverseio/docs-platform. Some of its sentences name a
// database or a program in brackets. Those names help nobody who reads this
// site, so they are taken out here. Facts are never changed.
//
// Run: node scripts/clean-capability-snapshot.mjs <generated-snapshot.json>
// Then: node scripts/generate-protocol-pages.mjs

import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const OUT = fileURLToPath(new URL('../src/data/capability-snapshot.json', import.meta.url));
const INTERNAL = / \((?:bitcoinuniverse_[^)]*|rockshrew[^)]*|index-[a-z]+)\)/g;

const source = process.argv[2];
if (!source) {
  console.error('Pass the generated snapshot file.');
  process.exit(2);
}
const text = await readFile(source, 'utf8');
const removed = [...text.matchAll(INTERNAL)].map((match) => match[0].trim());
await writeFile(OUT, `${JSON.stringify(JSON.parse(text.replace(INTERNAL, '')), null, 2)}\n`);
console.log(`Snapshot written. Internal names removed: ${removed.length}.`);
