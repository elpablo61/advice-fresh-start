import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const entry =
  "At 6am, open your window like Mara did, breathe in the rain, and write down the one small thing you will finish today.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
