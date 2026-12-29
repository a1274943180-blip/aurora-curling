# 🥌 Aurora Curling — House of Ice

![make.fun](https://make.fun/badge/best-curling-game-20261228-2125.svg)
![rank](https://make.fun/badge/best-curling-game-20261228-2125/a1274943180-blip/aurora-curling/rank.svg)
![reward](https://make.fun/badge/best-curling-game-20261228-2125/a1274943180-blip/aurora-curling/reward.svg)

Entry for the [make.fun bounty](https://make.fun/bounty/best-curling-game-20261228-2125): https://make.fun/bounty/best-curling-game-20261228-2125

Aurora Curling is a complete curling match in **one self-contained HTML
file** — no build step, no dependencies, no external assets. Open
`game/index.html` in any modern desktop browser and play; it works offline.
Prefer a local server? Run `node serve.ts` and visit http://localhost:8080.

> Four ends under the northern lights. Draw to the button, freeze to the
> shot stone, or blast the house clean — the hammer decides who blinks last.

## 🎮 How to play

You play the red stones against an AI skip. Each end, both sides throw
four stones; only the team closest to the centre scores, one point per
stone nearer than the opponent's best. The hammer (last stone) passes to
the team that did not score.

| Action | Control |
|---|---|
| Aim | Move the mouse — the guide line shows the intended line |
| Set weight | Hold and release, or use the power meter |
| Add curl | Choose in-turn / out-turn before delivery |
| Sweep | Brush in front of the moving stone to hold its line and carry it farther |
| Pause | `P` / `Esc` |

## ✨ What's inside

- Believable ice: stones decelerate on pebbled ice, curl more as they
  slow, and collide with proper momentum transfer — take-outs, raises,
  freezes and guards all play as they should.
- Sweeping that visibly bends the line and extends the slide, with a
  brush trail left on the ice.
- A thinking opponent: the AI skip guards when ahead, draws when behind,
  and goes for the take-out when the house is crowded.
- Full match structure: ends, hammer, scoreboard, and a settlement
  screen — plus synthesized WebAudio sound, no audio files.

## 🛠 Handing in

`main.ts` stages `game/` and `screenshots/` into the output folder and
writes `dossier.json` with the vendored make.fun library:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/curling-out node main.ts
```

MIT licensed — see `LICENSE`.
