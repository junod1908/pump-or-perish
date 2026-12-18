// The 60-card coin catalogue. Each suit appears 12 times; all badge art is geometric and original.
const names = [
  ['Bitcoin', 'BTC'], ['Ethereum', 'ETH'], ['Solana', 'SOL'], ['Avalanche', 'AVAX'],
  ['Polygon', 'POL'], ['Cosmos', 'ATOM'], ['Polkadot', 'DOT'], ['Near', 'NEAR'],
  ['Cardano', 'ADA'], ['Sui', 'SUI'], ['Aptos', 'APT'], ['Injective', 'INJ'],
  ['Arbitrum', 'ARB'], ['Optimism', 'OP'], ['Starknet', 'STRK'], ['Celestia', 'TIA'],
  ['Sei', 'SEI'], ['Algorand', 'ALGO'], ['Dogecoin', 'DOGE'], ['Pepe', 'PEPE'],
  ['Shiba Inu', 'SHIB'], ['Bonk', 'BONK'], ['Floki', 'FLOKI'], ['Wif', 'WIF'],
  ['Popcat', 'POPCAT'], ['Brett', 'BRETT'], ['Mog', 'MOG'], ['Turbo', 'TURBO'],
  ['Book of Meme', 'BOME'], ['Neiro', 'NEIRO'], ['Uniswap', 'UNI'], ['Aave', 'AAVE'],
  ['Lido', 'LDO'], ['Maker', 'MKR'], ['Curve', 'CRV'], ['Sushi', 'SUSHI'],
  ['Jupiter', 'JUP'], ['Raydium', 'RAY'], ['PancakeSwap', 'CAKE'], ['Ondo', 'ONDO'],
  ['Fetch.ai', 'FET'], ['Render', 'RENDER'], ['Bittensor', 'TAO'], ['The Graph', 'GRT'],
  ['Akash', 'AKT'], ['Worldcoin', 'WLD'], ['Ocean', 'OCEAN'], ['Arkham', 'ARKM'],
  ['Immutable', 'IMX'], ['Gala', 'GALA'], ['Beam', 'BEAM'], ['Ronin', 'RON'],
  ['Enjin', 'ENJ'], ['Pixels', 'PIXEL'], ['Illuvium', 'ILV'], ['Axie Infinity', 'AXS'],
  ['Treasure', 'MAGIC'], ['Yield Guild', 'YGG'], ['SuperVerse', 'SUPER'], ['Wilder World', 'WILD'],
];
export const SUITS = [
  { name: 'L1', shape: '◆', color: '#55d9ff', beats: 'DeFi' },
  { name: 'Meme', shape: '★', color: '#ff6f91', beats: 'Gaming' },
  { name: 'DeFi', shape: '⬡', color: '#ffd166', beats: 'Meme' },
  { name: 'AI', shape: '▲', color: '#bd91ff', beats: 'L1' },
  { name: 'Gaming', shape: '●', color: '#8be28b', beats: 'AI' },
];
export const ABILITIES = [
  'Diamond Hands', 'Whale Shield', 'Moonshot', 'Rug Risk', 'Stable Peg', 'Airdrop',
  'Burn', 'Fork', 'Staking', 'Flash Loan', 'Oracle', 'Paper Hands',
];

export const COINS = names.map(([name, ticker], index) => ({
  id: index,
  name,
  ticker,
  suit: SUITS[Math.floor(index / 12)].name,
  tier: index < 20 ? 'Common' : index < 36 ? 'Rare' : index < 48 ? 'Epic' : index < 56 ? 'Legendary' : 'Mythic',
  ability: ABILITIES[index % 12],
  atk: 10 + (index % 6) * 3 + Math.floor(index / 12) * 2,
  cost: 4 + (index % 5) * 2,
  volatility: 4 + (index * 7 % 24),
  momentum: (index * 13 % 11) - 5,
  price: 1.2 + index * 2.71,
  change: 0,
  spark: [0, 0, 0, 0, 0, 0, 0, 0],
}));
export function validateCatalogue() {
  const tierCounts = Object.fromEntries(['Common','Rare','Epic','Legendary','Mythic'].map(t=>[t,COINS.filter(c=>c.tier===t).length]));
  const suitCounts = Object.fromEntries(SUITS.map(s=>[s.name,COINS.filter(c=>c.suit===s.name).length]));
  const abilityCounts = Object.fromEntries(ABILITIES.map(a=>[a,COINS.filter(c=>c.ability===a).length]));
  return { cards:COINS.length, tiers:tierCounts, suits:suitCounts, abilities:abilityCounts };
}
