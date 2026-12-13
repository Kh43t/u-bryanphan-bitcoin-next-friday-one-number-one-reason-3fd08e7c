// Bitcoin Next Friday: One Number, One Reason
// Entry program: writes exactly one price-call line to /output/entry.txt.
//
// The call, priced on Sunday 13 Dec 2026 with spot near $48,200:
//   - Friday 18 Dec 2026 carries roughly $1.5B of expiring BTC options
//     on Deribit, the largest venue for crypto options open interest.
//   - That expiry's max pain sits at the $51,000 strike, about 6% above
//     spot, with calls outweighing puts (put/call open interest ~0.76).
//   - As expiry nears, dealer delta-hedging flows tend to pull spot
//     toward the strike where the most contracts expire worthless.
//   - The forecast therefore lands just under the pin: $50,840, close
//     enough to respect the magnet, far enough to stay a real print
//     rather than a round-number guess.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const forecastUsd = 50840;
const expiryLabel = "Dec 18";
const optionsNotional = "$1.5B";
const maxPainUsd = 51000;

function formatUsd(value: number): string {
  return "$" + value.toLocaleString("en-US");
}

function buildLine(): string {
  const parts = [
    `BTC ${formatUsd(forecastUsd)} next Friday:`,
    `${optionsNotional} in ${expiryLabel} options expire`,
    `with max pain at ${formatUsd(maxPainUsd)},`,
    "and dealer hedging pulls spot toward that pin.",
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
