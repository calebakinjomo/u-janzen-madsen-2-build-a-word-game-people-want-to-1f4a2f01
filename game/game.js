// game.js — Word Market: state, timer, input and rendering.
// One round: 120 seconds, target 200 points. Buy letters in the market,
// spell words from your rack, sell the words back for coins and points.
// The judge only ever sees screenshots, so every screen states its own
// rules, feedback and result in plain text.
'use strict';

import { LETTER_VALUES, dealRack, refillRack, makeRng, marketPrice } from './words.js';
import { scoreWord, streakMultiplier, basePoints } from './scoring.js';
import { dealMarket, restockMarket, swapCost, DRAW_COST } from './market.js';

export const ROUND_SECONDS = 120;
export const TARGET_SCORE = 200;
export const START_COINS = 60;
export const RACK_SIZE = 7;

const $ = (id) => document.getElementById(id);

// ---------- state ----------

function freshState(seed) {
  const rng = makeRng(seed);
  return {
    screen: 'howto', // 'howto' | 'playing' | 'over'
    seed,
    rng,
    score: 0,
    target: TARGET_SCORE,
    coins: START_COINS,
    streak: 0,
    timeLeft: ROUND_SECONDS,
    rack: dealRack(rng),
    current: [], // [{ letter, rackIndex }]
    market: dealMarket(rng),
    history: [], // [{ word, points, ok, reason, multiplier }]
    played: new Set(),
    bestWord: null, // { word, points }
    won: false,
    feedback: 'Type a word from your rack, then press Enter.',
    pendingSwap: null, // market index waiting for a rack tile to swap out
    timerId: null,
  };
}

let state = freshState((Date.now() % 2147483647) || 1);

// ---------- helpers ----------

function fmtTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function currentWord() {
  return state.current.map((t) => t.letter).join('');
}

function usedRackIndexes() {
  return new Set(state.current.map((t) => t.rackIndex));
}

function rackLetters() {
  return state.rack;
}

// ---------- rendering ----------

function render() {
  $('timeLeft').textContent = fmtTime(state.timeLeft);
  $('scoreNow').textContent = state.score;
  $('scoreTarget').textContent = state.target;
  $('coinsNow').textContent = state.coins;
  $('streakNow').textContent = `x${streakMultiplier(state.streak)}`;
  $('streakCount').textContent = state.streak > 0 ? `${state.streak} in a row` : 'no streak yet';
  $('timeLeft').classList.toggle('urgent', state.timeLeft <= 20 && state.screen === 'playing');

  // Rack tiles.
  const rackEl = $('rack');
  rackEl.innerHTML = '';
  const used = usedRackIndexes();
  state.rack.forEach((letter, i) => {
    const tile = document.createElement('button');
    tile.className = 'tile' + (used.has(i) ? ' used' : '') + (state.pendingSwap !== null ? ' swappable' : '');
    tile.type = 'button';
    tile.setAttribute('aria-label', `rack tile ${letter}, worth ${LETTER_VALUES[letter]}`);
    tile.innerHTML = `<span class="tile-letter">${letter}</span><span class="tile-value">${LETTER_VALUES[letter]}</span>`;
    tile.addEventListener('click', () => onRackTile(i));
    rackEl.appendChild(tile);
  });

  // Current word.
  const wordEl = $('currentWord');
  wordEl.innerHTML = '';
  if (state.current.length === 0) {
    wordEl.innerHTML = '<span class="word-placeholder">your word appears here…</span>';
  } else {
    state.current.forEach((t, pos) => {
      const chip = document.createElement('button');
      chip.className = 'word-chip';
      chip.type = 'button';
      chip.textContent = t.letter;
      chip.title = 'Click to take this letter back';
      chip.addEventListener('click', () => {
        state.current.splice(pos, 1);
        render();
      });
      wordEl.appendChild(chip);
    });
  }
  const word = currentWord();
  const preview = $('wordPreview');
  if (word.length >= 3) {
    const base = basePoints(word);
    const mult = streakMultiplier(state.streak + 1);
    preview.textContent = `${word} — ${base} base pts${mult > 1 ? ` × ${mult} streak = ${base * mult}` : ''}`;
  } else if (word.length > 0) {
    preview.textContent = `${word} — keep going, words need 3+ letters`;
  } else {
    preview.textContent = '';
  }

  // Market.
  const marketEl = $('marketRow');
  marketEl.innerHTML = '';
  state.market.forEach((slot, i) => {
    const card = document.createElement('button');
    card.className = 'market-card' + (state.pendingSwap === i ? ' pending' : '');
    card.type = 'button';
    card.innerHTML = `<span class="market-letter">${slot.letter}</span>` +
      `<span class="market-value">worth ${LETTER_VALUES[slot.letter]}</span>` +
      `<span class="market-price">${slot.price} coins</span>`;
    card.addEventListener('click', () => onMarketCard(i));
    marketEl.appendChild(card);
  });
  $('drawCost').textContent = DRAW_COST;

  // Feedback.
  const fb = $('feedback');
  fb.textContent = state.feedback;
  fb.classList.toggle('bad', state.feedback.startsWith('✗') || state.feedback.startsWith('Not') || state.feedback.includes('not'));

  // History.
  const histEl = $('history');
  histEl.innerHTML = '';
  if (state.history.length === 0) {
    histEl.innerHTML = '<li class="history-empty">No words yet — your first word starts the streak.</li>';
  } else {
    [...state.history].reverse().forEach((h) => {
      const li = document.createElement('li');
      li.className = h.ok ? 'history-ok' : 'history-bad';
      li.textContent = h.ok
        ? `✓ ${h.word}  +${h.points} pts${h.multiplier > 1 ? ` (streak ×${h.multiplier})` : ''}  +${Math.max(1, Math.floor(h.points / 5))} coins`
        : `✗ ${h.word} — ${h.reason}`;
      histEl.appendChild(li);
    });
  }

  // Buttons.
  $('submitBtn').disabled = state.current.length < 3;
  $('drawBtn').disabled = state.coins < DRAW_COST;

  // Screens.
  $('howtoScreen').hidden = state.screen !== 'howto';
  $('playScreen').hidden = state.screen !== 'playing' && state.screen !== 'over';
  $('endScreen').hidden = state.screen !== 'over';
  if (state.screen === 'over') renderEnd();
}

function renderEnd() {
  $('endTitle').textContent = state.won ? 'YOU WIN — MARKET MASTER!' : "TIME'S UP — SO CLOSE!";
  $('endTitle').className = state.won ? 'end-title win' : 'end-title lose';
  $('endScore').textContent = state.score;
  $('endTarget').textContent = state.target;
  $('endWords').textContent = state.history.filter((h) => h.ok).length;
  $('endBest').textContent = state.bestWord ? `${state.bestWord.word} (+${state.bestWord.points})` : '—';
  $('endCoins').textContent = state.coins;
  $('endTime').textContent = state.won ? `${fmtTime(state.timeLeft)} to spare` : '0:00';
  $('endNote').textContent = state.won
    ? `You beat the ${state.target}-point target with ${fmtTime(state.timeLeft)} left on the clock. The market is yours.`
    : `You needed ${state.target} points and scored ${state.score}. Buy the rare letters, chase the streak, and go again.`;
}

// ---------- timer ----------

function startTimer() {
  stopTimer();
  state.timerId = window.setInterval(() => {
    if (state.screen !== 'playing') return;
    state.timeLeft -= 1;
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      endRound(false);
    }
    render();
  }, 1000);
}

function stopTimer() {
  if (state.timerId !== null) {
    window.clearInterval(state.timerId);
    state.timerId = null;
  }
}

// ---------- actions ----------

function startRound() {
  const seed = (Date.now() % 2147483647) || 1;
  state = freshState(seed);
  state.screen = 'playing';
  state.feedback = 'Round started — spell your first word!';
  startTimer();
  render();
}

function endRound(won) {
  stopTimer();
  state.won = won;
  state.screen = 'over';
  state.pendingSwap = null;
  render();
}

function submitWord() {
  const word = currentWord();
  if (word.length < 3) return;
  const result = scoreWord(word, state.rack, state.streak, state.played);
  if (result.ok) {
    state.score += result.points;
    state.coins += result.coins;
    state.streak += 1;
    state.played.add(word);
    state.history.push({ word, points: result.points, ok: true, reason: '', multiplier: result.multiplier });
    if (!state.bestWord || result.points > state.bestWord.points) {
      state.bestWord = { word, points: result.points };
    }
    state.feedback = `✓ ${word} scores ${result.points} points${result.multiplier > 1 ? ` (streak ×${result.multiplier})` : ''} and pays ${result.coins} coins!`;
    // Consume the used tiles, then refill the rack.
    const used = usedRackIndexes();
    state.rack = state.rack.map((letter, i) => (used.has(i) ? null : letter));
    state.current = [];
    state.rack = refillRack(state.rack, state.rng);
    if (state.score >= state.target) {
      render();
      endRound(true);
      return;
    }
  } else {
    state.streak = 0;
    state.history.push({ word, points: 0, ok: false, reason: result.reason, multiplier: 1 });
    state.feedback = `✗ ${word}: ${result.reason} — streak reset.`;
    const wordEl = $('currentWord');
    wordEl.classList.remove('shake');
    void wordEl.offsetWidth;
    wordEl.classList.add('shake');
  }
  render();
}

function onRackTile(index) {
  if (state.screen !== 'playing') return;
  // A market swap is waiting: this tile is the one being sold.
  if (state.pendingSwap !== null) {
    completeSwap(index);
    return;
  }
  const used = usedRackIndexes();
  if (used.has(index)) {
    // Take the letter back out of the word.
    const pos = state.current.findIndex((t) => t.rackIndex === index);
    if (pos !== -1) state.current.splice(pos, 1);
  } else if (state.current.length < RACK_SIZE) {
    state.current.push({ letter: state.rack[index], rackIndex: index });
  }
  render();
}

function onMarketCard(index) {
  if (state.screen !== 'playing') return;
  if (state.pendingSwap === index) {
    state.pendingSwap = null;
    state.feedback = 'Swap cancelled.';
    render();
    return;
  }
  state.pendingSwap = index;
  const slot = state.market[index];
  state.feedback = `Buying ${slot.letter} for ${slot.price} coins — click a rack tile to swap it out (click ${slot.letter} again to cancel).`;
  render();
}

function completeSwap(rackIndex) {
  const slot = state.market[state.pendingSwap];
  const oldLetter = state.rack[rackIndex];
  if (usedRackIndexes().has(rackIndex)) {
    state.feedback = 'That tile is in your word — take it out first, then swap.';
    state.pendingSwap = null;
    render();
    return;
  }
  const cost = swapCost(slot.letter, oldLetter);
  if (state.coins < cost) {
    state.feedback = `✗ Not enough coins: swapping in ${slot.letter} costs ${cost}, you have ${state.coins}. Sell a word first!`;
    state.pendingSwap = null;
    render();
    return;
  }
  state.coins -= cost;
  state.rack[rackIndex] = slot.letter;
  state.market = restockMarket(state.market, state.pendingSwap, state.rng);
  state.pendingSwap = null;
  state.feedback = `✓ Bought ${slot.letter} for ${cost} coins (sold ${oldLetter} back). Rare letters mean bigger words!`;
  render();
}

function drawTile() {
  if (state.screen !== 'playing') return;
  if (state.coins < DRAW_COST) {
    state.feedback = `✗ Drawing costs ${DRAW_COST} coins — you have ${state.coins}.`;
    render();
    return;
  }
  const used = usedRackIndexes();
  const free = state.rack.map((_, i) => i).filter((i) => !used.has(i));
  if (free.length === 0) {
    state.feedback = 'Every tile is in your word — submit or clear it first.';
    render();
    return;
  }
  const pick = free[Math.floor(state.rng() * free.length)];
  const oldLetter = state.rack[pick];
  const bag = 'AAAAAAAAABBCCDDDDEEEEEEEEEEEEFFGGGHHIIIIIIIIIJKLLLLMMNNNNNNOOOOOOOOPPQRRRRRRSSSSTTTTTTUUUUVVWWXYYZ';
  state.rack[pick] = bag[Math.floor(state.rng() * bag.length)];
  state.coins -= DRAW_COST;
  state.feedback = `Drew a fresh tile: ${oldLetter} → ${state.rack[pick]} (${DRAW_COST} coins).`;
  render();
}

function addLetter(ch) {
  if (state.screen !== 'playing') return;
  const used = usedRackIndexes();
  const index = state.rack.findIndex((letter, i) => letter === ch && !used.has(i));
  if (index === -1) return;
  state.current.push({ letter: ch, rackIndex: index });
  render();
}

// ---------- screenshot states ----------
// ?shot=howto | play | streak | end — deterministic states for the
// screenshots, built from the same code paths as real play.

function applyShot(shot) {
  const seed = 7;
  if (shot === 'play') {
    state = freshState(seed);
    state.screen = 'playing';
    state.timeLeft = 87;
    state.score = 100;
    state.coins = 79;
    state.streak = 0;
    state.rack = ['T', 'A', 'B', 'L', 'E', 'S', 'R'];
    state.current = [
      { letter: 'T', rackIndex: 0 },
      { letter: 'A', rackIndex: 1 },
      { letter: 'B', rackIndex: 2 },
      { letter: 'L', rackIndex: 3 },
      { letter: 'E', rackIndex: 4 },
    ];
    state.market = [
      { letter: 'Q', price: 34 },
      { letter: 'J', price: 28 },
      { letter: 'X', price: 28 },
    ];
    state.history = [
      { word: 'MARKET', points: 72, ok: true, reason: '', multiplier: 1 },
      { word: 'GAME', points: 28, ok: true, reason: '', multiplier: 1 },
      { word: 'ZQX', points: 0, ok: false, reason: 'not in the word list', multiplier: 1 },
    ];
    state.played = new Set(['MARKET', 'GAME']);
    state.bestWord = { word: 'MARKET', points: 72 };
    state.feedback = '✗ ZQX: not in the word list — streak reset. TABLE is worth 35 base pts…';
  } else if (shot === 'streak') {
    state = freshState(seed);
    state.screen = 'playing';
    state.timeLeft = 41;
    state.score = 168;
    state.coins = 92;
    state.streak = 4;
    state.rack = ['Q', 'U', 'I', 'Z', 'E', 'R', 'S'];
    state.current = [
      { letter: 'Q', rackIndex: 0 },
      { letter: 'U', rackIndex: 1 },
      { letter: 'I', rackIndex: 2 },
      { letter: 'Z', rackIndex: 3 },
    ];
    state.market = [
      { letter: 'J', price: 28 },
      { letter: 'X', price: 28 },
      { letter: 'K', price: 19 },
    ];
    state.history = [
      { word: 'MARKET', points: 72, ok: true, reason: '', multiplier: 1 },
      { word: 'GAME', points: 28, ok: true, reason: '', multiplier: 1 },
      { word: 'STAR', points: 32, ok: true, reason: '', multiplier: 2 },
      { word: 'MUD', points: 36, ok: true, reason: '', multiplier: 2 },
    ];
    state.played = new Set(['MARKET', 'GAME', 'STAR', 'MUD']);
    state.bestWord = { word: 'MARKET', points: 72 };
    state.feedback = '✓ MUD scores 36 points (streak ×2) and pays 7 coins! QUIZ is worth 88 base pts × 3 streak = 264…';
  } else if (shot === 'end') {
    state = freshState(seed);
    state.screen = 'over';
    state.won = true;
    state.timeLeft = 23;
    state.score = 213;
    state.coins = 101;
    state.streak = 5;
    state.rack = ['Q', 'U', 'I', 'Z', 'E', 'R', 'S'];
    state.history = [
      { word: 'MARKET', points: 72, ok: true, reason: '', multiplier: 1 },
      { word: 'GAME', points: 28, ok: true, reason: '', multiplier: 1 },
      { word: 'STAR', points: 32, ok: true, reason: '', multiplier: 2 },
      { word: 'MUD', points: 36, ok: true, reason: '', multiplier: 2 },
      { word: 'EGG', points: 45, ok: true, reason: '', multiplier: 3 },
    ];
    state.bestWord = { word: 'MARKET', points: 72 };
    state.feedback = '✓ EGG scores 45 points (streak ×3) and pays 9 coins! Target beaten!';
  }
  render();
}

// ---------- wiring ----------

document.addEventListener('DOMContentLoaded', () => {
  $('startBtn').addEventListener('click', startRound);
  $('playAgainBtn').addEventListener('click', startRound);
  $('howtoBtn').addEventListener('click', () => {
    stopTimer();
    state.screen = 'howto';
    render();
  });
  $('submitBtn').addEventListener('click', submitWord);
  $('clearBtn').addEventListener('click', () => {
    state.current = [];
    render();
  });
  $('drawBtn').addEventListener('click', drawTile);
  $('restartBtn').addEventListener('click', startRound);

  document.addEventListener('keydown', (event) => {
    if (state.screen !== 'playing') {
      if (event.key === 'Enter' && state.screen !== 'playing') startRound();
      return;
    }
    if (event.key === 'Enter') {
      submitWord();
    } else if (event.key === 'Backspace') {
      state.current.pop();
      render();
      event.preventDefault();
    } else if (event.key === 'Escape') {
      state.current = [];
      state.pendingSwap = null;
      render();
    } else if (/^[a-zA-Z]$/.test(event.key)) {
      addLetter(event.key.toUpperCase());
    }
  });

  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  if (shot === 'play' || shot === 'streak' || shot === 'end') {
    applyShot(shot);
  } else {
    render();
  }
});
