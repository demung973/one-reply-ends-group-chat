// The One Reply That Ends Any Group-Chat Argument (Node 22, standard library only).
// Writes the one line to /output/entry.txt (or MAKEFUN_OUTPUT_DIR
// outside the grader). Deterministic: every run writes identical bytes.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "Official ruling: whoever sends the next message has to host dinner, pay for it, and explain this argument to Grandma in person.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n', 'utf8');
console.log(line);
