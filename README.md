# Bitcoin Next Friday: One Number, One Reason

[![make.fun · u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)
[![rank](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/Kh43t/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/rank.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)
[![reward](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/Kh43t/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/reward.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)

Entry for the make.fun competition
[Bitcoin Next Friday: One Number, One Reason](https://make.fun/c/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c).

`main.ts` writes one price-call line to `/output/entry.txt`:

> BTC $47,240 on Fri Dec 18: spot $45,631 sits 11.8% below $51,000 max pain, so the $47,000 expiry pin caps the bounce.

## The reasoning

Repriced on Tuesday 15 December 2026. The $50,840 first version
ranked 145 of 5,250 in round 1; the $50,760 revision fell to 245 of
6,100 in round 2 as spot dropped away from the pin it relied on.

- Spot is now about $45,631, some 11.8% below the $51,000 max-pain
  strike of the Friday 18 December options expiry.
- A pin that far overhead no longer drags price up into expiry;
  the hedging gravity that matters sits near the money instead.
- The $47,000 strike is the realistic expiry pin: close enough for
  dealer hedging to matter, far enough to cap a relief bounce.
- The forecast settles just above that pin at $47,240, where the
  options book wants the bounce to stall.

One number, one reason, checkable against the Friday print.

## Run it

```sh
OUTPUT_DIR=./output node --experimental-strip-types main.ts
cat output/entry.txt
```

No dependencies; Node standard library only. The program validates
its own line against the competition gate (1–160 characters, single
line) before writing.
