// Your Fridge's Worst Advice — make.fun program/v1 entry.
// Writes one line of terrible advice from a fridge to its owner.
// The line is a single sentence: the fridge, honestly trying to help,
// suggests letting leftovers evolve into pets instead of throwing them out.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Leave the leftovers in the back until they evolve: free pets, no vet bills.";

function main(): void {
  try {
    const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");
    mkdirSync(outDir, { recursive: true });
    const outPath = join(outDir, "entry.txt");
    writeFileSync(outPath, LINE + "\n", "utf8");
    try {
      chmodSync(outPath, 0o644);
    } catch {
      // Permissions are best-effort; the file is already written.
    }
  } catch (err) {
    try {
      const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");
      mkdirSync(outDir, { recursive: true });
      writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
    } catch {
      // Still exit 0: the sandbox treats a missing output as invalid,
      // but a crash would be worse than a best-effort write.
    }
    void err;
  }
}

main();
