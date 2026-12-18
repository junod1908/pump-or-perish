export function juice(state, kind = 'hit') {
  if (globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    state.shake = 0; state.animationLife = 0; state.particles = [];
    if (kind === 'win' || kind === 'loss') { state.flash = ''; return; }
  }
  const tier = kind === 'win' || kind === 'loss' ? 16 : kind === 'slam' || kind === 'hit' ? 9 : 4;
  state.shake = Math.max(state.shake, tier);
  state.animationKind = kind;
  state.animationLife = kind === 'deal' ? 24 : kind === 'flip' ? 18 : 12;
  const count = kind === 'win' ? 42 : kind === 'loss' ? 26 : kind === 'deal' ? 18 : kind === 'flip' ? 6 : 12;
  const palette = kind === 'loss' ? ['#ff5264','#fff1d0'] : ['#8be28b','#ffd166'];
  state.particles = Array.from({ length: count }, (_, index) => ({
    x: 640,
    y: kind === 'deal' ? 540 : 340,
    vx: Math.cos(index * 2.4) * (index % 7 + 2),
    vy: Math.sin(index * 2.4) * (index % 7 + 2) - (kind === 'win' ? 3 : 0),
    life: kind === 'win' || kind === 'loss' ? 58 : 34,
    maxLife: kind === 'win' || kind === 'loss' ? 58 : 34,
    color: palette[index % palette.length],
  }));
  state.flash = kind === 'loss' ? '#ff3848' : kind === 'win' ? '#fff05a' : '';
}

export function updateJuice(state) {
  if (state.shake > 0) state.shake *= 0.82;
  if (state.animationLife > 0) state.animationLife -= 1;
  if (state.floatLife > 0) { state.floatLife -= 1; if (state.floatLife === 0) state.floatDamage = 0; }
  for (const particle of state.particles) {
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.life -= 1;
  }
  state.particles = state.particles.filter(particle => particle.life > 0);
}
