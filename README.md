# Mira and the Broken Orrery

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/dickynuroctavian/makefun-point-click/rank.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/dickynuroctavian/makefun-point-click/reward.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)

Entry for the [make.fun](https://make.fun) bounty
**"Make the best point and click game"**
([competition page](https://make.fun/c/best-point-and-click-game-20261206-2000)).

## The game

Mira the astronomer has one night to chart a comet's return — but
her brass orrery is stuck: one cog is missing. Explore a clockwork
observatory, point and click:

- **Three hotspots:** the Brass Orrery, the Brass Telescope, the
  Locked Drawer — hover to see what they are, click to use them.
- **Dialogue:** Mira talks back, and remembers what you found — the
  chart explains the telescope, the key opens the drawer, the cog
  wakes the orrery.
- **Inventory (two objects):** Brass Key and Star Chart. Click one
  (or press 1 / 2) to hold it, then click where to use it. H hints,
  Esc puts an object away.
- **Win:** free the cog from the drawer and wake the orrery — then
  play again.

All art is drawn in code on a canvas, all sound is generated with
WebAudio. No image, audio or font files; no network requests; the
game runs offline from its own static files.

## How to play it

```sh
node serve.ts   # then open http://localhost:8080
```

Screenshot scenes: `?scene=title|play|drawer|win`.

## How the entry is handed in

`main.ts` (Node 22, standard library only) copies `game/` and
`screenshots/` to `$MAKEFUN_OUTPUT_DIR` (default `/output`) and
writes `dossier.json` with `buildDossier` from the kit's vendored
`vendor/makefun-game.ts` (copied unchanged).

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

| File | Job |
|---|---|
| `game/index.html`, `game/style.css` | Page shell and layout |
| `game/src/config.js` | Constants: layout, hotspots, palette, dialogue |
| `game/src/state.js` | Mutable state; Mira remembers what you did |
| `game/src/audio.js` | Generated WebAudio bleeps |
| `game/src/world.js` | Hotspot puzzle logic |
| `game/src/render.js` | Paints the observatory, dialogue, inventory |
| `game/src/input.js` | Mouse and keyboard input |
| `game/src/shots.js` | `?scene=` presets for screenshots |
| `game/src/main.js` | Boot and frame loop |
| `screenshots/` | 4 real renders of the running game |
| `serve.ts` | Local static server for play-testing |

## License

MIT — see [LICENSE](LICENSE).
