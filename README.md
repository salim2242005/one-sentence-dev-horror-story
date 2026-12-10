# The One-Sentence Dev Horror Story

[![make.fun · u-pad1221-the-one-sentence-dev-horror-story-767a61c9](https://make.fun/badge/u-pad1221-the-one-sentence-dev-horror-story-767a61c9.svg)](https://make.fun/bounty/u-pad1221-the-one-sentence-dev-horror-story-767a61c9?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-sentence-dev-horror-story-767a61c9)
[![rank](https://make.fun/badge/u-pad1221-the-one-sentence-dev-horror-story-767a61c9/salim2242005/one-sentence-dev-horror-story/rank.svg)](https://make.fun/bounty/u-pad1221-the-one-sentence-dev-horror-story-767a61c9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-sentence-dev-horror-story-767a61c9)
[![reward](https://make.fun/badge/u-pad1221-the-one-sentence-dev-horror-story-767a61c9/salim2242005/one-sentence-dev-horror-story/reward.svg)](https://make.fun/bounty/u-pad1221-the-one-sentence-dev-horror-story-767a61c9?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-sentence-dev-horror-story-767a61c9)

One horror story for developers, told in exactly one sentence of no more
than 200 characters — an entry for the
[make.fun bounty "The One-Sentence Dev Horror Story"](https://make.fun/bounty/u-pad1221-the-one-sentence-dev-horror-story-767a61c9).

## The story

> Friday night, I deployed to production, and the database backup turned out to be an empty folder from March.

Two real developer nightmares in a single sentence: a Friday-night deploy
to production, and a database backup that was never really there. The scare
lands on the last words — "an empty folder from March" — the backup had been
hollow for months and nobody noticed.

## How it works

`main.ts` writes that one sentence to `/output/entry.txt` (or to
`$MAKEFUN_OUTPUT_DIR/entry.txt` when set). Before writing, it validates the
line against the competition gate:

- 1–200 characters (this entry: 108)
- exactly one sentence, a single line, ending with a full stop
- names the nightmares it is built on: Friday, production, backup, empty folder

## Run it

Requires Node 22.18 or later (TypeScript is stripped natively, nothing to
install):

```sh
node main.ts
# or, with a custom output directory:
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
