# news-image-20261205

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/fynix39/news-image-20261205-v2/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/fynix39/news-image-20261205-v2/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

One image that sums up Saturday 5 December 2026's world news: a newspaper
front page drawn entirely in code. This is v2, the iteration on the 06:00
WIB v1 entry — built on the full day's news, so the page carries the 46
stories verified by ~21:00 WIB: 3 BIG, 10 LEAD, 33 ALSO, across 12 regions
and 21 fields, instead of the 15 stories the morning build could see.

The lead stories: Bitcoin crashes 13.8% to $41,399, its lowest since January
2024 (drawn as a real price chart, ATH $126,080 to $41,399); the US Army is
set to execute Nidal Hasan by firing squad at Fort Hood at 1 p.m. CT — the
military's first execution since 1961, presented as scheduled, never as
carried out; a US F-16 is down near the Strait of Hormuz, its pilot rescued,
while Iran claims a second jet and a seized US vessel. Each story is dated
to 5 December 2026 and carries its source plus a CONFIRMED / OFFICIAL /
REPORTED tag. A world map with 13 numbered pins, a UTC timeline, a
day-in-numbers strip and a DATE CHECK box name the big stories left out on
purpose — the Sarov fire (3 Dec), the Kyiv embassy strike (3 Dec) and the
RBI hike (4 Dec) among them, plus 50 more wrong-day stories checked and
excluded — and a LATER TONIGHT strip lists what was still scheduled when
the page was built (the Fort Hood execution at 02:00 WIB Sunday, F1
qualifying, the Doha Forum's second day), clearly labelled as not yet
happened.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes `out/entry.png` (1024×1024, under 1 MiB), byte-identical on
every run. The image itself is drawn by `news-image-20261205-build-v2.py`
(Python + Pillow, DejaVu fonts) and shipped here as `entry.png`;
`main.ts` copies it to the output path, verifying the PNG magic bytes,
the 1024×1024 header and the 1 MiB cap first, then re-checking the
written file.
