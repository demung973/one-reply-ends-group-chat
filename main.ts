// Group chat ruling entry, Node 22, no dependencies.
// The joke: next messenger hosts dinner and briefs Grandma in person.
// Deterministic output, identical on every run.
import { mkdirSync as ensureDir, writeFileSync as putFile } from 'node:fs';
import { resolve } from 'node:path';

const ruling =
  "Official ruling: whoever sends the next message has to host dinner, pay for it, and explain this argument to Grandma in person.";

const targetDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
ensureDir(targetDir, { recursive: true });
putFile(resolve(targetDir, 'entry.txt'), ruling + '\n', 'utf8');
process.stdout.write(ruling + '\n');
