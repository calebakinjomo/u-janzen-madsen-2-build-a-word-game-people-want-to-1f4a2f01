# Word Market — Buy letters. Sell words. Beat the clock.

[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/calebakinjomo/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/calebakinjomo/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

An original browser word game built for the make.fun bounty
[Build a Word Game People Want to Play](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01).

## The twist

Letters cost money, and words pay you back. Rare letters (**Q Z J X**)
cost the most in the market — and score the most. Spend your coins smart,
spell big, and let the streak multiply it all.

## How to play

1. **120 seconds, 60 coins.** Score **200 points** before the clock runs out to win.
2. **Spell a word** of 3+ letters from your rack — click tiles or just type — then press **Enter** to submit.
3. **Points = letter values added up × word length.** Every word also pays you coins to spend in the market.
4. **Streak:** 3 valid words in a row doubles your points, 5 in a row triples them. One bad word resets the streak.
5. **Market:** click a market letter, then a rack tile, to swap in a pricey letter. **Draw** swaps a tile for 5 coins.

Every rack is dealt so it hides at least one playable word, and used tiles
are replaced, so the round never stalls.

## Controls

- **Type A–Z** or click rack tiles — add a letter
- **Enter** — submit your word
- **Backspace** — take back a letter
- **Esc** — clear the word
- **Mouse** — click tiles, market cards and buttons

## Run it

No build step, no network. Serve `game/` with any static server and open
`game/index.html`, for example:

```sh
node serve.ts   # serves game/ on http://localhost:8080
```

Or run the hand-in program (Node 22, standard library only):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `game/index.html` — the page and the how-to-play, play and end screens
- `game/style.css` — the market-stall look
- `game/game.js` — state, timer, input, rendering and screenshot states
- `game/scoring.js` — word validation, points and the streak multiplier
- `game/market.js` — the letter market: prices, swaps and draws
- `game/words.js` — the word list, letter values and rack dealing
- `main.ts` — copies `game/` + `screenshots/` to `/output` and writes `dossier.json`
- `screenshots/` — real Playwright renders: how-to-play (cover), a round in progress, a streak moment, the end of a round
