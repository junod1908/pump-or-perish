export function resolveTurn(state, cardIndex, stance, leveraged=false, snapshot={}) {
  if(state.screen!=='battle'||!state.hand[cardIndex]) return {ok:false};
  const card=state.hand[cardIndex];
  const foe=state.enemyHand[state.enemyIndex%Math.max(1,state.enemyHand.length)] || state.enemyHand[0];
  const trend=Number.isFinite(snapshot.change)?snapshot.change:card.change;
  const foeTrend=Number.isFinite(snapshot.foeChange)?snapshot.foeChange:foe?.change||0;
  const cardCost=stance==='HOLD'||card.ability==='Flash Loan'?0:card.cost;
  const leverageCost=leveraged&&card.ability!=='Flash Loan'?6:0;
  if(state.capital<cardCost+leverageCost)return {ok:false,reason:'Not enough capital'};
  state.capital-=cardCost+leverageCost;
  const power=card.atk+card.upgrade*4;
  let damage=0;
  if(stance==='HOLD') { state.hp=Math.min(state.maxHp,state.hp+8); state.capital+=8; }
  else {
    const aligned=stance==='LONG'?Math.max(0,trend):Math.max(0,-trend);
    damage=Math.round(power*(1+Math.min(.8,aligned/30)));
    if(card.ability==='Fork')damage=Math.round(damage*1.5);
    if(card.ability==='Diamond Hands'&&trend<0)damage=power;
    if(card.ability==='Moonshot'&&trend>20)damage=Math.round(damage*1.6);
    const cycle={L1:'DeFi',DeFi:'Meme',Meme:'Gaming',Gaming:'AI',AI:'L1'};
    if(cycle[card.suit]===foe?.suit)damage=Math.round(damage*1.5);
    if(cycle[foe?.suit]===card.suit)damage=Math.round(damage*.75);
    if(state.enemyIntent===stance){ damage=Math.round(damage*1.25); state.intentNote='COUNTERED INTENT +25%'; }
    if(leveraged)damage*=3;
    state.bossHp=Math.max(0,state.bossHp-damage); state.stats.biggestPump=Math.max(state.stats.biggestPump,trend);
  }
  let incoming=state.boss.atk;
  if(state.enemyIntent==='LONG'&&stance==='SHORT'){incoming=Math.round(incoming*.7);state.intentNote='SHORT COUNTER −30%';}
  else if(state.enemyIntent==='SHORT'&&stance==='LONG'){incoming=Math.round(incoming*.78);state.intentNote='LONG COUNTER −22%';}
  else if(state.enemyIntent==='HOLD'&&stance==='HOLD'){incoming=0;state.intentNote='HOLD MIRROR — SAFE';}
  if(stance==='SHORT'&&foeTrend>8)incoming=Math.round(incoming*.75);
  if(card.ability==='Whale Shield'&&!card.shieldUsed){incoming=0;card.shieldUsed=true;state.intentNote='WHALE SHIELD BLOCK';}
  if(leveraged)incoming*=3;
  state.hp-=incoming;
  if(leveraged&&trend<-18){state.hp-=25;state.capital=Math.max(0,state.capital-8);state.stats.liquidations++;state.banner='LIQUIDATED!';}
  if(card.ability==='Airdrop')state.capital+=5;
  if(card.ability==='Burn')card.upgrade++;
  if(card.ability==='Staking')state.hp=Math.min(state.maxHp,state.hp+3);
  if(card.ability==='Oracle'){state.capital+=4;state.intentNote='ORACLE +$4';}
  if(card.ability==='Paper Hands'&&trend<0){state.capital+=8;state.hand.splice(cardIndex,1);}
  else if(card.ability==='Rug Risk'&&state.rng()<.22){state.hand.splice(cardIndex,1);state.banner='RUG PULLED!';}
  state.enemyIndex++; state.lastDamage=damage; state.floatDamage=damage||incoming; state.selected=(state.selected+1)%Math.max(1,state.hand.length);
  if(state.hp<=0){state.hp=0;state.screen='loss';}
  else if(state.bossHp<=0){state.stage++;state.stats.cleared++;state.capital+=18;state.screen=state.stage>=12?'champion':'draft';}
  return {ok:true,damage,incoming,trend,foeTrend};
}
