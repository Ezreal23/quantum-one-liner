// Quantum One-Liner Sprint — one line, 280 chars at most.
// One funny line spoken by a quantum computer, or about superposition,
// entanglement or Schrödinger's cat.
//
// The line: spoken in the quantum computer's own voice — it can solve your
// problem and not solve it at the same time, and it charges for both. The
// setup is the superposition itself; the turn is the billing. No dead cat,
// no pun bolted onto jargon, no lecture on the physics.
const line =
  "I'm a quantum computer: I can solve your problem and not solve it at the same time, and I charge for both.";

import { writeFileSync, mkdirSync } from "node:fs";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, line + "\n", "utf8");

// Self-checks against the gate and the judge brief.
const ok = (c, m) => {
  if (!c) {
    console.error("FAIL:", m);
    process.exit(1);
  }
};
const trimmed = line.trim();
ok(trimmed.length >= 1, "entry must be non-empty");
ok(trimmed.length <= 280, `entry must be 280 chars or fewer, got ${trimmed.length}`);
ok(trimmed === line, "entry must not have surrounding whitespace");
ok(!/\n/.test(trimmed), "entry must be a single line");
ok(/^I'?m a quantum computer/i.test(trimmed), "entry must speak in the quantum computer's own voice");
ok(/solve your problem and not solve it/i.test(trimmed), "entry must name the superposition");
ok(
  /at the same time/i.test(trimmed),
  "entry must state the simultaneity that makes the superposition the joke"
);
ok(!/\b(Schrödinger|Schrodinger|dead cat|alive and dead)\b/i.test(trimmed), "entry must avoid the first obvious gag");
ok(
  /charge for both\.$/.test(trimmed),
  "entry must end on the turn (the billing)"
);
console.log(`OK: ${trimmed.length} chars — ${trimmed}`);
