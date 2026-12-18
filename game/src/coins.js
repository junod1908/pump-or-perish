// 240 cards: 60 factual ticker labels, 60 original parody coins, 120 expedition mascots.
const legacy = [
  ['Bitcoin','BTC'],['Ethereum','ETH'],['Solana','SOL'],['Avalanche','AVAX'],['Polygon','POL'],['Cosmos','ATOM'],['Polkadot','DOT'],['Near','NEAR'],['Cardano','ADA'],['Sui','SUI'],['Aptos','APT'],['Injective','INJ'],
  ['Arbitrum','ARB'],['Optimism','OP'],['Starknet','STRK'],['Celestia','TIA'],['Sei','SEI'],['Algorand','ALGO'],['Dogecoin','DOGE'],['Pepe','PEPE'],['Shiba Inu','SHIB'],['Bonk','BONK'],['Floki','FLOKI'],['Wif','WIF'],
  ['Popcat','POPCAT'],['Brett','BRETT'],['Mog','MOG'],['Turbo','TURBO'],['Book of Meme','BOME'],['Neiro','NEIRO'],['Uniswap','UNI'],['Aave','AAVE'],['Lido','LDO'],['Maker','MKR'],['Curve','CRV'],['Sushi','SUSHI'],
  ['Jupiter','JUP'],['Raydium','RAY'],['PancakeSwap','CAKE'],['Ondo','ONDO'],['Fetch.ai','FET'],['Render','RENDER'],['Bittensor','TAO'],['The Graph','GRT'],['Akash','AKT'],['Worldcoin','WLD'],['Ocean','OCEAN'],['Arkham','ARKM'],
  ['Immutable','IMX'],['Gala','GALA'],['Beam','BEAM'],['Ronin','RON'],['Enjin','ENJ'],['Pixels','PIXEL'],['Illuvium','ILV'],['Axie Infinity','AXS'],['Treasure','MAGIC'],['Yield Guild','YGG'],['SuperVerse','SUPER'],['Wilder World','WILD'],
];
const fictionalBases = [
  ['Moon Mongoose','MNGZ'],['Rug Raccoon','RUGR'],['Pumpkin Protocol','PMPK'],['Hype Heron','HYRN'],['Bagholder Bear','BGBR'],['Candle Cobra','CNDR'],['FOMO Ferret','FOMR'],['Yield Yak','YLYK'],['Slippage Sloth','SLTH'],['Degen Dingo','DNGO'],['Chart Chameleon','CHML'],['Whale Wink','WHNK'],
  ['Bloop Bison','BLPN'],['Wick Wizard','WCKW'],['Dip Duck','DIPD'],['Green Goblin','GRNB'],['Exit Eel','EXEL'],['Gamma Gecko','GAMG'],['Alpha Alpaca','ALPA'],['Rugproof Raven','RVRN'],['Meme Meteor','METR'],['Panic Panda','PNPD'],['Stake Snake','STKS'],['Vault Vulture','VULT'],
  ['Orbit Otter','ORBT'],['Flash Fox','FLXF'],['Limit Llama','LIMT'],['Breakout Badger','BRKR'],['Beartrap Beetle','BTRP'],['Moonbeam Moose','MOOS'],['Oracle Opossum','OPSM'],['Liquidity Lynx','LYNX'],['Fork Flamingo','FRKG'],['Airdrop Ant','ADRP'],['Stable Stoat','STOT'],['Burning Baku','BAKU'],
  ['Rally Rhino','RLYR'],['Shorts Shrew','SHRW'],['Leverage Lemur','LEMR'],['Spread Sparrow','SPRD'],['Blocky Buffalo','BLKF'],['Index Ibex','IBEX'],['Signal Salamander','SIGL'],['Trend Tern','TRND'],['Market Marmot','MRMT'],['Float Falcon','FLTC'],['Reserve Reindeer','RSRV'],['Ticker Tiger','TIGR'],
  ['Chartreuse Corgi','CRGY'],['Volatility Viper','VOLV'],['Margin Magpie','MARG'],['Copper Cougar','COPR'],['Satoshi Sable','SABL'],['Candlestick Cat','CNDL'],['Bluechip Binturong','BLCH'],['Token Toucan','TOKN'],['Price Pika','PRCE'],['Signal Seal','SEAL'],['Pumpkin Plover','PLOV'],['Rugpull Robin','RBRN'],
];
export const SUITS = [
  {name:'L1',shape:'◆',color:'#43d7ff',beats:'DeFi'}, {name:'Meme',shape:'★',color:'#ff5f93',beats:'Gaming'},
  {name:'DeFi',shape:'⬡',color:'#ffd166',beats:'Meme'}, {name:'AI',shape:'▲',color:'#b78cff',beats:'L1'}, {name:'Gaming',shape:'●',color:'#77e39b',beats:'AI'},
];
export const ABILITIES = ['Diamond Hands','Whale Shield','Moonshot','Rug Risk','Stable Peg','Airdrop','Burn','Fork','Staking','Flash Loan','Oracle','Paper Hands'];
// Ten expeditions × twelve creatures: each pair has a unique name and four-letter ticker.
// These are fictional characters, not repeated labels or numbered copies of existing coins.
const expeditions = [['Solar','SO'],['Lunar','LU'],['Neon','NE'],['Coral','CO'],['Arctic','AR'],['Velvet','VE'],['Cosmic','CS'],['Amber','AM'],['Prism','PR'],['Comet','CM']];
const creatures = [['Axolotl','AX'],['Puffin','PU'],['Tapir','TA'],['Mantis','MA'],['Quokka','QU'],['Narwhal','NA'],['Firefly','FI'],['Pangolin','PA'],['Capybara','CA'],['Ocelot','OC'],['Kingfisher','KI'],['Wombat','WO']];
const expeditionCoins = expeditions.flatMap(([expedition,prefix]) => creatures.map(([creature,suffix]) => [`${expedition} ${creature}`,`${prefix}${suffix}`]));
const names = [...legacy, ...fictionalBases, ...expeditionCoins];
const tiers = ['Common','Rare','Epic','Legendary','Mythic'];
export const COINS = names.map(([name,ticker], index) => ({
  id:index, name, ticker, suit:SUITS[Math.floor(index/12)%5].name,
  tier: tiers[index%60 < 20 ? 0 : index%60 < 36 ? 1 : index%60 < 48 ? 2 : index%60 < 56 ? 3 : 4],
  // New editions change ability, power, volatility and momentum while keeping v9's power range.
  ability:ABILITIES[(index+(index>=120?5:0))%ABILITIES.length],
  atk:10+(index%6)*3+Math.floor((index%120)/12)*2+(index>=120?1:0),
  cost:4+(index%5)*2, volatility:4+((index*7+(index>=120?3:0))%24),
  momentum:((index*13+(index>=120?4:0))%11)-5,
  price:1.2+index*2.71, change:0, spark:[0,0,0,0,0,0,0,0], fictional:index>=60,
}));
export function validateCatalogue(){
  const tierCounts=Object.fromEntries(tiers.map(t=>[t,COINS.filter(c=>c.tier===t).length]));
  const suitCounts=Object.fromEntries(SUITS.map(s=>[s.name,COINS.filter(c=>c.suit===s.name).length]));
  const abilityCounts=Object.fromEntries(ABILITIES.map(a=>[a,COINS.filter(c=>c.ability===a).length]));
  const uniqueNames=new Set(COINS.map(c=>c.name)).size;
  const uniqueTickers=new Set(COINS.map(c=>c.ticker)).size;
  const uniqueBuilds=new Set(COINS.map(c=>[c.suit,c.ability,c.atk,c.cost,c.volatility,c.momentum].join('|'))).size;
  const assert=(condition,message)=>{if(!condition)throw new Error(`Catalogue: ${message}`);};
  assert(COINS.length===240,'expected exactly 240 cards');
  assert(uniqueNames===240 && uniqueTickers===240,'expected 240 unique names and tickers');
  assert(new Set(COINS.map(c=>c.id)).size===240,'duplicate card IDs');
  assert(uniqueBuilds===240,'duplicate suit/ability/stat build');
  assert(Object.values(suitCounts).every(n=>n===48),'expected 48 cards per suit');
  assert(Object.values(abilityCounts).every(n=>n===20),'expected 20 cards per ability');
  assert([80,64,48,32,16].every((n,i)=>tierCounts[tiers[i]]===n),'incorrect tier balance');
  return {cards:COINS.length,uniqueNames,uniqueTickers,uniqueBuilds,tiers:tierCounts,suits:suitCounts,abilities:abilityCounts,fictional:COINS.filter(c=>c.fictional).length};
}
