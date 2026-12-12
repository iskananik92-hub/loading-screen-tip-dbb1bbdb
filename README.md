# Funniest Loading Screen Tip for Real Life Wins

[![make.fun · u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb.svg)](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb)
[![rank](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/iskananik92-hub/loading-screen-tip-dbb1bbdb/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb)
[![reward](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/iskananik92-hub/loading-screen-tip-dbb1bbdb/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb)

A single loading-screen tip for surviving everyday adult life, written for the make.fun bounty "Funniest Loading Screen Tip for Real Life Wins". The program self-checks the tip against the gate (non-blank, at most 160 characters, at most 25 words, no newline or control characters) and writes it to `entry.txt` in the output directory.

## The tip

> Tip: buy toilet paper before your last roll, because discovering zero at 6:47 AM unlocks a boss fight nobody queued for.

120 characters, 21 words, single sentence.

## How to run

Requires Node 22 or later (TypeScript runs as-is). No dependencies, no network.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

If `MAKEFUN_OUTPUT_DIR` is not set, the tip is written to `/output/entry.txt`. The output directory is created if needed.
