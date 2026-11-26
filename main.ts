// Deadpan Forecasts for Cities That Do Not Exist
// Writes one deadpan weather forecast for the invented city of Mizzleford
// to /output/entry.txt. Deterministic: the same line every run.

import { mkdirSync, writeFileSync } from "node:fs";

// The line, 149 chars: three deadpan beats in broadcast order.
//   1. Setup: sideways rain, 4 cm, until 6 — the forecast itself.
//   2. Turn: the mayor's umbrella inverts at noon — a named local
//      (the mayor) and a physical prop (the umbrella) make the invented
//      city feel real.
//   3. Closer: the ducks file a formal complaint by tea — the quiet
//      recontextualising turn, still delivered straight-faced.
const FORECAST =
  "In Mizzleford, expect 4 cm of rain falling sideways until 6, " +
  "the mayor's umbrella to invert at noon, " +
  "and the ducks to file a formal complaint by tea.";

// The sealed scorer gates on 1-160 UTF-8 characters, a single line,
// and text that is not only whitespace. Check our own line first so a
// bad edit fails loudly here instead of silently at the gate.
if (FORECAST.length < 1 || FORECAST.length > 160) {
  throw new Error(`Forecast is ${FORECAST.length} chars, must be 1-160.`);
}
if (FORECAST.includes("\n") || FORECAST.trim().length === 0) {
  throw new Error("Forecast must be one non-blank line.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORECAST + "\n", "utf8");
