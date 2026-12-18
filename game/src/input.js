export function installInput(canvas, act) {
  const point = event => {
    const rect = canvas.getBoundingClientRect();
    return { x: (event.clientX - rect.left) * 1280 / rect.width, y: (event.clientY - rect.top) * 720 / rect.height };
  };
  window.addEventListener('keydown', event => {
    const key = event.key.toLowerCase();
    if ([' ', 'arrowleft', 'arrowright'].includes(key)) event.preventDefault();
    if (/^[1-5]$/.test(key)) act('select', Number(key) - 1);
    else if (key === 'q') act('stance', 'LONG');
    else if (key === 'w') act('stance', 'SHORT');
    else if (key === 'e') act('stance', 'HOLD');
    else if (key === 'l') act('leverage');
    else if (key === 'h') act('shop', 'heal');
    else if (key === 'u') act('shop', 'upgrade');
    else if (key === 's') act('shop', 'sell');
    else if (key === ' ' || key === 'enter') act('play');
    else if (key === 'p') act('pause');
    else if (key === 'm') act('mute');
    else if (key === 'r') act('restart');
  });

  canvas.addEventListener('pointerdown', event => act('pointer', point(event)));
  canvas.addEventListener('pointermove', event => act('hover', point(event)));
  canvas.addEventListener('pointerleave', () => act('hover', { x: -1, y: -1 }));
}
