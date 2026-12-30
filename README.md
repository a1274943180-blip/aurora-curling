# 🥌 Aurora Curling — Championship Edition

![make.fun](https://make.fun/badge/best-curling-game-20261228-2125.svg)
![rank](https://make.fun/badge/best-curling-game-20261228-2125/a1274943180-blip/aurora-curling/rank.svg)
![reward](https://make.fun/badge/best-curling-game-20261228-2125/a1274943180-blip/aurora-curling/reward.svg)

Entry for the [make.fun bounty](https://make.fun/bounty/best-curling-game-20261228-2125): https://make.fun/bounty/best-curling-game-20261228-2125

Aurora Curling: Championship Edition is a full curling tournament in
**one self-contained HTML file** — no build step, no dependencies, no
external assets. Open `game/index.html` in any modern desktop browser and
play; it works offline. Prefer a local server? Run `node serve.ts` and
visit http://localhost:8080.

> Three rounds under the northern lights. Beat FROSTBYTE, out-skip the
> GLACIER FOX, then face the AURORA QUEEN in the Grand Final — on ice
> that changes its mind every end.

## 🏆 Championship mode

- **Tournament bracket, three opponents:** quarter-final vs **FROSTBYTE**,
  semi-final vs **GLACIER FOX**, Grand Final vs the **AURORA QUEEN** —
  each skip is sharper than the last, with their own colours and style.
  Win to advance; lose and the run ends. A quick-match mode is there too
  when you just want one game.
- **Four ice conditions, re-rolled every end:** ⚡ Fast Ice (slick —
  ease off the weight), ❄ Classic Ice, 🧊 Heavy Ice (slow and grippy,
  curls more) and 🌀 Swingy Ice (wild curl). Friction and curl really
  change, so the weight that worked last end will hog or sail through
  this one — adapt or lose.
- **Trick-cam moments:** big take-outs and feathered draws trigger
  slow-motion replays with a camera push-in, so the shot that decided
  the end gets its moment.
- **Broadcast atmosphere:** live play-by-play commentary calls every
  take-out, draw, guard and hogged stone, while a synthesized crowd
  roars, whistles and groans with the action — all WebAudio, no audio
  files.

## 🎮 How to play

You play the red stones. Each end, both sides throw four stones; only
the team closest to the centre scores, one point per stone nearer than
the opponent's best. The hammer (last stone) passes to the team that
did not score. Four ends decide the match.

| Action | Control |
|---|---|
| Aim | Move the mouse — the guide line shows the intended line |
| Set weight | `W` / `S` or the power meter (mind the ice!) |
| Add curl | `Q` / `E` for in-turn / out-turn before delivery |
| Throw | `Space` / click |
| Sweep | Hold mouse / `Space` while the stone slides — holds the line, carries it farther |
| Pause / mute / restart | `P` / `M` / `R` |

## ✨ What's inside

- Believable ice: stones decelerate on pebbled ice, curl more as they
  slow, and collide with proper momentum transfer — take-outs, raises,
  freezes and guards all play as they should.
- Sweeping that visibly bends the line and extends the slide, with a
  brush trail and ice spray.
- Thinking opponents: the AI skips guard when ahead, draw when behind,
  and go for the take-out when the house is crowded — and they get
  meaner each tournament round.
- Full match structure: ends, hammer, scoreboard, settlement screen —
  plus aurora skies, ice reflections and synthesized sound throughout.

## 🛠 Handing in

`main.ts` stages `game/` and `screenshots/` into the output folder and
writes `dossier.json` with the vendored make.fun library:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/curling-out node main.ts
```

MIT licensed — see `LICENSE`.
