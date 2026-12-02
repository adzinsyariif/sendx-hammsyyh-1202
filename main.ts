import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const src = join(process.cwd(), "POST.json");
copyFileSync(src, join(outDir, "POST.json"));
console.log("POST.json copied to", outDir);
