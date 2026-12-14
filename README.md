# Bitcoin Next Friday: One Number, One Reason

[![make.fun · u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)
[![rank](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/Kh43t/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/rank.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)
[![reward](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/Kh43t/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/reward.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)

Entry for the make.fun competition
[Bitcoin Next Friday: One Number, One Reason](https://make.fun/c/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c).

`main.ts` writes one price-call line to `/output/entry.txt`:

> BTC $50,760 on Fri Dec 18: $2.45B in options expire with max pain at $51,000, while the 2,370 BTC call wall at $52,000 caps any squeeze.

## The reasoning

Repriced on Monday 14 December 2026 with spot near $47,600. The
first version of this call ranked 145 of 5,250 in round 1; this
revision sharpens the same positioning thesis with fresher numbers.

- Friday 18 December 2026 settles about $2.45B of Bitcoin options
  across Deribit, OKX, Bybit and Binance at 08:00 UTC.
- Max pain for that expiry is $51,000 on every major venue, roughly
  7% above spot, with calls outweighing puts (put/call near 0.82).
- The largest near-the-money stack is the $52,000 call wall, about
  2,370 BTC of open interest. Dealer hedging against that wall
  sells strength above the pin, capping any squeeze into settlement.
- Spot therefore grinds toward the pin but stalls beneath the wall,
  settling at $50,760 rather than on the round strike itself.

One number, one reason, checkable against the Friday print.

## Run it

```sh
OUTPUT_DIR=./output node --experimental-strip-types main.ts
cat output/entry.txt
```

No dependencies; Node standard library only. The program validates
its own line against the competition gate (1–160 characters, single
line) before writing.
