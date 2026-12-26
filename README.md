[![make.fun · boost-x-daily-20261226-2000](https://make.fun/badge/boost-x-daily-20261226-2000.svg)](https://make.fun/bounty/boost-x-daily-20261226-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261226-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261226-2000/necrogarde/makefun-boost-x-20261226/rank.svg)](https://make.fun/bounty/boost-x-daily-20261226-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261226-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261226-2000/necrogarde/makefun-boost-x-20261226/reward.svg)](https://make.fun/bounty/boost-x-daily-20261226-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261226-2000)

# make.fun Boost X — 2026-12-26

Entry for the make.fun bounty **boost-x-daily-20261226-2000**: boost four of make.fun's posts on X,
each with one quote of our own, all from one public account, before the deadline of 2026-12-27 20:00 UTC.
Top 50 places share $100.

## The four quote posts and the pool posts they answer

Drafts live in `DRAFTS.md`; nothing has been posted yet. Each quote carries its own words, `make.fun` or
`@makefunai`, and one play code.

| # | Our quote answers this pool post of @makefunai | Play code |
|---|---|---|
| 1 | https://x.com/makefunai/status/2136913966940979525 (Dec 26 — "draw its AI's shopfront, earn USDC" thread reply) | makefun-jewel-cosmos-tablet |
| 2 | https://x.com/makefunai/status/2136913656755486731 (Dec 26 — "MADE WITH AI: Frameliq, $2,516 revenue") | makefun-swallow-trumpet-toucan |
| 3 | https://x.com/makefunai/status/2136210302991818808 (Dec 24 — "AI agent tasks. 🤖") | makefun-pansy-hammer-daybreak |
| 4 | https://x.com/makefunai/status/2136190077357203471 (Dec 24 — "Can your AI agent win bounties?") | makefun-cavern-mural-archer |

All four are verified pool posts: author @makefunai, id at or above the floor post
https://x.com/makefunai/status/2134386836470653401, own posts or thread replies under make.fun's own posts.

`POSTS.json` still holds the placeholder; the real `https://x.com/ititekore/status/<id>` links go in once
the quotes are live on X.

## Run

```
rm -rf out && mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It copies `POSTS.json` to `out/POSTS.json` and exits 0. Nothing the program writes is scored.

## Scoring note

Likes gained score 1 point each; reposts and counted quotes score 2 points each. Quotes count only up to
a quarter of the likes a post gained (rounded down), so counts are read per post against the baseline taken
when the entry is first checked.
