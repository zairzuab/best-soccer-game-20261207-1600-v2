# PRISM RIVALS: STREET CUP

Fast arcade football. Big colors. Bigger moments.

[![make.fun · best-soccer-game-20261207-1600](https://make.fun/badge/best-soccer-game-20261207-1600.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)
[![rank](https://make.fun/badge/best-soccer-game-20261207-1600/zairzuab/best-soccer-game-20261207-1600-v2/rank.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)
[![reward](https://make.fun/badge/best-soccer-game-20261207-1600/zairzuab/best-soccer-game-20261207-1600-v2/reward.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)

An original offline 5v5 arcade football final on a violet festival hardcourt. Choose Volt City or Pulse United, link passes, win tackles and unleash a saveable spectrum-powered shot. Matches last two minutes of active play, plus kickoff and celebrations. Original Canvas artwork and synthesized Web Audio; no libraries, downloads or remote assets.

## Play

WASD / Arrow keys: move. Shift: sprint (uses stamina). Space: shoot. J: pass. K: tackle. Q: switch player. Escape: pause / resume. L: PRISM SHOT when charge reaches 100%. Enter: advance menu / kickoff / rematch. Buttons also work with keyboard focus.

Possession, completed passes, tackles and consecutive combinations fill PRISM CHARGE. Passing automatically selects the receiving teammate. Aim shots toward a corner with your movement direction; keepers can save even Prism shots. Both teams include a goalkeeper and four field players. A level final is a draw.

## Run

Open game/index.html directly in desktop Chrome, or run `PORT=8097 node serve.ts` and open http://localhost:8097. Node 22.18 or newer is required only for the server and hand-in program.

Build output: `MAKEFUN_OUTPUT_DIR=out node main.ts`. All generated files go into the chosen output directory. No install or build step.

Tests: `node tests/simulation.mjs`. QA evidence and capture provenance are in qa/. tests/browser-driver.js is an external keyboard-play automation driver, never loaded by the game. Screenshots are unedited Chrome captures of a real match, with the animation scheduler temporarily stopped at capture time; no scores, positions, charge or timer were staged.

MIT licensed. Held local entry: nothing published or submitted. Badge owner/repository placeholders are intentionally retained for the parent. The parent must bundle the genuine Hermes session and parent transcripts before any approved entry.
