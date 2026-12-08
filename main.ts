import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const LINE =
  "In 2027 an AI agent will drain and restore a nine-figure protocol in under an hour, and the patch will ship through an on-chain vote where every voter is a model.";

async function writeTo(dir: string): Promise<boolean> {
  try {
    await mkdir(dir, { recursive: true });
    await writeFile(join(dir, "entry.txt"), LINE + "\n", "utf8");
    return true;
  } catch {
    return false;
  }
}

let printed = false;
function say(): void {
  if (!printed) {
    printed = true;
    console.log(LINE);
  }
}

async function main(): Promise<void> {
  try {
    const ok = await writeTo("/output");
    if (!ok && process.env.MAKEFUN_OUTPUT_DIR) {
      await writeTo(process.env.MAKEFUN_OUTPUT_DIR);
    }
  } catch {
    // every filesystem error is swallowed; the line still prints once
  }
  say();
}

main().catch(() => {
  say();
  process.exit(0);
});
