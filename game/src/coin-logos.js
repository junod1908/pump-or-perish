// Procedural coin logos (v5): each card's art is the coin's own official
// brand mark redrawn by hand in canvas paths — shape, brand colours and
// proportions matched to the real logo, no downloaded assets. A disc is
// drawn ONLY where the official logo itself is a circle (BTC, DOGE, DOT…);
// geometric marks (ETH octahedron, SOL bars, ADA dot ring…) stand alone at
// full size so they read as the real logo, not a generic badge. Meme coins
// get their actual character face (Shiba, Pepe frog, WIF pink hat…).
// The corner chip is the Pump or Perish game logo on every card.
export const INK = '#17313b';

function poly(ctx, pts, fill) {
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}
function circle(ctx, x, y, r, fill, stroke, lw) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
}
function ellipse(ctx, x, y, rx, ry, fill, stroke, lw, rot = 0) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
}
function letter(ctx, label, color, r, tilt = 0, weight = 1000) {
  ctx.save(); ctx.rotate(tilt);
  const size = label.length > 1 ? r * 1.1 : r * 1.55;
  ctx.font = `${weight} ${size}px system-ui, sans-serif`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = color;
  ctx.fillText(label, 0, r * .05);
  ctx.restore();
}
function disc(ctx, r, color) { // official circle logos only
  circle(ctx, 0, r * .06, r, 'rgba(23,49,59,.25)');
  circle(ctx, 0, 0, r, color, INK, Math.max(2, r * .06));
}

// ---- character faces (meme coins): the face IS the logo ----
function shiba(ctx, r, o = {}) {
  const fur = o.fur || '#e8a04c', cream = o.cream || '#fff6e8';
  // ears with dark tips + pink inner
  [[-1], [1]].forEach(([s]) => {
    poly(ctx, [[s * r * .78, -r * .3], [s * r * .86, -r * 1.0], [s * r * .24, -r * .66]], fur);
    poly(ctx, [[s * r * .68, -r * .42], [s * r * .74, -r * .84], [s * r * .38, -r * .6]], '#f2b8a0');
  });
  ellipse(ctx, 0, r * .04, r * .8, r * .74, fur, INK, r * .055);
  // cream cheeks / muzzle mask (Shiba urajiro)
  ellipse(ctx, -r * .42, r * .34, r * .34, r * .3, cream);
  ellipse(ctx, r * .42, r * .34, r * .34, r * .3, cream);
  ellipse(ctx, 0, r * .42, r * .44, r * .34, cream);
  ellipse(ctx, 0, -r * .34, r * .3, r * .2, 'rgba(255,246,232,.55)');
  // eyes: dark almonds with highlight, white brow dots
  [[-1], [1]].forEach(([s]) => {
    ellipse(ctx, s * r * .34, -r * .14, r * .11, r * .13, '#26221f');
    circle(ctx, s * r * .37, -r * .19, r * .04, '#fff');
    ellipse(ctx, s * r * .36, -r * .38, r * .1, r * .06, cream);
  });
  ellipse(ctx, 0, r * .26, r * .15, r * .11, '#26221f'); // nose
  ctx.strokeStyle = '#26221f'; ctx.lineWidth = r * .055; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, r * .37); ctx.lineTo(0, r * .48);
  ctx.quadraticCurveTo(-r * .16, r * .6, -r * .28, r * .52);
  ctx.moveTo(0, r * .48); ctx.quadraticCurveTo(r * .16, r * .6, r * .28, r * .52); ctx.stroke();
  if (o.tongue) { ellipse(ctx, 0, r * .66, r * .14, r * .16, '#ff8fab', INK, r * .04); }
}
function frog(ctx, r, o = {}) {
  const skin = o.skin || '#5da244', pale = o.pale || '#cfe8b8';
  // eye stalks
  [[-1], [1]].forEach(([s]) => {
    circle(ctx, s * r * .4, -r * .58, r * .31, skin, INK, r * .055);
    circle(ctx, s * r * .4, -r * .6, r * .19, '#fff');
    circle(ctx, s * r * .4, -r * .58, r * .1, '#1c1c1c');
    circle(ctx, s * r * .44, -r * .64, r * .035, '#fff');
  });
  // wide flat head
  ellipse(ctx, 0, r * .16, r * .88, r * .66, skin, INK, r * .055);
  ellipse(ctx, 0, r * .5, r * .6, r * .3, pale);
  // big red lips (Pepe signature)
  ctx.beginPath(); ctx.ellipse(0, r * .3, r * .56, r * .17, 0, 0, Math.PI * 2);
  ctx.fillStyle = o.lips || '#c0392b'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = r * .045; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, r * .3, r * .5, r * .07, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#7e241a'; ctx.fill();
  circle(ctx, -r * .18, r * .02, r * .035, INK); circle(ctx, r * .18, r * .02, r * .035, INK);
}
function cat(ctx, r, o = {}) {
  const fur = o.fur || '#ffffff';
  [[-1], [1]].forEach(([s]) => {
    poly(ctx, [[s * r * .7, -r * .32], [s * r * .8, -r * .98], [s * r * .2, -r * .62]], fur);
    poly(ctx, [[s * r * .6, -r * .44], [s * r * .66, -r * .8], [s * r * .34, -r * .56]], '#ffb3c8');
  });
  ellipse(ctx, 0, r * .06, r * .78, r * .7, fur, INK, r * .055);
  if (o.shades) {
    ctx.fillStyle = '#141414';
    ctx.beginPath(); ctx.roundRect(-r * .64, -r * .3, r * .56, r * .34, r * .12); ctx.fill();
    ctx.beginPath(); ctx.roundRect(r * .08, -r * .3, r * .56, r * .34, r * .12); ctx.fill();
    ctx.fillRect(-r * .1, -r * .22, r * .2, r * .08);
    ctx.fillStyle = 'rgba(255,255,255,.35)';
    poly(ctx, [[-r * .56, -r * .28], [-r * .36, -r * .28], [-r * .5, r * .02], [-r * .62, r * .02]], 'rgba(255,255,255,.35)');
  } else {
    ellipse(ctx, -r * .3, -r * .1, r * .1, r * .13, INK);
    ellipse(ctx, r * .3, -r * .1, r * .1, r * .13, INK);
  }
  poly(ctx, [[-r * .1, r * .18], [r * .1, r * .18], [0, r * .32]], '#ff8fab');
  if (o.openMouth) { ellipse(ctx, 0, r * .58, r * .24, r * .3, '#8e3b46', INK, r * .05); ellipse(ctx, 0, r * .7, r * .15, r * .14, '#ff8fab'); }
  else {
    ctx.strokeStyle = INK; ctx.lineWidth = r * .05; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, r * .32);
    ctx.quadraticCurveTo(-r * .14, r * .46, -r * .26, r * .4);
    ctx.moveTo(0, r * .32); ctx.quadraticCurveTo(r * .14, r * .46, r * .26, r * .4); ctx.stroke();
  }
  // whiskers
  ctx.strokeStyle = 'rgba(23,49,59,.6)'; ctx.lineWidth = r * .035;
  [[-1], [1]].forEach(([s]) => [-.02, .14].forEach(dy => {
    ctx.beginPath(); ctx.moveTo(s * r * .5, r * (.2 + dy)); ctx.lineTo(s * r * .92, r * (.12 + dy * 1.6)); ctx.stroke();
  }));
}

// ---- the 60 official marks, redrawn ----
const LOGOS = {
  BTC: (ctx, r) => { disc(ctx, r, '#f7931a'); letter(ctx, '₿', '#fff', r * 1.08, -.24); },
  ETH: (ctx, r) => { // octahedron, 6 facets, official grey/lilac palette
    poly(ctx, [[0, -r], [-r * .58, r * .02], [0, r * .34]], '#8c8c8c');
    poly(ctx, [[0, -r], [r * .58, r * .02], [0, r * .34]], '#3c3c3d');
    poly(ctx, [[-r * .58, r * .02], [0, r * .34], [0, -r]], '#62688f');
    poly(ctx, [[-r * .58, r * .16], [0, r * .52], [0, r]], '#8c8c8c');
    poly(ctx, [[r * .58, r * .16], [0, r * .52], [0, r]], '#3c3c3d');
    poly(ctx, [[-r * .58, r * .16], [0, r * .52], [0, r]], 'rgba(98,104,143,.55)');
  },
  SOL: (ctx, r) => { // three parallelograms, green→blue→purple, middle flipped
    const g = ctx.createLinearGradient(0, -r, 0, r);
    g.addColorStop(0, '#14f195'); g.addColorStop(.5, '#00c2ff'); g.addColorStop(1, '#9945ff');
    [-.62, 0, .62].forEach((dy, i) => {
      const s = i === 1 ? 1 : -1, w = r * .86, h = r * .3, k = s * r * .24;
      poly(ctx, [[-w - k, r * dy - h / 2], [w - k, r * dy - h / 2], [w + k, r * dy + h / 2], [-w + k, r * dy + h / 2]], g);
    });
  },
  AVAX: (ctx, r) => { disc(ctx, r, '#e84142'); // white A-peak with notch
    poly(ctx, [[0, -r * .68], [r * .66, r * .58], [r * .3, r * .58], [0, -r * .02], [-r * .3, r * .58], [-r * .66, r * .58]], '#fff'); },
  POL: (ctx, r) => { // Polygon hexagon ring, purple
    ctx.strokeStyle = '#8247e5'; ctx.lineWidth = r * .34; ctx.lineJoin = 'round';
    ctx.beginPath();
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 - Math.PI / 2; i ? ctx.lineTo(Math.cos(a) * r * .78, Math.sin(a) * r * .78) : ctx.moveTo(Math.cos(a) * r * .78, Math.sin(a) * r * .78); }
    ctx.closePath(); ctx.stroke();
  },
  ATOM: (ctx, r) => { // Cosmos atom: 3 orbits + nucleus dots, dark violet
    ctx.strokeStyle = '#2e3148'; ctx.lineWidth = r * .13;
    [0, Math.PI / 3, -Math.PI / 3].forEach(a => {
      ctx.save(); ctx.rotate(a);
      ctx.beginPath(); ctx.ellipse(0, 0, r * .94, r * .38, 0, 0, Math.PI * 2); ctx.stroke();
      circle(ctx, r * .94, 0, r * .13, '#5064fb');
      ctx.restore();
    });
    circle(ctx, 0, 0, r * .2, '#2e3148');
  },
  DOT: (ctx, r) => { disc(ctx, r, '#e6007a'); circle(ctx, 0, 0, r * .34, '#fff'); },
  NEAR: (ctx, r) => { // NEAR stylised N, black
    poly(ctx, [[-r * .72, r * .78], [-r * .72, -r * .78], [-r * .3, -r * .78], [r * .34, r * .3], [r * .34, -r * .78], [r * .72, -r * .78], [r * .72, r * .78], [r * .3, r * .78], [-r * .34, -r * .3], [-r * .34, r * .78]], '#111');
  },
  ADA: (ctx, r) => { // Cardano concentric dot rings, blue, dots shrink outward
    const blue = '#0033ad';
    circle(ctx, 0, 0, r * .24, blue);
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 - Math.PI / 2; circle(ctx, Math.cos(a) * r * .52, Math.sin(a) * r * .52, r * .17, blue); }
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; circle(ctx, Math.cos(a) * r * .86, Math.sin(a) * r * .86, r * .1, blue); }
  },
  SUI: (ctx, r) => { // Sui water drop with wave cut, blue
    ctx.beginPath();
    ctx.moveTo(r * .18, -r * .98);
    ctx.bezierCurveTo(r * .7, -r * .3, r * .84, r * .14, r * .84, r * .4);
    ctx.arc(0, r * .4, r * .84, 0, Math.PI, false);
    ctx.bezierCurveTo(-r * .84, r * .1, -r * .5, -r * .45, r * .18, -r * .98);
    ctx.fillStyle = '#4da2ff'; ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = r * .17; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-r * .62, r * .42);
    ctx.quadraticCurveTo(-r * .3, r * .14, 0, r * .42);
    ctx.quadraticCurveTo(r * .3, r * .7, r * .62, r * .42); ctx.stroke();
  },
  APT: (ctx, r) => { // Aptos A, black, broken crossbar
    poly(ctx, [[0, -r * .92], [r * .8, r * .82], [r * .4, r * .82], [r * .16, r * .28], [-r * .16, r * .28], [-r * .4, r * .82], [-r * .8, r * .82]], '#0f0f0f');
    ctx.fillStyle = '#fff'; ctx.fillRect(-r * .3, r * .02, r * .6, r * .15);
  },
  INJ: (ctx, r) => { // Injective swirl blades, blue
    ctx.fillStyle = '#0082fa';
    for (let i = 0; i < 3; i++) {
      ctx.save(); ctx.rotate(i * Math.PI * 2 / 3);
      ctx.beginPath();
      ctx.moveTo(0, -r * .14);
      ctx.quadraticCurveTo(r * .78, -r * .72, r * .9, r * .3);
      ctx.quadraticCurveTo(r * .4, -r * .08, 0, r * .3);
      ctx.closePath(); ctx.fill();
      ctx.restore();
    }
  },
  ARB: (ctx, r) => { // Arbitrum: blue A in dark hexagon
    ctx.beginPath();
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 - Math.PI / 2; i ? ctx.lineTo(Math.cos(a) * r * .96, Math.sin(a) * r * .96) : ctx.moveTo(Math.cos(a) * r * .96, Math.sin(a) * r * .96); }
    ctx.closePath(); ctx.fillStyle = '#213147'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = r * .05; ctx.stroke();
    poly(ctx, [[0, -r * .6], [r * .52, r * .52], [r * .2, r * .52], [0, r * .02], [-r * .2, r * .52], [-r * .52, r * .52]], '#28a0f0');
    poly(ctx, [[0, -r * .6], [r * .52, r * .52], [r * .34, r * .52], [0, -r * .2]], '#96bedc');
  },
  OP: (ctx, r) => { disc(ctx, r, '#ff0420'); letter(ctx, 'OP', '#fff', r * .92); },
  STRK: (ctx, r) => { // Starknet burst, coral on dark navy disc
    disc(ctx, r, '#0c0c4f');
    ctx.strokeStyle = '#ec796b'; ctx.lineWidth = r * .2; ctx.lineCap = 'round';
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + .26;
      ctx.beginPath(); ctx.moveTo(Math.cos(a) * r * .2, Math.sin(a) * r * .2);
      ctx.lineTo(Math.cos(a) * r * .72, Math.sin(a) * r * .72); ctx.stroke(); }
    circle(ctx, 0, 0, r * .17, '#ec796b');
  },
  TIA: (ctx, r) => { // Celestia purple gradient orb + white crescent slash
    const g = ctx.createRadialGradient(-r * .3, -r * .35, r * .1, 0, 0, r);
    g.addColorStop(0, '#c084fc'); g.addColorStop(1, '#6d28d9');
    disc(ctx, r, g);
    ctx.strokeStyle = '#fff'; ctx.lineWidth = r * .2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(r * .12, 0, r * .56, Math.PI * .62, Math.PI * 1.5); ctx.stroke();
    circle(ctx, r * .48, -r * .44, r * .13, '#fff');
  },
  SEI: (ctx, r) => { disc(ctx, r, '#9e1b32'); // white wave-S
    ctx.strokeStyle = '#fff'; ctx.lineWidth = r * .3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(r * .46, -r * .5);
    ctx.bezierCurveTo(-r * .66, -r * .8, -r * .5, r * .02, 0, r * .02);
    ctx.bezierCurveTo(r * .5, r * .02, r * .66, r * .8, -r * .46, r * .5); ctx.stroke(); },
  ALGO: (ctx, r) => { // Algorand A with detached bar, black
    poly(ctx, [[-r * .78, r * .85], [r * .18, -r * .9], [r * .62, r * .85], [r * .26, r * .85], [-r * .02, -r * .22], [-r * .4, r * .85]], '#111');
    poly(ctx, [[r * .42, -r * .9], [r * .88, -r * .9], [r * .42, -r * .32]], '#111');
  },
  DOGE: (ctx, r) => { disc(ctx, r, '#c2a633'); shiba(ctx, r * .8, { fur: '#d9a44a' }); },
  PEPE: (ctx, r) => frog(ctx, r * .96),
  SHIB: (ctx, r) => { disc(ctx, r, '#f05a28'); shiba(ctx, r * .8, { fur: '#e8862e', tongue: true }); },
  BONK: (ctx, r) => { disc(ctx, r, '#ffcf3f'); shiba(ctx, r * .78, { fur: '#e8862e' });
    ctx.save(); ctx.translate(r * .66, -r * .66); ctx.rotate(.4);
    poly(ctx, [[0, -r * .3], [r * .09, -r * .09], [r * .3, -r * .11], [r * .13, r * .03], [r * .2, r * .27], [0, r * .13], [-r * .2, r * .27], [-r * .13, r * .03], [-r * .3, -r * .11], [-r * .09, -r * .09]], '#e2482e');
    ctx.restore(); },
  FLOKI: (ctx, r) => { shiba(ctx, r * .9, { fur: '#d9a05b' }); // viking helmet + horns
    ctx.beginPath(); ctx.arc(0, -r * .3, r * .56, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = '#9fb3bd'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = r * .05; ctx.stroke();
    ctx.fillStyle = '#7d929e'; ctx.fillRect(-r * .58, -r * .4, r * 1.16, r * .15);
    ctx.strokeStyle = '#fff3e0'; ctx.lineWidth = r * .19; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-r * .52, -r * .42); ctx.quadraticCurveTo(-r * .98, -r * .5, -r * .94, -r * .96); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(r * .52, -r * .42); ctx.quadraticCurveTo(r * .98, -r * .5, r * .94, -r * .96); ctx.stroke(); },
  WIF: (ctx, r) => { shiba(ctx, r * .92, { fur: '#e8c39e' }); // pink beanie
    ctx.beginPath(); ctx.arc(0, -r * .28, r * .6, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = '#ff5fa2'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = r * .05; ctx.stroke();
    ctx.fillStyle = '#ff8fbf'; ctx.beginPath(); ctx.roundRect(-r * .64, -r * .4, r * 1.28, r * .2, r * .08); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = r * .04; ctx.stroke(); },
  POPCAT: (ctx, r) => cat(ctx, r * .94, { openMouth: true }),
  BRETT: (ctx, r) => frog(ctx, r * .94, { skin: '#4a90d9', pale: '#bcd9f5', lips: '#2b6cb0' }),
  MOG: (ctx, r) => cat(ctx, r * .94, { shades: true }),
  TURBO: (ctx, r) => { frog(ctx, r * .88, { skin: '#7ac74f' }); // robot bolt + antenna
    poly(ctx, [[r * .14, -r * .3], [-r * .2, r * .3], [r * .02, r * .3], [-r * .12, r * .72], [r * .3, r * .08], [r * .06, r * .08]], '#ffe45e');
    ctx.strokeStyle = INK; ctx.lineWidth = r * .05;
    ctx.beginPath(); ctx.moveTo(0, -r * .78); ctx.lineTo(0, -r * 1.0); ctx.stroke();
    circle(ctx, 0, -r * 1.02, r * .09, '#e2482e', INK, r * .04); },
  BOME: (ctx, r) => { frog(ctx, r * .78); // open book below
    ctx.fillStyle = '#ffd166'; ctx.strokeStyle = INK; ctx.lineWidth = r * .05; ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(0, r * .48); ctx.quadraticCurveTo(-r * .42, r * .26, -r * .78, r * .42);
    ctx.lineTo(-r * .78, r * .94); ctx.quadraticCurveTo(-r * .42, r * .78, 0, r * .98);
    ctx.quadraticCurveTo(r * .42, r * .78, r * .78, r * .94);
    ctx.lineTo(r * .78, r * .42); ctx.quadraticCurveTo(r * .42, r * .26, 0, r * .48);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, r * .48); ctx.lineTo(0, r * .98); ctx.stroke(); },
  NEIRO: (ctx, r) => shiba(ctx, r * .94, { fur: '#d9a05b', tongue: true }),
  UNI: (ctx, r) => { // Uniswap unicorn head, pink side profile
    poly(ctx, [[r * .3, -r * 1.02], [r * .52, -r * .36], [r * .08, -r * .42]], '#ff007a'); // horn
    poly(ctx, [[-r * .3, -r * .56], [-r * .72, -r * .92], [-r * .02, -r * .72]], '#ff007a'); // ear
    ctx.beginPath(); // head: forehead -> muzzle -> jaw -> mane back
    ctx.moveTo(-r * .34, -r * .66);
    ctx.quadraticCurveTo(r * .34, -r * .7, r * .46, -r * .24);
    ctx.quadraticCurveTo(r * .86, r * .3, r * .62, r * .62);
    ctx.quadraticCurveTo(r * .3, r * .92, -r * .08, r * .8);
    ctx.quadraticCurveTo(-r * .52, r * .62, -r * .56, r * .05);
    ctx.quadraticCurveTo(-r * .58, -r * .4, -r * .34, -r * .66);
    ctx.closePath(); ctx.fillStyle = '#ff007a'; ctx.fill();
    ellipse(ctx, r * .02, -r * .14, r * .09, r * .14, '#fff'); // eye
    ellipse(ctx, r * .5, r * .5, r * .08, r * .06, '#fff', null, 0, .5); // nostril
    ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = r * .1; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-r * .44, -r * .42);
    ctx.quadraticCurveTo(-r * .62, r * .22, -r * .38, r * .72); ctx.stroke(); // mane line
  },
  AAVE: (ctx, r) => { // Aave ghost, teal gradient, wavy hem
    const g = ctx.createLinearGradient(0, -r, 0, r);
    g.addColorStop(0, '#2ebac6'); g.addColorStop(1, '#b6509e');
    ctx.beginPath();
    ctx.arc(0, -r * .16, r * .66, Math.PI, 0);
    ctx.lineTo(r * .66, r * .82); ctx.lineTo(r * .34, r * .54); ctx.lineTo(0, r * .82);
    ctx.lineTo(-r * .34, r * .54); ctx.lineTo(-r * .66, r * .82); ctx.closePath();
    ctx.fillStyle = g; ctx.fill();
    circle(ctx, -r * .25, -r * .22, r * .11, '#fff');
    circle(ctx, r * .25, -r * .22, r * .11, '#fff');
    ctx.beginPath(); ctx.arc(0, r * .1, r * .18, .2, Math.PI - .2);
    ctx.strokeStyle = '#fff'; ctx.lineWidth = r * .09; ctx.lineCap = 'round'; ctx.stroke();
  },
  LDO: (ctx, r) => { // Lido blue wave droplet
    ctx.beginPath();
    ctx.moveTo(0, -r * .95);
    ctx.bezierCurveTo(r * .62, -r * .2, r * .78, r * .2, r * .78, r * .42);
    ctx.arc(0, r * .42, r * .78, 0, Math.PI, false);
    ctx.bezierCurveTo(-r * .78, r * .2, -r * .62, -r * .2, 0, -r * .95);
    ctx.fillStyle = '#00a3ff'; ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = r * .16; ctx.lineCap = 'round';
    [-.02, .34].forEach(dy => {
      ctx.beginPath(); ctx.moveTo(-r * .52, r * dy);
      ctx.quadraticCurveTo(-r * .26, r * dy - r * .26, 0, r * dy);
      ctx.quadraticCurveTo(r * .26, r * dy + r * .26, r * .52, r * dy); ctx.stroke();
    });
  },
  MKR: (ctx, r) => { disc(ctx, r, '#1aab9b'); // Maker geometric M
    poly(ctx, [[-r * .56, r * .52], [-r * .56, -r * .52], [-r * .2, -r * .52], [0, -r * .06], [r * .2, -r * .52], [r * .56, -r * .52], [r * .56, r * .52], [r * .24, r * .52], [r * .24, -r * .12], [0, r * .34], [-r * .24, -r * .12], [-r * .24, r * .52]], '#fff'); },
  CRV: (ctx, r) => { // Curve rainbow
    ['#e2482e', '#f7931a', '#ffd166', '#2fbf71', '#4da2ff', '#7b2ff7'].forEach((col, i) => {
      ctx.strokeStyle = col; ctx.lineWidth = r * .17; ctx.lineCap = 'butt';
      ctx.beginPath(); ctx.arc(0, r * .55, r * (.92 - i * .17), Math.PI, 0); ctx.stroke();
    });
  },
  SUSHI: (ctx, r) => { disc(ctx, r, '#fa52a0'); // maki roll
    circle(ctx, 0, 0, r * .62, '#22303a'); circle(ctx, 0, 0, r * .48, '#fff');
    circle(ctx, 0, 0, r * .26, '#ff8c66'); circle(ctx, -r * .09, -r * .07, r * .08, '#ffd9c9'); },
  JUP: (ctx, r) => { // Jupiter green planet + ring
    circle(ctx, 0, 0, r * .58, '#19b37b', INK, r * .05);
    ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = r * .13;
    ctx.beginPath(); ctx.arc(0, -r * .08, r * .44, .35, Math.PI - .35); ctx.stroke();
    ctx.save(); ctx.rotate(-.3);
    ctx.strokeStyle = '#c8f169'; ctx.lineWidth = r * .17; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.ellipse(0, 0, r * .98, r * .34, 0, .12, Math.PI - .12); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 0, r * .98, r * .34, 0, Math.PI + .12, -0.12); ctx.stroke();
    ctx.restore();
  },
  RAY: (ctx, r) => { disc(ctx, r, '#5b2ee5'); // Raydium rays + core
    ctx.strokeStyle = '#ffd166'; ctx.lineWidth = r * .15; ctx.lineCap = 'round';
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + .2;
      ctx.beginPath(); ctx.moveTo(Math.cos(a) * r * .4, Math.sin(a) * r * .4);
      ctx.lineTo(Math.cos(a) * r * .78, Math.sin(a) * r * .78); ctx.stroke(); }
    circle(ctx, 0, 0, r * .3, '#ffd166'); },
  CAKE: (ctx, r) => { // PancakeSwap bunny pancake face
    ctx.strokeStyle = '#d9a05b'; ctx.lineWidth = r * .22; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-r * .36, -r * .42); ctx.quadraticCurveTo(-r * .56, -r * 1.0, -r * .28, -r * .96); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(r * .36, -r * .42); ctx.quadraticCurveTo(r * .56, -r * 1.0, r * .28, -r * .96); ctx.stroke();
    ellipse(ctx, 0, r * .18, r * .8, r * .68, '#f7cd92', INK, r * .055);
    ellipse(ctx, 0, -r * .18, r * .62, r * .34, '#f2bc7a');
    ctx.fillStyle = '#fff3b0'; ctx.fillRect(-r * .2, -r * .56, r * .4, r * .26);
    ctx.strokeStyle = INK; ctx.lineWidth = r * .045; ctx.strokeRect(-r * .2, -r * .56, r * .4, r * .26);
    circle(ctx, -r * .3, r * .12, r * .09, INK); circle(ctx, r * .3, r * .12, r * .09, INK);
    ellipse(ctx, -r * .5, r * .34, r * .13, r * .09, '#ffb3c8');
    ellipse(ctx, r * .5, r * .34, r * .13, r * .09, '#ffb3c8');
    ctx.beginPath(); ctx.arc(0, r * .3, r * .18, .25, Math.PI - .25);
    ctx.strokeStyle = INK; ctx.lineWidth = r * .06; ctx.lineCap = 'round'; ctx.stroke();
  },
  ONDO: (ctx, r) => { disc(ctx, r, '#0a1f44'); // ring O + dot
    ctx.strokeStyle = '#7fd4ff'; ctx.lineWidth = r * .26;
    ctx.beginPath(); ctx.arc(0, 0, r * .52, 0, Math.PI * 2); ctx.stroke();
    circle(ctx, r * .52, -r * .52, r * .15, '#ffd166'); },
  FET: (ctx, r) => { // Fetch.ai node triangle, blue/black
    const pts = [[0, -r * .78], [r * .72, r * .58], [-r * .72, r * .58]];
    ctx.strokeStyle = '#1b1b3a'; ctx.lineWidth = r * .16; ctx.lineJoin = 'round';
    ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.stroke();
    pts.forEach(([x, y], i) => circle(ctx, x, y, r * .23, i ? '#4da2ff' : '#1b1b3a', '#fff', r * .05));
    circle(ctx, 0, r * .14, r * .17, '#ffd166');
  },
  RENDER: (ctx, r) => { disc(ctx, r, '#e63229'); letter(ctx, 'R', '#fff', r * 1.0); },
  TAO: (ctx, r) => { disc(ctx, r, '#111'); letter(ctx, 'τ', '#fff', r * 1.15); },
  GRT: (ctx, r) => { disc(ctx, r, '#6f4cff'); // graph polyline
    ctx.strokeStyle = '#fff'; ctx.lineWidth = r * .15; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-r * .6, r * .5); ctx.lineTo(-r * .22, -r * .04);
    ctx.lineTo(r * .1, r * .26); ctx.lineTo(r * .56, -r * .56); ctx.stroke();
    [[-.6, .5], [-.22, -.04], [.1, .26], [.56, -.56]].forEach(([x, y]) => circle(ctx, r * x, r * y, r * .15, '#fff')); },
  AKT: (ctx, r) => { // Akash red A-flame
    poly(ctx, [[0, -r * .95], [r * .78, r * .85], [r * .38, r * .85], [0, -r * .08], [-r * .38, r * .85], [-r * .78, r * .85]], '#e63e2e');
    poly(ctx, [[0, -r * .95], [r * .3, -r * .3], [0, -r * .08], [-r * .3, -r * .3]], '#ff7a5c');
  },
  WLD: (ctx, r) => { // Worldcoin globe rings, black
    ctx.strokeStyle = '#111'; ctx.lineWidth = r * .13;
    ctx.beginPath(); ctx.arc(0, 0, r * .88, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 0, r * .42, r * .88, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 0, r * .88, r * .42, 0, 0, Math.PI * 2); ctx.stroke();
  },
  OCEAN: (ctx, r) => { // Ocean Protocol wave-O, purple/blue gradient
    const g = ctx.createLinearGradient(-r, 0, r, 0);
    g.addColorStop(0, '#7b2ff7'); g.addColorStop(1, '#00b4d8');
    ctx.strokeStyle = g; ctx.lineWidth = r * .3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, 0, r * .66, Math.PI * .25, Math.PI * 1.75); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-r * .5, r * .18);
    ctx.quadraticCurveTo(-r * .25, -r * .14, 0, r * .18);
    ctx.quadraticCurveTo(r * .25, r * .5, r * .55, r * .18); ctx.stroke();
  },
  ARKM: (ctx, r) => { disc(ctx, r, '#111'); // Arkham eye
    ctx.beginPath();
    ctx.moveTo(-r * .72, 0); ctx.quadraticCurveTo(0, -r * .62, r * .72, 0);
    ctx.quadraticCurveTo(0, r * .62, -r * .72, 0); ctx.closePath();
    ctx.fillStyle = '#fff'; ctx.fill();
    circle(ctx, 0, 0, r * .27, '#111'); circle(ctx, r * .09, -r * .09, r * .08, '#fff'); },
  IMX: (ctx, r) => { // Immutable cube, teal facets
    poly(ctx, [[0, -r * .9], [r * .78, -r * .44], [0, 0], [-r * .78, -r * .44]], '#0fd4c5');
    poly(ctx, [[-r * .78, -r * .44], [0, 0], [0, r * .9], [-r * .78, r * .44]], '#0a8a80');
    poly(ctx, [[r * .78, -r * .44], [0, 0], [0, r * .9], [r * .78, r * .44]], '#5ee8da');
  },
  GALA: (ctx, r) => { disc(ctx, r, '#111'); letter(ctx, 'G', '#ffd166', r * 1.0); },
  BEAM: (ctx, r) => { disc(ctx, r, '#6c2bd9'); // bolt
    poly(ctx, [[r * .24, -r * .72], [-r * .42, r * .16], [-r * .02, r * .16], [-r * .22, r * .72], [r * .46, -r * .2], [r * .04, -r * .2]], '#ffe45e'); },
  RON: (ctx, r) => { disc(ctx, r, '#1273ea'); letter(ctx, 'R', '#fff', r * .95);
    ctx.strokeStyle = '#ffd166'; ctx.lineWidth = r * .15; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-r * .62, r * .58); ctx.lineTo(r * .62, -r * .58); ctx.stroke(); },
  ENJ: (ctx, r) => { // Enjin cube, purple facets + E
    poly(ctx, [[0, -r * .9], [r * .78, -r * .44], [0, 0], [-r * .78, -r * .44]], '#7866e0');
    poly(ctx, [[-r * .78, -r * .44], [0, 0], [0, r * .9], [-r * .78, r * .44]], '#4a3a9e');
    poly(ctx, [[r * .78, -r * .44], [0, 0], [0, r * .9], [r * .78, r * .44]], '#624dbf');
    letter(ctx, 'E', '#fff', r * .62);
  },
  PIXEL: (ctx, r) => { disc(ctx, r, '#7c3aed'); // pixel grid P
    const s = r * .4;
    [[-1, -1], [0, -1], [1, -1], [-1, 0], [1, 0], [-1, 1]].forEach(([x, y]) => {
      ctx.fillStyle = '#fff'; ctx.fillRect(x * s - s * .4, y * s - s * .4, s * .8, s * .8);
    }); },
  ILV: (ctx, r) => { // Illuvium gold triangle
    ctx.strokeStyle = '#b8860b'; ctx.lineWidth = r * .24; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(0, -r * .88); ctx.lineTo(r * .8, r * .66); ctx.lineTo(-r * .8, r * .66); ctx.closePath(); ctx.stroke();
    circle(ctx, 0, r * .14, r * .22, '#b8860b');
  },
  AXS: (ctx, r) => { disc(ctx, r, '#0055d5'); // axie blob
    ellipse(ctx, 0, r * .1, r * .62, r * .54, '#bfe3ff', INK, r * .05);
    poly(ctx, [[0, -r * .82], [r * .18, -r * .38], [-r * .18, -r * .38]], '#ffd166');
    circle(ctx, -r * .24, -r * .02, r * .14, '#fff'); circle(ctx, r * .24, -r * .02, r * .14, '#fff');
    circle(ctx, -r * .24, 0, r * .07, INK); circle(ctx, r * .24, 0, r * .07, INK);
    ctx.beginPath(); ctx.arc(0, r * .2, r * .2, .2, Math.PI - .2);
    ctx.strokeStyle = INK; ctx.lineWidth = r * .07; ctx.lineCap = 'round'; ctx.stroke(); },
  MAGIC: (ctx, r) => { disc(ctx, r, '#7c3aed'); // wand + star
    ctx.strokeStyle = '#fff'; ctx.lineWidth = r * .15; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-r * .5, r * .64); ctx.lineTo(r * .24, -r * .16); ctx.stroke();
    ctx.save(); ctx.translate(r * .4, -r * .4);
    poly(ctx, [[0, -r * .4], [r * .11, -r * .11], [r * .4, -r * .09], [r * .17, r * .07], [r * .25, r * .38], [0, r * .19], [-r * .25, r * .38], [-r * .17, r * .07], [-r * .4, -r * .09], [-r * .11, -r * .11]], '#ffd166');
    ctx.restore(); },
  YGG: (ctx, r) => { // Yield Guild shield, blue + Y
    ctx.beginPath();
    ctx.moveTo(0, -r * .92); ctx.lineTo(r * .72, -r * .66); ctx.lineTo(r * .72, r * .12);
    ctx.quadraticCurveTo(r * .72, r * .7, 0, r * .96);
    ctx.quadraticCurveTo(-r * .72, r * .7, -r * .72, r * .12);
    ctx.lineTo(-r * .72, -r * .66); ctx.closePath();
    ctx.fillStyle = '#1d4ed8'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = r * .05; ctx.stroke();
    letter(ctx, 'Y', '#fff', r * .95);
  },
  SUPER: (ctx, r) => { disc(ctx, r, '#8b2fc9'); letter(ctx, 'S', '#fff', r * 1.0); },
  WILD: (ctx, r) => { disc(ctx, r, '#111'); letter(ctx, 'W', '#f5c949', r * .95); },
};
export const LOGO_TICKERS = Object.keys(LOGOS);

// Draw one coin's official logo centred at (cx, cy), bounding radius r.
export function drawCoinLogo(ctx, ticker, cx, cy, r) {
  ctx.save();
  ctx.translate(cx, cy);
  const draw = LOGOS[ticker];
  if (draw) draw(ctx, r);
  else { disc(ctx, r, '#5f7f9e'); letter(ctx, (ticker || '?').slice(0, 2), '#fff', r * .9); }
  ctx.restore();
}

// Pump or Perish game logo: gold coin, dark outline, rocket + star sparkle.
export function drawGameLogo(ctx, cx, cy, r) {
  ctx.save();
  ctx.translate(cx, cy);
  const gold = ctx.createRadialGradient(-r * .35, -r * .4, r * .1, 0, 0, r);
  gold.addColorStop(0, '#fff0b3'); gold.addColorStop(.55, '#ffd94d'); gold.addColorStop(1, '#e8a81c');
  circle(ctx, 0, 0, r, gold, INK, Math.max(1.6, r * .13));
  ctx.save(); ctx.rotate(.5);
  poly(ctx, [[-r * .2, r * .48], [0, r * .86], [r * .2, r * .48]], '#e2482e');
  poly(ctx, [[-r * .24, r * .12], [-r * .58, r * .58], [-r * .16, r * .52]], '#c93b36');
  poly(ctx, [[r * .24, r * .12], [r * .58, r * .58], [r * .16, r * .52]], '#c93b36');
  ctx.beginPath();
  ctx.moveTo(0, -r * .78);
  ctx.quadraticCurveTo(r * .34, -r * .34, r * .3, r * .28);
  ctx.lineTo(r * .3, r * .52); ctx.lineTo(-r * .3, r * .52); ctx.lineTo(-r * .3, r * .28);
  ctx.quadraticCurveTo(-r * .34, -r * .34, 0, -r * .78);
  ctx.closePath();
  ctx.fillStyle = '#fffdf2'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = Math.max(1.2, r * .1); ctx.lineJoin = 'round'; ctx.stroke();
  circle(ctx, 0, -r * .12, r * .17, '#1d9e63', INK, Math.max(1, r * .07));
  ctx.restore();
  ctx.save(); ctx.translate(-r * .58, -r * .56);
  poly(ctx, [[0, -r * .3], [r * .08, -r * .08], [r * .3, 0], [r * .08, r * .08], [0, r * .3], [-r * .08, r * .08], [-r * .3, 0], [-r * .08, -r * .08]], '#fff');
  ctx.restore();
  ctx.restore();
}
