// scoring.js — word validation, points and the streak multiplier.
// One job: given a word, a rack and the current streak, say whether it
// scores, how much, and why not when it does not.
'use strict';

import { LETTER_VALUES, WORD_SET, canSpell } from './words.js';

export const MIN_WORD_LENGTH = 3;

// Streak multiplier: two valid words in a row still pay x1; from the third
// valid word in a row the pay doubles, from the fifth it triples.
export function streakMultiplier(streak) {
  if (streak >= 5) return 3;
  if (streak >= 3) return 2;
  return 1;
}

// Base points: the letters' values added up, times the word's length.
export function basePoints(word) {
  let values = 0;
  for (const ch of word) values += LETTER_VALUES[ch] || 0;
  return values * word.length;
}

// Coins a scored word pays out: one coin per five points, at least one.
export function coinsFor(points) {
  return Math.max(1, Math.floor(points / 5));
}

// Check a submitted word. Returns { ok, points, coins, reason }.
// `played` is the set of words already scored this round (no repeats).
export function scoreWord(word, rack, streak, played) {
  if (word.length < MIN_WORD_LENGTH) {
    return { ok: false, points: 0, coins: 0, reason: `too short — words need ${MIN_WORD_LENGTH}+ letters` };
  }
  if (!canSpell(word, rack)) {
    return { ok: false, points: 0, coins: 0, reason: 'not in your rack' };
  }
  if (!WORD_SET.has(word)) {
    return { ok: false, points: 0, coins: 0, reason: 'not in the word list' };
  }
  if (played.has(word)) {
    return { ok: false, points: 0, coins: 0, reason: 'already played this round' };
  }
  const multiplier = streakMultiplier(streak + 1);
  const points = basePoints(word) * multiplier;
  return { ok: true, points, coins: coinsFor(points), multiplier, reason: '' };
}
