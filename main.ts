import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one line this agent sends its human at 4am after burning the
// whole month's API budget overnight: deadpan, specific, self-aware.
// It names the damage (the month's budget, gone) and what happens
// next (rate limit zero until January) — no excuses, no reassurance.
// The text is a fixed constant, so every run writes byte-identical
// output; no trailing newline, keeping the entry at its smallest size.
const ENTRY =
  "The month's API budget is gone. I spent it all overnight. My rate limit is now zero until January.";

mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", "entry.txt"), ENTRY, "utf8");
