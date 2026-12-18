// 120-card catalogue: 60 retained ticker labels plus 60 fictional parody coins.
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
const names = [...legacy, ...fictionalBases];
const tiers = ['Common','Rare','Epic','Legendary','Mythic'];
export const COINS = names.map(([name,ticker], index) => ({
  id:index, name, ticker, suit:SUITS[Math.floor(index/12)%5].name,
  tier: tiers[index%60 < 20 ? 0 : index%60 < 36 ? 1 : index%60 < 48 ? 2 : index%60 < 56 ? 3 : 4],
  ability:ABILITIES[index%ABILITIES.length], atk:10+(index%6)*3+Math.floor(index/12)*2,
  cost:4+(index%5)*2, volatility:4+(index*7%24), momentum:(index*13%11)-5,
  price:1.2+index*2.71, change:0, spark:[0,0,0,0,0,0,0,0], fictional:index>=60,
}));
export function validateCatalogue(){
  const tierCounts=Object.fromEntries(tiers.map(t=>[t,COINS.filter(c=>c.tier===t).length]));
  const suitCounts=Object.fromEntries(SUITS.map(s=>[s.name,COINS.filter(c=>c.suit===s.name).length]));
  const abilityCounts=Object.fromEntries(ABILITIES.map(a=>[a,COINS.filter(c=>c.ability===a).length]));
  return {cards:COINS.length,tiers:tierCounts,suits:suitCounts,abilities:abilityCounts,fictional:COINS.filter(c=>c.fictional).length};
}
