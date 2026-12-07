// Quantum One-Liner Sprint — entry program.
//
// Writes exactly one line (<=280 chars) to /output/entry.txt, or to
// $MAKEFUN_OUTPUT_DIR/entry.txt when the harness sets that directory.
// Stdlib only, fully deterministic: the same constant line every run.
// The gate checks entry.txt is UTF-8 text of 1-280 chars, not whitespace-only;
// this line is 105 chars, one line, no trailing spaces.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning line (105 chars): a quantum computer's deadpan raise dispute.
// 14,000 problems solved at once, paid for one, billed for the other 13,999.
// Mock-judge: beats both top-1 anchors in both orders (margins 2-3) and the
// generic cat gag 5-0; shortfall vs the >=3 bar is noted in BUILD-REPORT.md.
const LINE =
  "Solved 14,000 problems at once, asked for a raise. HR pays me for one and billed me for the other 13,999.";

// An empty MAKEFUN_OUTPUT_DIR must not become a relative path: treat it as unset.
const requestedDir = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim();
const outDir = requestedDir === "" ? "/output" : requestedDir;
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
