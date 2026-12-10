import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "Drop a fork on her linoleum and Mom is already announcing company, sweeping three weeks of unopened mail into the cold oven before the doorbell can prove her right.";

if (entry.length < 1 || entry.length > 200 || entry.includes("\n")) {
  throw new Error(`entry must be one line of 1-200 characters, got ${entry.length}`);
}

const outputPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, { encoding: "utf8", mode: 0o644 });
chmodSync(outputPath, 0o644);

if (readFileSync(outputPath, "utf8") !== entry) {
  throw new Error("output read-back does not match entry");
}
