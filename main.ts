import { mkdirSync, writeFileSync } from "node:fs";

// The call: Bitcoin over AI stocks for the next twelve months.
// Revised for conviction and image: AI shares are priced for perfection
// and must earn back a mountain of capex, while Bitcoin's supply cannot
// expand, so steady ETF demand alone can lift it. One line, no hedge.
const line =
  "Bitcoin beats AI stocks over the next 12 months: AI is priced for perfection and must earn back a mountain of capex, while fixed-supply Bitcoin needs only ETF demand.";

// Fail loudly rather than submit something the gate would refuse:
// exactly one non-blank line of 1-180 characters.
const count = [...line].length;
if (!line.trim() || count > 180 || /[\r\n]/.test(line)) {
  throw new Error(`line must be one line of 1-180 characters, got ${count}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`Wrote /output/entry.txt (${count} characters)`);
