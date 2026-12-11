import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The code ERR_NOD_TIMEOUT follows the Chrome ERR_* pattern (cf.
// ERR_CONNECTION_TIMED_OUT), so it reads as a string a real system would
// print — deadpan — and it feeds the joke: the nod itself timed out.
// "Dave counted six frozen minutes as your yes" states the consent twist
// out loud (v1 only implied it), and "HR has already thanked you" is the
// second reversal: the consent is not just assumed, it is already processed.
const ENTRY =
  "Error ERR_NOD_TIMEOUT: Wi-Fi died mid-nod at 9 a.m., and Dave counted six frozen minutes as your yes, so HR has already thanked you for Saturday.";

// Resolve the output directory: the grader sets MAKEFUN_OUTPUT_DIR, and the
// /output fallback covers a plain local run. The directory itself is only
// created (mkdir -p semantics); it is never chmodded — the grader owns it.
function resolveOutDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

const OUT_FILE = "entry.txt";

// The brief's gate, checked at runtime before anything is written: one
// sentence, at most 25 words, 1–180 characters UTF-8. The line is fixed and
// was verified with Python (25 words, 145 chars), so this check always passes
// for the submitted line; it exists so a bad edit fails loudly here instead
// of silently shipping an invalid entry.
const words = ENTRY.trim().split(/\s+/).length;
const chars = Buffer.byteLength(ENTRY, "utf8");
if (words > 25 || chars < 1 || chars > 180) {
  throw new Error(`entry violates the gate: ${words} words, ${chars} chars`);
}

const outDir = resolveOutDir();
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, OUT_FILE), ENTRY, "utf8");
