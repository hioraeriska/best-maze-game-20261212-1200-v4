# Neon Relic Labyrinth

![make.fun](https://make.fun/badge/best-maze-game-20261212-1200.svg)
![rank](https://make.fun/badge/best-maze-game-20261212-1200/hioraeriska/best-maze-game-20261212-1200-v4/rank.svg)
![reward](https://make.fun/badge/best-maze-game-20261212-1200/hioraeriska/best-maze-game-20261212-1200-v4/reward.svg)

Entry for the make.fun bounty [Make the best maze game](https://make.fun/bounty/best-maze-game-20261212-1200).

A complete, playable maze chase that opens straight into the action: a glowing
procedural labyrinth fills the screen, wardens are already hunting, and the
clock is already ticking.

## How to play

- Move with **WASD** or the **arrow keys**, or **click any corridor** to auto-run
  there along the shortest path (any key cancels; touch pad on small screens).
- The **explored minimap** fills in teal as you scout; the HUD counts your
  **steps** and **explored %**. A lit gold route traces **key → portal**, and
  dashed red rings mark every hunter warden's **hunt radius**.
- Collect **relic gems** for score and combo multipliers.
- Steal the **brass key** to unlock the pink escape portal.
- Dodge the **wardens** — hunters pathfind straight to you, patrollers roam.
- Grab a **frost orb** to freeze every warden for four seconds.
- Hold **Shift** to dash, **P** to pause, **R** to restart the level.
- Reach the portal before time runs out. Every level is a fresh, larger
  labyrinth with more wardens; clearing all gems earns a bonus, and surviving
  levels restores lives.

## What's inside

- Seeded procedural mazes (recursive backtracker with braided loops, so
  chases always have escape routes)
- Breadth-first pathfinding enemies with hunter and patroller behaviours
- Key-and-portal objective, collectibles, freeze power-up, combo scoring
- Countdown timer with time bonus, lives, dash cooldown, three difficulties
- Particles, player trail, screen shake, animated portal, WebAudio effects
- Single self-contained `index.html`; `main.ts` copies it into
  `MAKEFUN_OUTPUT_DIR` for grading. No dependencies, no build step.

## Run it

Open `index.html` in any browser, or run the entrypoint:

```bash
MAKEFUN_OUTPUT_DIR=./out node main.ts
```
