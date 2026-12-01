# best-gardening-game-20261201-2200

[![make.fun · best-gardening-game-20261201-2200](https://make.fun/badge/best-gardening-game-20261201-2200.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200?utm_source=github&utm_medium=readme&utm_campaign=best-gardening-game-20261201-2200)
[![rank](https://make.fun/badge/best-gardening-game-20261201-2200/Kodoku05/best-gardening-game-20261201-2200/rank.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-gardening-game-20261201-2200)
[![reward](https://make.fun/badge/best-gardening-game-20261201-2200/Kodoku05/best-gardening-game-20261201-2200/reward.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200?utm_source=github&utm_medium=readme&utm_campaign=best-gardening-game-20261201-2200)

**Loamlight Rows** is a quiet game about making a little garden abundant. Tend **24 plots** in four raised beds, choose between **6 crops** with **5 growth stages**, and grow through **4 seasons of 14 days**. Play with keyboard and mouse, accompanied by original synthesized WebAudio sound and a soft ambient loop. All artwork is drawn by the game's canvas code. No external assets, libraries, build step, or network services are used by the game.

## Run it

Requires Node.js 22.18 or newer and desktop Chrome.

```sh
node serve.ts
```

Open `http://127.0.0.1:8080`. Set `PORT` to use a different local port. The game saves automatically in your browser. Screenshot scenes are separate from your saved garden.

## Tend the rows

- **Plant:** click a seed card (or press **1–6**), then click an empty plot. Each seed card shows days to harvest, seed price, and your count.
- **Water:** select **Water / W**, then click a plot. Each use adds 65 moisture and uses one of 12 can charges. **Refill** at the shed's rain barrel for free.
- **Harvest:** select **Harvest / H**, then click a ripe crop, marked with a golden glint. Produce goes into your harvest basket. **Sell basket** converts it into coins.
- **Move:** **WASD / arrow keys** move your gardener and select the nearest plot. **Space** applies your selected tool. W also selects the water tool.
- **Buy:** choose a crop, then **Buy 3** to purchase three seeds at the displayed packet price.
- **End day:** click **End day** or press **Enter**. The summary shows growth, dry plots and sales. Click **Keep tending** or press **Escape** to close it.
- **Audio:** click **Sound** or press **M**. Audio begins on your first gesture.

Radish takes 2 watered days; carrot 3; wheat 4; tomato 5; berry 6; pumpkin 7. Moisture, crops and the can's water carry between days. Dry soil stalls growth. Rain helps refill the soil; summer dries it faster. Ripe crops keep safely until picked, and crops survive a season change.

Grow the season's wish crop six times to earn **40 bonus coins**. Favourite-season harvests immediately pay an additional **50% of the crop's base value**, rounded up; the produce can still be sold. Spring favours radish and carrot, summer tomato and berry, autumn pumpkin, and winter wheat. Each new season brings 15 coins for seeds. After winter's final day, your year ends with coins, harvests and a grower rating. **Grow another year** begins a new garden.

## Scenes and checks

`shots.json` names three deterministic scenes: `?shot=cover&seed=1`, `?shot=play&seed=1`, and `?shot=season&seed=1`. These are live, playable garden states drawn by the same renderer, with animation time fixed for reproducible capture. The three unedited JPEGs were captured from Chromium at 1280 × 800.

```sh
node scripts/test-world.mjs
MAKEFUN_OUTPUT_DIR=/tmp/loamlight-output node main.ts
```

`main.ts` uses only Node's standard library and the unchanged kit dossier library. It copies `game/` and `screenshots/` and writes deterministic `dossier.json` bytes. `game/src/` separates crop and season data, the world simulation, drawing, input, synthesized audio, screenshot scenes, and the animation loop.

Licensed under MIT. Created for make.fun's “Make the best gardening game” competition.
