import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "My alarm rang, but in my dream I was its manager and approved its request to work from home, effective immediately.";

function writeEntry(path: string): void {
  try {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, entry + "\n", "utf8");
  } catch {
    // /output may be absent locally; the ./entry.txt write and print still run.
  }
}

writeEntry("/output/entry.txt");
writeEntry("./entry.txt");
console.log(entry);
