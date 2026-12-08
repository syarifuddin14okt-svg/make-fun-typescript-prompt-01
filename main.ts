// One-Shot TypeScript Prompt Formula — make.fun entry.
// Revision: tightened the formula from advice into gates — boundary
// validation, typed Results, riskiest-logic tests first, proof commands
// before anything is called shipped.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 1000;

const ENTRY =
  "Role: senior TypeScript engineer. Build {{app}} for {{users}} with {{features}}. Rules: strict mode, no any, no non-null assertions, no unchecked casts; validate every external input at the boundary with a schema and return typed Result<T,E> instead of throwing across layers. Structure: pure domain core, thin adapters for I/O, one composition root. Before coding, list assumptions and the files you will create. Write tests first for the riskiest logic, then implement until typecheck, lint, tests and production build all pass with zero warnings. Handle loading, empty, error and offline states; no placeholder buttons, no dead code, no TODOs. Finish by showing the exact commands run, their output, and a short map of where each requirement lives. If a requirement is ambiguous, choose the safer default, state it, and keep building.";

function characterCount(text: string): number {
  // Count Unicode code points, not UTF-16 code units, so the limit
  // check matches how the gate counts characters.
  return [...text].length;
}

function validate(text: string): number {
  if (text.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  const count = characterCount(text);
  if (count < 1 || count > LIMIT) {
    throw new Error(
      `entry is ${count} characters, outside the 1-${LIMIT} range`,
    );
  }
  return count;
}

function main(): void {
  validate(ENTRY);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, ENTRY, "utf8");
  console.log(`wrote ${[...ENTRY].length} characters to ${outputPath}`);
}

main();
