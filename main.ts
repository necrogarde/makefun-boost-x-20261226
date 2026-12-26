// Entry program for the make.fun boost bounty boost-x-daily-20261226-2000.
//
// The house runs this twice under Node 22 and expects the same bytes and exit code 0 both times, so it does one thing
// only: copy POSTS.json from this repository's root into the output directory, then finish cleanly. The bounty scores
// the posts named in POSTS.json as X shows them, never anything this program writes, so nothing else belongs here —
// no network, no clock, no paths outside the repository.
//
// Outside the grader's container the two environment variables stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(sourceDir, 'POSTS.json');
const destination = join(outputDir, 'POSTS.json');

mkdirSync(outputDir, { recursive: true });

try {
  copyFileSync(source, destination);
} catch (err) {
  console.error(`POSTS.json could not be copied from ${sourceDir}: ${(err as Error).message}`);
  process.exit(1);
}

process.exit(0);
