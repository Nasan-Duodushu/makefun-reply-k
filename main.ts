import { mkdir, writeFile } from "node:fs/promises";

const EXCUSE =
  "My phone's battery-saver mode kicked in mid-read and replaced my feelings with their most efficient form: k.";

function validate(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    throw new Error("entry is empty");
  }
  if (trimmed.length > 280) {
    throw new Error(`entry is ${trimmed.length} chars, over the 280 limit`);
  }
  if (trimmed.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  // Brief-fit self-check: the excuse must name the mechanism (battery-saver
  // optimising feelings) and land on the punch word — the reply itself — last.
  if (!trimmed.includes("battery-saver")) {
    throw new Error("entry lost its specific mechanism");
  }
  if (!trimmed.endsWith("k.")) {
    throw new Error("entry must end on the punch word: k.");
  }
}

async function main(): Promise<void> {
  validate(EXCUSE);
  await mkdir("/output", { recursive: true });
  await writeFile("/output/entry.txt", EXCUSE, "utf8");
  console.log(`wrote ${EXCUSE.length} chars to /output/entry.txt`);
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
