export function juice(state, kind = 'hit') {
  state.shake = Math.max(state.shake, kind === 'win' ? 16 : kind === 'hit' ? 9 : 4);
  const count = kind === 'win' ? 28 : 12;
  state.particles = Array.from({ length: count }, (_, index) => ({
    x: 640,
    y: 340,
    vx: Math.cos(index) * (index % 5 + 1),
    vy: Math.sin(index) * (index % 5 + 1),
    life: 34,
    color: index % 2 ? '#8be28b' : '#ffd166',
  }));
  state.flash = kind === 'loss' ? '#ff3848' : '';
}

export function updateJuice(state) {
  if (state.shake > 0) state.shake *= 0.82;
  for (const particle of state.particles) {
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.life -= 1;
  }
  state.particles = state.particles.filter(particle => particle.life > 0);
}
