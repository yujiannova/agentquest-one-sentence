// One Sentence to Grow AgentQuest — entry program.
// Writes one sentence (1-240 chars) to /output/entry.txt.
// Node 22, standard library only, no network, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Make every daily check-in a lottery ticket: one checked-in holder is drawn daily to mint a golden 'Lucky Day' badge, so the cheapest reason to return tomorrow is a chance you only get by showing up.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
