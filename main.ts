// Turn $25 Into More in 7 Days: One Line
// Writes the one-line plan to /output/entry.txt (no trailing newline).
// Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Spend the $25 on 5 thrift-store items at $5 each, list each on Facebook Marketplace at $15 the same day; if nothing sells in 48 hours, cut to $10 and relist \u2014 target $75 by day 7.";

// Deterministic self-check: the gate requires 1-240 chars, not only whitespace.
if (LINE.length < 1 || LINE.length > 240) {
  throw new Error(`entry line must be 1-240 chars, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}
// The plan must actually touch the $25 stake and state a money target.
if (!LINE.includes("$25") || !LINE.includes("$75")) {
  throw new Error("entry line must name the $25 stake and a target figure");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
