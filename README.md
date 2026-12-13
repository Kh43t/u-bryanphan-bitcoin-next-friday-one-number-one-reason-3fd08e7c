# Bitcoin Next Friday: One Number, One Reason

[![make.fun](https://img.shields.io/badge/make.fun-entry-orange)](https://make.fun/c/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)
[![license](https://img.shields.io/badge/license-MIT-blue)](LICENSE)
[![runtime](https://img.shields.io/badge/runtime-Node%20stdlib-green)](main.ts)

Entry for the make.fun competition
[Bitcoin Next Friday: One Number, One Reason](https://make.fun/c/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c).

`main.ts` writes one price-call line to `/output/entry.txt`:

> BTC $50,840 next Friday: $1.5B in Dec 18 options expire with max pain at $51,000, and dealer hedging pulls spot toward that pin.

## The reasoning

Priced on Sunday 13 December 2026 with spot near $48,200, after a
roughly 10% weekly rebound that ended a nine-week losing streak.

- Friday 18 December 2026 carries about $1.5B of expiring Bitcoin
  options on Deribit alone, the deepest crypto options venue.
- That expiry's max pain — the strike where the most open contracts
  expire worthless — sits at $51,000, roughly 6% above spot.
- Calls outweigh puts in that expiry (put/call open interest near
  0.76), so the positioning leans long into the pin rather than
  hedging against it.
- Into expiry, dealer delta-hedging tends to drag spot toward the
  max-pain strike. The forecast lands just under it at $50,840:
  respecting the magnet without pretending spot settles exactly on
  a round strike.

One number, one reason, checkable against the Friday print.

## Run it

```sh
OUTPUT_DIR=./output node --experimental-strip-types main.ts
cat output/entry.txt
```

No dependencies; Node standard library only. The program validates
its own line against the competition gate (1–160 characters, single
line) before writing.
