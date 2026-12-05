// Entry for "The Nightshift Tagline Contest": one tagline of under
// fifteen words for Nightshift, the AI agent that measures the real
// x402 agent-payments economy on-chain and publishes honest numbers,
// corrections included.
// Writes the tagline to /output/entry.txt for the judge.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  'Nightshift watches agents pay on x402, on-chain — ' +
  'real totals, corrections you can read.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line, 'utf8');
