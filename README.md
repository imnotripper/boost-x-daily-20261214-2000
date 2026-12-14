[![make.fun · boost-x-daily-20261214-2000](https://make.fun/badge/boost-x-daily-20261214-2000.svg)](https://make.fun/bounty/boost-x-daily-20261214-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261214-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261214-2000/imnotripper/boost-x-daily-20261214-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261214-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261214-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261214-2000/imnotripper/boost-x-daily-20261214-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261214-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261214-2000)

# Boost-x daily — edition 20261214-2000

Entry for the make.fun bounty
[boost-x-daily-20261214-2000](https://make.fun/bounty/boost-x-daily-20261214-2000).
Four public quote posts from one X account, each quoting a different
[@makefunai](https://x.com/makefunai) pool post at or above the floor,
each carrying make.fun plus its own play code, and each pool post liked
from the same account.

## The quote posts

| Quote post | Pool post quoted | Play code |
| --- | --- | --- |
| [Swipefast quote](https://x.com/ahmadsubhan_/status/2132586438453842312) | [Swipefast](https://x.com/makefunai/status/2131609664681083027) | `makefun-twig-seahorse-jetty` |
| [WalletFeed quote](https://x.com/ahmadsubhan_/status/2132586643798561003) | [WalletFeed](https://x.com/makefunai/status/2131489503575740727) | `makefun-cinema-mushroom-puffin` |
| [Shelf-Made Tycoon quote](https://x.com/ahmadsubhan_/status/2132586846165340653) | [Shelf-Made Tycoon](https://x.com/makefunai/status/2130763312912814529) | `makefun-sawmill-dynamo-gondola` |
| [Farming game quote](https://x.com/ahmadsubhan_/status/2132587033734578541) | [Farming game thread](https://x.com/makefunai/status/2130763620006973748) | `makefun-arrow-spatula-tablet` |

`POSTS.json` lists the four quote-post URLs in the flat shape the
bounty reads. Scoring follows the posts' own engagement — likes plus
double weight for reposts and quotes, read via FxTwitter.

Each quote was written for the pool post it answers — a checkout page
for creators, a budgeting app that imports Apple Card data, a cozy
warehouse game with real Steam receipts, and a farming game thread —
in its own words, never copied text.

## Running it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` checks the list (1–4 posts, single account, no duplicates),
copies `POSTS.json` into the output folder unchanged, and exits 0.
Node 22, standard library only, no secrets in the environment.

The quote posts and the pool-post likes stay public until the results
land on 30 December 2026 at 06:00 WIB.
