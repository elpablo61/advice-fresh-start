import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const entry =
  "At 6am, Mara opened her new flat's window, smelled rain, and wrote the one small thing she would finish today.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
