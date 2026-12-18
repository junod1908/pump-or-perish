// Turns each boss telegraph into clear intent text and a matching suit counter.
import { SUITS } from './coins.js';

export function tellFor(boss, intent = boss?.intent || 'HOLD') {
  const suit = SUITS.find(item => item.name === boss?.theme) || SUITS[0];
  return { intent, suit: suit.name, shape: suit.shape, color: suit.color, boss: boss?.name || 'Market Boss' };
}

export function intentCounter(intent) {
  return intent === 'LONG' ? 'SHORT' : intent === 'SHORT' ? 'LONG' : 'HOLD';
}
