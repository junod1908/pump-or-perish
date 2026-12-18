const bossData = [
  ['Paper Hands Pete','PAPER',72,'Meme'],['Leverage Larry','BULL',88,'L1'],['Influencer Ivy','STAR',102,'AI'],['Whale Wally','WHALE',118,'DeFi'],
  ['Exchange Erik','VAULT',132,'L1'],['Regulator Rita','GAVEL',148,'Gaming'],['ETF Eddie','ETF',166,'DeFi'],['The Market Maker','MAKER',190,'Meme'],
  ['Rugpull Rhea','RAVEN',214,'Meme'],['Candle Cobra','COBRA',238,'L1'],['Margin Moose','MOOSE',264,'AI'],['Finality Fox','FOX',294,'Gaming'],
];
export const BOSSES = bossData.map(([name,portrait,hp,theme],index)=>({index,name,portrait,hp,theme,intent:['LONG','SHORT','HOLD'][index%3],atk:12+index*2}));
export function nextIntent(boss,turn){
  if(turn%3===0)return 'HOLD';
  return (turn+boss.index)%2?'SHORT':'LONG';
}
