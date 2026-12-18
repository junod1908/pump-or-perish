import { SUITS } from './coins.js';
export const SHOCKS=['Influencer Tweet','Exchange Maintenance','Whale Movement','Regulation Headline','ETF Approval','Exchange Hack','Celebrity Endorsement','Network Congestion','Stablecoin Depeg','Halving Hype','Short Squeeze','Bear Market','Meme Mania','Oracle Glitch','Liquidity Drought','Flash Crash','Green Candle Rally','Midnight Rug'];
const effects=[.07,-.08,.1,-.07,.12,-.16,.08,-.06,-.13,.11,.14,-.12,.1,-.09,-.15,-.18,.16,-.2];
export function tickMarket(state){
  state.turn++;
  const shockIndex=state.turn%3===0?((state.turn/3-1)%SHOCKS.length):-1;
  const shock=shockIndex>=0?SHOCKS[shockIndex]:'';
  for(const card of [...state.hand,...state.enemyHand]){
    if(!card.spark?.length)card.spark=[0,0,0,0,0,0,0,0];
    const prev=card.price; let drift=card.momentum/100+(state.rng()-.5)*card.volatility/180;
    if(card.ability==='Stable Peg')drift*=.16;
    if(shock)drift+=effects[shockIndex]*(card.suit==='Meme'||card.suit==='AI'?1.35:.75);
    card.price=Math.max(.01,card.price*(1+drift)); card.change=(card.price/prev-1)*100;
    if(Math.abs(card.change)<.75){const direction=card.momentum===0?(state.rng()<.5?-1:1):Math.sign(card.momentum);card.change=direction*(1.2+state.rng()*2.8);card.price=prev*(1+card.change/100);}
    card.spark.push(card.change);card.spark.shift();
  }
  state.shock=shock; return shock;
}
export const suitInfo=name=>SUITS.find(s=>s.name===name);
