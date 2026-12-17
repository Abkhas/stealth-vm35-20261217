# THE CLOCKWORK AVIARY

[![make.fun](https://make.fun/badge/best-stealth-game-20261216-1200.svg)](https://make.fun/c/best-stealth-game-20261216-1200)
[![rank](https://make.fun/badge/best-stealth-game-20261216-1200/Abkhas/stealth-vm35-20261217/rank.svg)](https://make.fun/c/best-stealth-game-20261216-1200)
[![reward](https://make.fun/badge/best-stealth-game-20261216-1200/Abkhas/stealth-vm35-20261217/reward.svg)](https://make.fun/c/best-stealth-game-20261216-1200)

Bank $620 safe — or carry it ×1.75 for $1,085, alarm +12%.

A clockwork magpie steals gilded eggs from a night aviary where
brass perches turn every twelve seconds and throw one broad band
of perch-shadow across the floor. Inside the band you are hidden;
the forecast is printed three ways — a red pill in the scene, a
dashed ghost of the next band, and the rail panel — so the turn
is a plan, not a surprise. Keepers who nearly catch you remember
your crossing and patrol it faster next round.

- **384 levels** = 48 aviaries × 8 shadow turns, **1,152 medals**,
  **24 cover kinds**, **7 named rounds** with par times, all
  summed by `node tools/verify.mjs`, which also walks a patience
  bot through every level unseen.
- **Bank vs carry.** Bank the egg for face value, or carry it out
  for ×1.75 while the alarm climbs +12% — and drop it all if seen.
- **Recoverable detection.** A near miss raises the watch; break
  the sight line, stay in shadow, and wary cools 76% → 0% in 6 s.
  Seen seals the roost door for 8 s; it never ends the round.
- **Priced tools.** Seed-tin clatter −$25, feather veil −$150,
  perch pick −$75. Waiting is priced too.
- Named keepers with suspicion percents and speech, footfall and
  mist masking, lamps to pinch, a moving perch cart, a chime bell.

## Play

Open `game/index.html`, press Enter. WASD/arrows move, Shift
sneaks, E takes the egg or pinches a lamp, 1–3 select tools,
click tosses the seed-tin, B banks safe, P pauses, R retries.
Steal the egg, then out the roost door unseen.

## Verify the numbers

```sh
node tools/verify.mjs
python3 tools/render-screenshots.py
```
