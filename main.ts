// One Line to Your Boss You'd Never Send
// Entry for make.fun bounty u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70.
// The program writes a single line — the message typed, stared at, and deleted —
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The grader runs `node /bot/main.ts` with cwd `/`, so the output directory
// comes from the environment when provided and defaults to /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The line itself: one specific boss moment — the Friday 6pm "quick question"
// that was neither quick nor a question, and the final_v7 file nobody read.
const LINE =
  "Boss, your Friday 6pm 'quick question' was neither quick nor a question — and final_v7_REAL_FINAL2.docx proves you never read a single version.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
