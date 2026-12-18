// Defines the suit counter cycle and the damage modifier for suit matchups.
import { SUITS } from './coins.js';

export function counterMultiplier(cardSuit, foeSuit) {
  const card = SUITS.find(item => item.name === cardSuit);
  const foe = SUITS.find(item => item.name === foeSuit);
  if (card?.beats === foeSuit) return 1.5;
  if (foe?.beats === cardSuit) return .75;
  return 1;
}

export function weaknessSuit(bossTheme) {
  return SUITS.find(item => item.beats === bossTheme)?.name || '';
}
