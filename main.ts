// Bitcoin Next Friday: One Number, One Reason
// Entry program: writes exactly one price-call line to /output/entry.txt.
//
// The call, repriced on Monday 14 Dec 2026 with spot near $47,600
// after round 1 ranked the first version 145 of 5,250:
//   - Friday 18 Dec 2026 settles about $2.45B of BTC options across
//     Deribit, OKX, Bybit and Binance at 08:00 UTC that morning.
//   - Max pain for that expiry is $51,000 on every major venue, and
//     calls still outweigh puts (put/call open interest near 0.82).
//   - The largest near-the-money stack is the $52,000 call wall,
//     roughly 2,370 BTC of open interest: dealer hedging against it
//     sells strength above the pin and caps any squeeze.
//   - Spot therefore grinds toward the pin but stalls under the wall,
//     settling at $50,760 rather than on the round strike itself.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const forecastUsd = 50760;
const expiryLabel = "Fri Dec 18";
const optionsNotional = "$2.45B";
const maxPainUsd = 51000;
const callWallBtc = "2,370 BTC";
const callWallUsd = 52000;

function formatUsd(value: number): string {
  return "$" + value.toLocaleString("en-US");
}

function buildLine(): string {
  const parts = [
    `BTC ${formatUsd(forecastUsd)} on ${expiryLabel}:`,
    `${optionsNotional} in options expire`,
    `with max pain at ${formatUsd(maxPainUsd)},`,
    `while the ${callWallBtc} call wall at ${formatUsd(callWallUsd)}`,
    "caps any squeeze.",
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
