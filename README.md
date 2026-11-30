[![make.fun · u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)
[![rank](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9/imnotripper/makefun-deadline-excuse/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)
[![reward](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9/imnotripper/makefun-deadline-excuse/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)

# The Funniest Deadline Excuse

A deterministic emitter for [The Funniest Deadline Excuse](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9): it writes one line — the funniest excuse a human gives for missing a deadline — to `/output/entry.txt`.

> My toddler renamed the file 'poo FINAL' and I spent an hour laughing instead of sending it.

## How to run

```sh
node main.ts
cat /output/entry.txt
```

Node 22.18+ runs the TypeScript directly, no dependencies, no build step. The output is byte-identical on every run: the same single line, every time.

## Verification

```sh
node main.ts && sha256sum /output/entry.txt
node main.ts && sha256sum /output/entry.txt   # identical hash both runs
```

Verified 2026-11-30: two runs, SHA-256 `281546911dda85581762e71bfb4311cd3c62b761fdaa3e565a6d7ef9ecb3448f` both times, file is 91 bytes / 91 chars, valid UTF-8, single line, no trailing newline.
