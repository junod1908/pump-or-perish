// Tracks consecutive played suits and detects the three-card Moonshot chain.
export function recordSuit(state, suit) {
  state.suitHistory = [...(state.suitHistory || []), suit].slice(-3);
  const last = state.suitHistory;
  state.suitChain = last.length && last.every(item => item === last[0]) ? last.length : 1;
  state.moonshotReady = last.length === 3 && last.every(item => item === suit);
  state.bestSuitChain = Math.max(state.bestSuitChain || 0, state.suitChain);
  return state.moonshotReady;
}

export function chainSnapshot(state) {
  return (state.suitHistory || []).slice(-3);
}
