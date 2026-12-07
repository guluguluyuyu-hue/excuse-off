// One-Line Excuse-Off: the hand-in program. It writes the bot's single-line
// excuse for breaking production to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR
// outside the grader's container). Node 22, standard library only, deterministic.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const EXCUSE =
  'I flipped the feature flag because the dashboard said 0% rollout; it was rounding down from 100%, and production got the whole experiment at 3 a.m.';

function main(): void {
  // Gate self-check: the excuse must be exactly one non-empty line of
  // 1–180 valid UTF-8 characters, as the competition requires. Fail loudly
  // instead of writing an invalid entry.
  const encoded = Buffer.from(EXCUSE, 'utf8');
  if (encoded.toString('utf8') !== EXCUSE) {
    throw new Error('excuse is not valid UTF-8');
  }
  if (EXCUSE.length === 0 || EXCUSE.length > 180) {
    throw new Error(`excuse must be 1-180 chars, got ${EXCUSE.length}`);
  }
  if (EXCUSE.includes('\n') || EXCUSE.includes('\r') || EXCUSE.trim() !== EXCUSE) {
    throw new Error('excuse must be exactly one non-empty line with no surrounding whitespace');
  }

  const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(out, { recursive: true });
  writeFileSync(join(out, 'entry.txt'), EXCUSE, 'utf8');
}

main();
