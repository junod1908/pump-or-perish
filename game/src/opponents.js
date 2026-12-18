// Twenty-four bosses with a distinct telegraph pattern and original mascot portrait.
const bossData = [
  ['Paper Hands Pete','PAPER',72,'Meme','Wick Reversal'],
  ['Leverage Larry','BULL',81,'L1','Bull Trap'],
  ['Influencer Ivy','STAR',90,'AI','Hype Spiral'],
  ['Whale Wally','WHALE',99,'DeFi','Deep Current'],
  ['Exchange Erik','VAULT',108,'L1','Vault Cycle'],
  ['Regulator Rita','GAVEL',117,'Gaming','Red Tape'],
  ['ETF Eddie','ETF',126,'DeFi','Approval Rally'],
  ['The Market Maker','MAKER',135,'Meme','Spread Shuffle'],
  ['Rugpull Rhea','RAVEN',144,'Meme','False Floor'],
  ['Candle Cobra','COBRA',153,'L1','Long Wick'],
  ['Margin Moose','MOOSE',162,'AI','Margin Call'],
  ['Finality Fox','FOX',171,'Gaming','Last Word'],
  ['Quiet Quokka Quinn','QUOK',176,'AI','Quiet Accumulation'],
  ['Flash Crash Frankie','CRSH',181,'Meme','Flash Rebound'],
  ['Stable Peg Penny','PEGG',186,'DeFi','Peg Walk'],
  ['Forklift Felix','FRKL',191,'L1','Forked Path'],
  ['Oracle Olive','ORCL',196,'Gaming','Oracle Loop'],
  ['Liquidity Lynx','LYNX',201,'AI','Thin Book'],
  ['Airdrop Ada','DROP',206,'DeFi','Drop Ladder'],
  ['Shortstack Sam','SHRT',211,'Meme','Squeeze Cycle'],
  ['Night Market Nori','NORI',216,'L1','After Hours'],
  ['Treasury Tortoise','TRSY',221,'Gaming','Slow Reserve'],
  ['Volatility Vee','VOLA',226,'AI','Volatility Wave'],
  ['Moonshot Marlow','MOON',231,'DeFi','Final Orbit'],
];

// Balanced ternary gives each boss one of 24 unique three-turn intent cycles.
// The pattern remains previewable and deterministic for both live and staged battles.
const moves=['LONG','SHORT','HOLD'];
const patternFor=index=>[Math.floor(index/9),Math.floor(index/3)%3,index%3].map(n=>moves[n]);
export const BOSSES = bossData.map(([name,portrait,hp,theme,patternName],index)=>{
  const pattern=patternFor(index);
  return {index,name,portrait,hp:72+index*5,theme,patternName,pattern,intent:pattern[0],atk:12+Math.min(index,11)};
});

export function nextIntent(boss,turn){
  if(Array.isArray(boss?.pattern)&&boss.pattern.length)return boss.pattern[turn%boss.pattern.length];
  if(turn%3===0)return 'HOLD';
  return (turn+boss.index)%2?'SHORT':'LONG';
}

export function validateOpponents(){
  const uniqueNames=new Set(BOSSES.map(boss=>boss.name)).size;
  const uniquePatterns=new Set(BOSSES.map(boss=>boss.pattern.join('/'))).size;
  const uniquePatternNames=new Set(BOSSES.map(boss=>boss.patternName)).size;
  if(BOSSES.length!==24||uniqueNames!==24||uniquePatterns!==24||uniquePatternNames!==24) {
    throw new Error('Opponent catalogue must have 24 unique bosses and telegraph patterns.');
  }
  return {bosses:BOSSES.length,uniqueNames,uniquePatterns,uniquePatternNames};
}
