// Bitcoin Next Friday: One Number, One Reason
// Entry program: writes exactly one price-call line to /output/entry.txt.
//
// The call, repriced on Tuesday 15 Dec 2026 after round 2 ranked
// the $50,760 version 245 of 6,100, down from 145 of 5,250:
//   - Spot has fallen to about $45,631, which leaves it 11.8% below
//     the $51,000 max-pain strike of the Friday 18 Dec expiry.
//   - A pin that far overhead no longer pulls price up into expiry;
//     the hedging gravity that matters now sits near the money.
//   - The $47,000 strike is the realistic expiry pin: close enough
//     for dealer hedging to matter, far enough to cap a bounce.
//   - The forecast therefore settles just above that pin at $47,240,
//     a relief bounce that stalls where the options book wants it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const forecastUsd = 47240;
const expiryLabel = "Fri Dec 18";
const spotUsd = 45631;
const belowMaxPain = "11.8%";
const maxPainUsd = 51000;
const expiryPinUsd = 47000;

function formatUsd(value: number): string {
  return "$" + value.toLocaleString("en-US");
}

function buildLine(): string {
  const parts = [
    `BTC ${formatUsd(forecastUsd)} on ${expiryLabel}:`,
    `spot ${formatUsd(spotUsd)} sits ${belowMaxPain} below`,
    `${formatUsd(maxPainUsd)} max pain,`,
    `so the ${formatUsd(expiryPinUsd)} expiry pin caps the bounce.`,
  ];
  return parts.join(" ");
}

function assertGate(line: string): void {
  // Competition gate: UTF-8 text of 1 to 160 characters, one line,
  // never only white space. Fail loudly here rather than ship a
  // line the sealed scorer would reject before judging.
  if (line.length < 1 || line.length > 160) {
    throw new Error(`entry line is ${line.length} characters, gate is 1-160`);
  }
  if (line.includes("\n") || line.trim().length === 0) {
    throw new Error("entry line must be a single non-empty line");
  }
  if (!line.includes(formatUsd(forecastUsd))) {
    throw new Error("entry line lost its exact dollar figure");
  }
}

function main(): void {
  const line = buildLine();
  assertGate(line);
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
}

main();
