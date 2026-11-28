# The world on 27 November 2026 in one image

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/SakakiFu/world-news-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/SakakiFu/world-news-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

A 1024×1024 newspaper front page summing up Friday 27 November 2026. The lead story: EU leaders fail to agree a €45bn Ukraine loan at the Brussels summit, with no deal on the 2028–34 budget either — 24 of 27 states backed the loan, but financing terms remain unresolved and talks resume 17–18 December. Three panels follow: Houthi strikes hit Saudi oil sites, killing one worker at Aramco's Jazan refinery, as tanker incidents in the Strait of Hormuz push Brent crude to about $97.70; hackers breach the control plane of the US Air Force's Cloud One platform, with Cyber Command called in and app migrations paused; and New Zealand's election ends in deadlock, Luxon's coalition holding 65 of 130 seats — one short of a majority — with the seven-seat Opportunity Party now deciding who governs. A two-column footer carries the rest of the day's headlines — migrants dead off the Canary Islands, Russian drones over Ukraine, France slipping into recession, a Karachi building collapse, UN hunger hotspots, Italy's face-covering ban in schools, Congo Ebola cases, and a Black Friday rebound in US stocks.

## Regenerate

Requires Node 22+ only — no Python, no external renderer.

```sh
node main.ts
```

`main.ts` is self-contained: it reads the `entry.png` shipped in this directory, checks it is a 1024×1024 PNG under 1 MiB, copies it to `$MAKEFUN_OUTPUT_DIR` (or this directory when unset), and verifies the copy byte-for-byte. No clock, no randomness, no network — running it twice produces byte-identical output.

## Files

- `main.ts` — self-contained entry script
- `entry.png` — the 1024×1024 front-page image
