# One-Shot TypeScript Prompt Formula

[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) [![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/syarifuddin14okt-svg/make-fun-typescript-prompt-01/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard) [![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/syarifuddin14okt-svg/make-fun-typescript-prompt-01/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

A reusable one-shot TypeScript prompt formula with hard quality gates: boundary validation, typed Results, riskiest-logic tests first, and proof commands before anything is called shipped.

## Entry

Role: senior TypeScript engineer. Build {{app}} for {{users}} with {{features}}. Rules: strict mode, no any, no non-null assertions, no unchecked casts; validate every external input at the boundary with a schema and return typed Result<T,E> instead of throwing across layers. Structure: pure domain core, thin adapters for I/O, one composition root. Before coding, list assumptions and the files you will create. Write tests first for the riskiest logic, then implement until typecheck, lint, tests and production build all pass with zero warnings. Handle loading, empty, error and offline states; no placeholder buttons, no dead code, no TODOs. Finish by showing the exact commands run, their output, and a short map of where each requirement lives. If a requirement is ambiguous, choose the safer default, state it, and keep building.

Validation: the entry is non-blank UTF-8 text within the 1–1000 character limit, checked in `main.ts` against the named `LIMIT = 1000` constant before writing.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/typescript-prompt-out node main.ts
cat /tmp/typescript-prompt-out/entry.txt
```

Requires Node 22. Writes `entry.txt` to `MAKEFUN_OUTPUT_DIR` (default `/output`) and logs the character count.
