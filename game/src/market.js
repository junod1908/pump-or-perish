import { SUITS } from './coins.js';

// Each named shock has its own signed market drift. One different shock lands
// every third turn, repeating only after the full 36-event tape has played.
const shockData=[
  ['Influencer Tweet', .07], ['Exchange Maintenance', -.08], ['Whale Movement', .10],
  ['Regulation Headline', -.07], ['ETF Approval', .12], ['Exchange Hack', -.16],
  ['Celebrity Endorsement', .08], ['Network Congestion', -.06], ['Stablecoin Depeg', -.13],
  ['Halving Hype', .11], ['Short Squeeze', .14], ['Bear Market', -.12],
  ['Meme Mania', .09], ['Oracle Glitch', -.09], ['Liquidity Drought', -.15],
  ['Flash Crash', -.18], ['Green Candle Rally', .16], ['Midnight Rug', -.20],
  ['Treasury Buyback', .13], ['Bridge Delay', -.10], ['Gaming Launch', .05],
  ['Validator Outage', -.14], ['Creator Airdrop', .17], ['Mining Cost Spike', -.17],
  ['Protocol Upgrade', .06], ['Options Expiry', -.05], ['Retail Wave', .19],
  ['Funding Flip', -.19], ['Stable Reserve Audit', .04], ['Chain Congestion', -.22],
  ['New Market Listing', .20], ['Tax Season Rumor', -.04], ['Compute Breakthrough', .18],
  ['Liquidity Unlock', -.03], ['Weekend Gap', .15], ['Buyback Rumor', -.02],
];

export const SHOCKS=shockData.map(([name])=>name);
const effects=shockData.map(([,effect])=>effect);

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

export function validateMarket(){
  const uniqueNames=new Set(SHOCKS).size;
  const uniqueEffects=new Set(effects).size;
  if(SHOCKS.length!==36||uniqueNames!==36||uniqueEffects!==36){
    throw new Error('Market catalogue must have 36 unique shocks and effects.');
  }
  return {shocks:SHOCKS.length,uniqueNames,uniqueEffects};
}

export const suitInfo=name=>SUITS.find(s=>s.name===name);
