// market.js — the letter market: what is for sale, what a swap costs,
// and the cheap "draw a fresh tile" move. The market is the twist:
// rare letters are expensive, so a big word starts with a smart buy.
'use strict';

import { LETTER_VALUES, marketPrice, sellPrice, makeRng } from './words.js';

export const MARKET_SIZE = 3;
export const DRAW_COST = 5;

// A fresh market row: three random letters, priced by their value.
// The same letter never appears twice in one row.
export function dealMarket(rng) {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  const row = [];
  while (row.length < MARKET_SIZE) {
    const letter = letters[Math.floor(rng() * letters.length)];
    if (!row.includes(letter)) row.push(letter);
  }
  return row.map((letter) => ({ letter, price: marketPrice(letter) }));
}

// Cost of swapping a rack tile out for a market letter:
// the market price, minus what the old tile sells for (never below 0).
export function swapCost(marketLetter, rackLetter) {
  return Math.max(0, marketPrice(marketLetter) - sellPrice(rackLetter));
}

// After a market letter is bought, a new one takes its place.
export function restockMarket(row, boughtIndex, rng) {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  let letter = letters[Math.floor(rng() * letters.length)];
  while (row.some((slot, i) => i !== boughtIndex && slot.letter === letter)) {
    letter = letters[Math.floor(rng() * letters.length)];
  }
  const next = row.slice();
  next[boughtIndex] = { letter, price: marketPrice(letter) };
  return next;
}

// The letter values shown on the market board, cheapest first.
export function valueOrder() {
  return Object.entries(LETTER_VALUES)
    .sort((a, b) => a[1] - b[1] || a[0].localeCompare(b[0]))
    .map(([letter, value]) => ({ letter, value }));
}

export { makeRng };
