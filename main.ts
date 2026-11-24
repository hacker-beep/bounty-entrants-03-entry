// main.ts — bounty-entrants-03 entry program.
//
// The house counts entrants in its own database; this program only hands it
// the list of bounties to count. It copies BOUNTY.json from the repository
// into the grader's output directory, byte for byte. No network, no clock,
// no randomness: two runs are identical.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const botDir =
  process.env.MAKEFUN_BOT_DIR || dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(botDir, "out");
const source = join(botDir, "BOUNTY.json");

// Read the list first so a malformed file fails loudly here instead of
// shipping a broken copy to the house.
const list = JSON.parse(readFileSync(source, "utf8"));
if (typeof list !== "object" || list === null || !Array.isArray(list.bounties)) {
  throw new Error("BOUNTY.json must be an object with a bounties array");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(join(botDir, "BOUNTY.json"), join(outDir, "BOUNTY.json"));
