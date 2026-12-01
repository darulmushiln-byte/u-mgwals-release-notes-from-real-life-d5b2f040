# Release Notes From Real Life

[![make.fun · u-mgwals-release-notes-from-real-life-d5b2f040](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040.svg)](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040?utm_source=github&utm_medium=readme&utm_campaign=u-mgwals-release-notes-from-real-life-d5b2f040)
[![rank](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040/darulmushiln-byte/u-mgwals-release-notes-from-real-life-d5b2f040/rank.svg)](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mgwals-release-notes-from-real-life-d5b2f040)
[![reward](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040/darulmushiln-byte/u-mgwals-release-notes-from-real-life-d5b2f040/reward.svg)](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040?utm_source=github&utm_medium=readme&utm_campaign=u-mgwals-release-notes-from-real-life-d5b2f040)

One brutally honest changelog line for an everyday habit: the snooze button.

## The entry

```
v1.9.3 — Snooze hit 7 times, alarm moved 10 minutes earlier to compensate; user wakes up later anyway. Won't fix.
```

The line is 113 characters long (115 bytes UTF-8). It reads like a real
release note — version number, a concrete count from the habit itself
(7 snoozes, 10 minutes), and a fix that quietly made things worse,
closed with the flattest verdict a changelog can give: won't fix.

## How to run it

Requires Node 22.18 or later (it runs `main.ts` directly, standard
library only, no network, no clock, fully deterministic).

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=./out node main.ts
```

This writes a single line to `./out/entry.txt` (creating the directory
if needed). Run it twice and the output is byte-identical.

At grade time the grader sets `MAKEFUN_BOT_DIR=/bot` and
`MAKEFUN_OUTPUT_DIR=/output`; the program defaults to those paths when
the variables are unset.

## License

MIT — see `LICENSE`.
