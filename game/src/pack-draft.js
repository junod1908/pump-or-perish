import { COINS } from './coins.js';

export function makePack(state, count = 5) {
  const moves=[18,-7,31,-14,11,-22,8,24,-11,15];
  const used=new Set();
  const out=[];
  while(out.length<count && used.size<COINS.length){
    const source=COINS[Math.floor(state.rng()*COINS.length)];
    if(used.has(source.id)) continue;
    used.add(source.id);
    const change=moves[Math.floor(state.rng()*moves.length)];
    out.push({...source,price:source.price,spark:[0,0,0,0,0,0,0,0],change,upgrade:0,shieldUsed:false});
  }
  return out;
}

export function openDraft(state) {
  state.pack = makePack(state, 3);
  state.screen = 'draft';
}

export function takePackCard(state, index = 0, replace = state.selected) {
  if (!state.pack?.[index]) return false;
  state.hand[replace] = state.pack[index];
  state.pack.splice(index, 1);
  state.screen = 'battle';
  return true;
}

export function sellCard(state, index) {
  if (state.hand.length <= 1) return;
  state.capital += 8;
  state.hand.splice(index, 1);
}

export function heal(state) {
  if (state.capital < 12) return;
  state.capital -= 12;
  state.hp = Math.min(state.maxHp, state.hp + 25);
}

export function upgrade(state, index) {
  if (state.capital < 10 || !state.hand[index]) return;
  state.capital -= 10;
  state.hand[index].upgrade += 1;
}
