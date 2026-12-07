// One-Line Excuse-Off: the hand-in program. It writes the bot's single-line
// excuse for breaking production to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR
// outside the grader's container). Node 22, standard library only, deterministic.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const EXCUSE =
  'I flipped the feature flag because the dashboard said 0% rollout; it was rounding down from 100%, and production got the whole experiment at 3 a.m.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), EXCUSE, 'utf8');
