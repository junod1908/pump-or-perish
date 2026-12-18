// Procedural coin logos (v4): every card's art is the coin's own brand mark,
// drawn from simple canvas shapes in brand colours — no downloaded assets,
// no generic mascot face. Iconic coins get their real glyph (BTC tilted ₿ on
// orange, ETH two-tier diamond, SOL three gradient bars, DOGE Ð, PEPE frog…);
// less iconic coins get a bold brand-colour disc with a simple readable glyph
// or ticker letter. The corner chip is the Pump or Perish game logo on every
// card. Logos must read at 300px contact-sheet size: one disc, one glyph.
export const INK = '#17313b';

// [disc, glyph, glyphColour, label?] — label used by letter/word glyphs.
const LOGOS = {
  BTC:    ['#f7931a', 'btc', '#fff'],
  ETH:    ['#627eea', 'diamond', '#fff'],
  SOL:    ['#14151f', 'solbars', '#fff'],
  AVAX:   ['#e84142', 'peak', '#fff'],
  POL:    ['#8247e5', 'hexring', '#fff'],
  ATOM:   ['#2e3148', 'atom', '#fff'],
  DOT:    ['#e6007a', 'dotring', '#fff'],
  NEAR:   ['#111111', 'letter', '#fff', 'N'],
  ADA:    ['#0033ad', 'dotcluster', '#fff'],
  SUI:    ['#4da2ff', 'drop', '#fff'],
  APT:    ['#0f2b2e', 'aptA', '#4fe3c1'],
  INJ:    ['#0082fa', 'swirl', '#fff'],
  ARB:    ['#213147', 'letter', '#28a0f0', 'A'],
  OP:     ['#ff0420', 'letter', '#fff', 'OP'],
  STRK:   ['#0c0c4f', 'starburst', '#ec796b'],
  TIA:    ['#7b2ff7', 'crescent', '#fff'],
  SEI:    ['#9e1b32', 'waveS', '#fff'],
  ALGO:   ['#111111', 'algoA', '#fff'],
  DOGE:   ['#c2a633', 'letter', '#fff', 'Ð'],
  PEPE:   ['#3d8130', 'frog', '#b7e39a'],
  SHIB:   ['#f05a28', 'dog', '#fff3e0'],
  BONK:   ['#ffcf3f', 'dogburst', '#fff3e0'],
  FLOKI:  ['#8a5a2b', 'viking', '#ffe9c9'],
  WIF:    ['#e8a2c8', 'doghat', '#fff'],
  POPCAT: ['#ffd9e8', 'cat', '#333333'],
  BRETT:  ['#2b6cb0', 'frog', '#a8d8ff'],
  MOG:    ['#dfe9f5', 'catshades', '#222222'],
  TURBO:  ['#f7c948', 'frogbot', '#2f7d32'],
  BOME:   ['#1d3557', 'book', '#ffd166'],
  NEIRO:  ['#d9a05b', 'dog', '#fff7ea'],
  UNI:    ['#ff007a', 'unicorn', '#fff'],
  AAVE:   ['#2ebac6', 'ghost', '#fff'],
  LDO:    ['#00a3ff', 'wave', '#fff'],
  MKR:    ['#1aab9b', 'letter', '#fff', 'M'],
  CRV:    ['#1e1e2e', 'rainbow', '#fff'],
  SUSHI:  ['#fa52a0', 'sushi', '#fff'],
  JUP:    ['#0d3b2e', 'planet', '#c8f169'],
  RAY:    ['#5b2ee5', 'rays', '#ffd166'],
  CAKE:   ['#f7e3c3', 'pancake', '#b06a35'],
  ONDO:   ['#0a1f44', 'ringO', '#7fd4ff'],
  FET:    ['#1b1b3a', 'nodes', '#4da2ff'],
  RENDER: ['#e63229', 'letter', '#fff', 'R'],
  TAO:    ['#111111', 'letter', '#fff', 'τ'],
  GRT:    ['#6f4cff', 'graph', '#fff'],
  AKT:    ['#e63e2e', 'flameA', '#fff'],
  WLD:    ['#111111', 'globe', '#fff'],
  OCEAN:  ['#7b2ff7', 'wave', '#a8f0ff'],
  ARKM:   ['#111111', 'eye', '#fff'],
  IMX:    ['#0fd4c5', 'cube', '#0b2b33'],
  GALA:   ['#111111', 'letter', '#ffd166', 'G'],
  BEAM:   ['#6c2bd9', 'bolt', '#ffe45e'],
  RON:    ['#1273ea', 'slashR', '#fff'],
  ENJ:    ['#624dbf', 'cubeE', '#fff'],
  PIXEL:  ['#7c3aed', 'pixels', '#fff'],
  ILV:    ['#b8860b', 'triad', '#fff7d6'],
  AXS:    ['#0055d5', 'axie', '#bfe3ff'],
  MAGIC:  ['#7c3aed', 'wand', '#ffd166'],
  YGG:    ['#1d4ed8', 'shieldY', '#fff'],
  SUPER:  ['#8b2fc9', 'letter', '#fff', 'S'],
  WILD:   ['#111111', 'letter', '#f5c949', 'W'],
};
export const LOGO_TICKERS = Object.keys(LOGOS);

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
function letter(ctx, label, color, r, tilt = 0) {
  ctx.save(); ctx.rotate(tilt);
  const size = label.length > 1 ? r * 1.05 : r * 1.45;
  ctx.font = `1000 ${size}px system-ui, sans-serif`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = color;
  ctx.fillText(label, 0, r * .06);
  ctx.restore();
}
function frog(ctx, skin, r, bolt) {
  // Bulging eyes on top, wide head, big lips — reads as a frog at 300px.
  circle(ctx, -r * .38, -r * .52, r * .3, skin, INK, r * .07);
  circle(ctx, r * .38, -r * .52, r * .3, skin, INK, r * .07);
  circle(ctx, -r * .38, -r * .52, r * .15, '#fff');
  circle(ctx, r * .38, -r * .52, r * .15, '#fff');
  circle(ctx, -r * .38, -r * .5, r * .07, INK);
  circle(ctx, r * .38, -r * .5, r * .07, INK);
  ctx.beginPath(); ctx.ellipse(0, r * .18, r * .78, r * .58, 0, 0, Math.PI * 2);
  ctx.fillStyle = skin; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = r * .07; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, r * .34, r * .52, r * .2, 0, 0, Math.PI);
  ctx.strokeStyle = INK; ctx.lineWidth = r * .09; ctx.lineCap = 'round'; ctx.stroke();
  if (bolt) poly(ctx, [[r * .12, -r * .1], [-r * .22, r * .42], [r * .02, r * .42], [-r * .12, r * .78], [r * .3, r * .2], [r * .06, r * .2]], '#ffe45e');
}
function dog(ctx, fur, r, extra) {
  // Pointy ears, round head, pale muzzle — Shiba silhouette.
  poly(ctx, [[-r * .72, -r * .28], [-r * .78, -r * .92], [-r * .22, -r * .62]], fur);
  poly(ctx, [[r * .72, -r * .28], [r * .78, -r * .92], [r * .22, -r * .62]], fur);
  ctx.strokeStyle = INK; ctx.lineWidth = r * .06; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.ellipse(0, r * .02, r * .74, r * .68, 0, 0, Math.PI * 2);
  ctx.fillStyle = fur; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, r * .34, r * .42, r * .3, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#fff7ea'; ctx.fill();
  circle(ctx, -r * .3, -r * .12, r * .09, INK);
  circle(ctx, r * .3, -r * .12, r * .09, INK);
  ctx.beginPath(); ctx.ellipse(0, r * .22, r * .13, r * .09, 0, 0, Math.PI * 2);
  ctx.fillStyle = INK; ctx.fill();
  if (extra === 'hat') { // WIF pink beanie
    ctx.beginPath(); ctx.arc(0, -r * .3, r * .62, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = '#ff5fa2'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = r * .06; ctx.stroke();
    ctx.fillStyle = '#ff8fbf'; ctx.fillRect(-r * .66, -r * .42, r * 1.32, r * .18);
  }
  if (extra === 'burst') { // BONK impact star
    ctx.save(); ctx.translate(r * .62, -r * .62); ctx.rotate(.4);
    poly(ctx, [[0, -r * .34], [r * .1, -r * .1], [r * .34, -r * .12], [r * .14, r * .04], [r * .22, r * .3], [0, r * .14], [-r * .22, r * .3], [-r * .14, r * .04], [-r * .34, -r * .12], [-r * .1, -r * .1]], '#e2482e');
    ctx.restore();
  }
}
function cat(ctx, fur, r, shades) {
  ctx.strokeStyle = INK; ctx.lineWidth = r * .06; ctx.lineJoin = 'round';
  poly(ctx, [[-r * .66, -r * .3], [-r * .72, -r * .88], [-r * .18, -r * .58]], fur); ctx.stroke();
  poly(ctx, [[r * .66, -r * .3], [r * .72, -r * .88], [r * .18, -r * .58]], fur); ctx.stroke();
  poly(ctx, [[-r * .58, -r * .42], [-r * .62, -r * .72], [-r * .34, -r * .52]], '#ffb3c8');
  poly(ctx, [[r * .58, -r * .42], [r * .62, -r * .72], [r * .34, -r * .52]], '#ffb3c8');
  ctx.beginPath(); ctx.ellipse(0, r * .05, r * .72, r * .64, 0, 0, Math.PI * 2);
  ctx.fillStyle = fur; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = r * .06; ctx.stroke();
  if (shades) {
    ctx.fillStyle = INK;
    ctx.beginPath(); ctx.roundRect(-r * .58, -r * .28, r * .5, r * .3, r * .1); ctx.fill();
    ctx.beginPath(); ctx.roundRect(r * .08, -r * .28, r * .5, r * .3, r * .1); ctx.fill();
    ctx.fillRect(-r * .1, -r * .2, r * .2, r * .07);
  } else {
    circle(ctx, -r * .28, -r * .08, r * .1, INK);
    circle(ctx, r * .28, -r * .08, r * .1, INK);
    ctx.beginPath(); ctx.ellipse(0, r * .3, r * .3, r * .2, 0, 0, Math.PI);
    ctx.strokeStyle = INK; ctx.lineWidth = r * .08; ctx.lineCap = 'round'; ctx.stroke();
  }
  poly(ctx, [[-r * .09, r * .14], [r * .09, r * .14], [0, r * .26]], '#ff8fab');
}

const GLYPHS = {
  btc: (ctx, c, r) => letter(ctx, '₿', c, r * 1.12, -.24), // tilted ₿, brand orange disc
  letter: (ctx, c, r, label) => letter(ctx, label, c, r),
  diamond: (ctx, c, r) => { // ETH two-tier octahedron
    poly(ctx, [[0, -r * .85], [r * .52, -r * .05], [0, r * .28], [-r * .52, -r * .05]], c);
    poly(ctx, [[0, -r * .85], [r * .52, -r * .05], [0, r * .28]], 'rgba(23,49,59,.28)');
    poly(ctx, [[-r * .52, r * .16], [0, r * .48], [r * .52, r * .16], [0, r * .88]], c);
    poly(ctx, [[0, r * .48], [r * .52, r * .16], [0, r * .88]], 'rgba(23,49,59,.28)');
  },
  solbars: (ctx, c, r) => { // three slanted bars, green→purple gradient
    const g = ctx.createLinearGradient(0, -r, 0, r);
    g.addColorStop(0, '#14f195'); g.addColorStop(.55, '#00c2ff'); g.addColorStop(1, '#9945ff');
    ctx.fillStyle = g;
    [-.52, 0, .52].forEach((dy, i) => {
      const s = i === 1 ? -1 : 1; // middle bar slants the other way
      poly(ctx, [[-r * .62 + s * r * .18, r * dy - r * .17], [r * .62 + s * r * .18, r * dy - r * .17],
                 [r * .62 - s * r * .18, r * dy + r * .17], [-r * .62 - s * r * .18, r * dy + r * .17]], g);
    });
  },
  peak: (ctx, c, r) => poly(ctx, [[0, -r * .8], [r * .78, r * .68], [r * .3, r * .68], [0, r * .05], [-r * .3, r * .68], [-r * .78, r * .68]], c),
  hexring: (ctx, c, r) => {
    ctx.strokeStyle = c; ctx.lineWidth = r * .24; ctx.lineJoin = 'round';
    ctx.beginPath();
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 - Math.PI / 2; i ? ctx.lineTo(Math.cos(a) * r * .66, Math.sin(a) * r * .66) : ctx.moveTo(Math.cos(a) * r * .66, Math.sin(a) * r * .66); }
    ctx.closePath(); ctx.stroke();
    circle(ctx, 0, 0, r * .2, c);
  },
  atom: (ctx, c, r) => {
    ctx.strokeStyle = c; ctx.lineWidth = r * .11;
    [0, Math.PI / 3, -Math.PI / 3].forEach(a => {
      ctx.save(); ctx.rotate(a);
      ctx.beginPath(); ctx.ellipse(0, 0, r * .82, r * .34, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    });
    circle(ctx, 0, 0, r * .18, c);
  },
  dotring: (ctx, c, r) => {
    circle(ctx, 0, 0, r * .3, c);
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; circle(ctx, Math.cos(a) * r * .68, Math.sin(a) * r * .68, r * .13, c); }
  },
  dotcluster: (ctx, c, r) => { // Cardano dot circle
    circle(ctx, 0, 0, r * .2, c);
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; circle(ctx, Math.cos(a) * r * .48, Math.sin(a) * r * .48, r * .14, c); }
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + .26; circle(ctx, Math.cos(a) * r * .8, Math.sin(a) * r * .8, r * .08, c); }
  },
  drop: (ctx, c, r) => {
    ctx.beginPath();
    ctx.moveTo(0, -r * .85);
    ctx.bezierCurveTo(r * .55, -r * .1, r * .62, r * .25, r * .62, r * .42);
    ctx.arc(0, r * .42, r * .62, 0, Math.PI, false);
    ctx.bezierCurveTo(-r * .62, r * .25, -r * .55, -r * .1, 0, -r * .85);
    ctx.fillStyle = c; ctx.fill();
  },
  aptA: (ctx, c, r) => {
    poly(ctx, [[0, -r * .82], [r * .74, r * .72], [r * .3, r * .72], [0, -r * .05], [-r * .3, r * .72], [-r * .74, r * .72]], c);
    ctx.fillStyle = '#0f2b2e'; ctx.fillRect(-r * .34, r * .3, r * .68, r * .16);
  },
  swirl: (ctx, c, r) => {
    ctx.strokeStyle = c; ctx.lineWidth = r * .22; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, 0, r * .6, .4, Math.PI * 1.55); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, r * .28, Math.PI + .4, Math.PI * 2.55); ctx.stroke();
  },
  starburst: (ctx, c, r) => {
    ctx.strokeStyle = c; ctx.lineWidth = r * .16; ctx.lineCap = 'round';
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4;
      ctx.beginPath(); ctx.moveTo(Math.cos(a) * r * .3, Math.sin(a) * r * .3);
      ctx.lineTo(Math.cos(a) * r * .8, Math.sin(a) * r * .8); ctx.stroke();
    }
    circle(ctx, 0, 0, r * .22, c);
  },
  crescent: (ctx, c, r) => {
    ctx.beginPath(); ctx.arc(0, 0, r * .72, Math.PI * .35, Math.PI * 1.65);
    ctx.arc(r * .34, 0, r * .56, Math.PI * 1.55, Math.PI * .45, true);
    ctx.closePath(); ctx.fillStyle = c; ctx.fill();
    poly(ctx, [[r * .52, -r * .52], [r * .6, -r * .3], [r * .82, -r * .3], [r * .65, -r * .16], [r * .7, r * .06], [r * .52, -r * .08], [r * .34, r * .06], [r * .39, -r * .16], [r * .22, -r * .3], [r * .44, -r * .3]], '#ffd166');
  },
  waveS: (ctx, c, r) => {
    ctx.strokeStyle = c; ctx.lineWidth = r * .3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(r * .5, -r * .55);
    ctx.bezierCurveTo(-r * .7, -r * .85, -r * .55, r * .05, 0, r * .05);
    ctx.bezierCurveTo(r * .55, r * .05, r * .7, r * .85, -r * .5, r * .55); ctx.stroke();
  },
  algoA: (ctx, c, r) => {
    poly(ctx, [[-r * .7, r * .75], [r * .25, -r * .82], [r * .72, r * .75], [r * .34, r * .75], [r * .08, -r * .18], [-r * .28, r * .75]], c);
    poly(ctx, [[r * .52, -r * .82], [r * .86, -r * .82], [r * .52, -r * .3]], c);
  },
  frog: (ctx, c, r) => frog(ctx, c, r, false),
  frogbot: (ctx, c, r) => frog(ctx, '#7ac74f', r, true),
  dog: (ctx, c, r) => dog(ctx, c, r),
  dogburst: (ctx, c, r) => dog(ctx, '#e8862e', r, 'burst'),
  doghat: (ctx, c, r) => dog(ctx, '#e8c39e', r, 'hat'),
  viking: (ctx, c, r) => {
    dog(ctx, '#d9a05b', r);
    ctx.beginPath(); ctx.arc(0, -r * .34, r * .58, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = '#b8c4cc'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = r * .06; ctx.stroke();
    ctx.strokeStyle = '#fff3e0'; ctx.lineWidth = r * .17; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-r * .55, -r * .45); ctx.quadraticCurveTo(-r * .95, -r * .55, -r * .92, -r * .95); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(r * .55, -r * .45); ctx.quadraticCurveTo(r * .95, -r * .55, r * .92, -r * .95); ctx.stroke();
  },
  cat: (ctx, c, r) => cat(ctx, '#ffffff', r, false),
  catshades: (ctx, c, r) => cat(ctx, '#ffffff', r, true),
  book: (ctx, c, r) => {
    ctx.fillStyle = c; ctx.strokeStyle = INK; ctx.lineWidth = r * .07; ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(0, -r * .55); ctx.quadraticCurveTo(-r * .4, -r * .8, -r * .72, -r * .62);
    ctx.lineTo(-r * .72, r * .62); ctx.quadraticCurveTo(-r * .4, r * .42, 0, r * .66);
    ctx.quadraticCurveTo(r * .4, r * .42, r * .72, r * .62);
    ctx.lineTo(r * .72, -r * .62); ctx.quadraticCurveTo(r * .4, -r * .8, 0, -r * .55);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = INK; ctx.lineWidth = r * .06;
    ctx.beginPath(); ctx.moveTo(0, -r * .55); ctx.lineTo(0, r * .66); ctx.stroke();
  },
  unicorn: (ctx, c, r) => {
    poly(ctx, [[r * .08, -r * .95], [r * .34, -r * .3], [-r * .12, -r * .34]], '#ffd166'); // horn
    ctx.beginPath(); ctx.ellipse(-r * .05, r * .12, r * .52, r * .66, -.25, 0, Math.PI * 2);
    ctx.fillStyle = c; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = r * .06; ctx.stroke();
    poly(ctx, [[-r * .5, -r * .4], [-r * .78, -r * .78], [-r * .18, -r * .58]], c); // ear
    circle(ctx, -r * .18, -r * .02, r * .09, INK);
    ctx.beginPath(); ctx.ellipse(r * .12, r * .52, r * .3, r * .22, -.2, 0, Math.PI * 2);
    ctx.fillStyle = '#ffd9ec'; ctx.fill();
    circle(ctx, r * .04, r * .5, r * .05, INK); circle(ctx, r * .24, r * .56, r * .05, INK);
  },
  ghost: (ctx, c, r) => { // Aave ghost
    ctx.beginPath();
    ctx.arc(0, -r * .18, r * .58, Math.PI, 0);
    ctx.lineTo(r * .58, r * .72); ctx.lineTo(r * .3, r * .48); ctx.lineTo(0, r * .72);
    ctx.lineTo(-r * .3, r * .48); ctx.lineTo(-r * .58, r * .72); ctx.closePath();
    ctx.fillStyle = c; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = r * .06; ctx.lineJoin = 'round'; ctx.stroke();
    circle(ctx, -r * .22, -r * .2, r * .1, INK);
    circle(ctx, r * .22, -r * .2, r * .1, INK);
    ctx.beginPath(); ctx.arc(0, r * .08, r * .16, .15, Math.PI - .15);
    ctx.strokeStyle = INK; ctx.lineWidth = r * .08; ctx.lineCap = 'round'; ctx.stroke();
  },
  wave: (ctx, c, r) => {
    ctx.strokeStyle = c; ctx.lineWidth = r * .24; ctx.lineCap = 'round';
    [-.42, .05, .52].forEach(dy => {
      ctx.beginPath(); ctx.moveTo(-r * .72, r * dy);
      ctx.quadraticCurveTo(-r * .36, r * dy - r * .34, 0, r * dy);
      ctx.quadraticCurveTo(r * .36, r * dy + r * .34, r * .72, r * dy); ctx.stroke();
    });
  },
  rainbow: (ctx, c, r) => { // Curve rainbow arc
    ['#e2482e', '#f7931a', '#ffd166', '#2fbf71', '#4da2ff'].forEach((col, i) => {
      ctx.strokeStyle = col; ctx.lineWidth = r * .17; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(0, r * .42, r * (.78 - i * .18), Math.PI, 0); ctx.stroke();
    });
  },
  sushi: (ctx, c, r) => {
    circle(ctx, 0, 0, r * .74, '#22303a', INK, r * .06);
    circle(ctx, 0, 0, r * .56, '#fff');
    circle(ctx, 0, 0, r * .3, '#ff8c66');
    circle(ctx, -r * .1, -r * .08, r * .09, '#ffd9c9');
  },
  planet: (ctx, c, r) => { // Jupiter with ring
    circle(ctx, 0, 0, r * .52, c, INK, r * .06);
    ctx.strokeStyle = 'rgba(23,49,59,.45)'; ctx.lineWidth = r * .12;
    ctx.beginPath(); ctx.arc(0, -r * .05, r * .4, .3, Math.PI - .3); ctx.stroke();
    ctx.save(); ctx.rotate(-.32);
    ctx.strokeStyle = '#ffd166'; ctx.lineWidth = r * .15;
    ctx.beginPath(); ctx.ellipse(0, 0, r * .88, r * .3, 0, .15, Math.PI - .15); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 0, r * .88, r * .3, 0, Math.PI + .15, -0.15); ctx.stroke();
    ctx.restore();
  },
  rays: (ctx, c, r) => { // Raydium sun rays
    ctx.strokeStyle = c; ctx.lineWidth = r * .17; ctx.lineCap = 'round';
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4 + .2;
      ctx.beginPath(); ctx.moveTo(Math.cos(a) * r * .44, Math.sin(a) * r * .44);
      ctx.lineTo(Math.cos(a) * r * .84, Math.sin(a) * r * .84); ctx.stroke();
    }
    circle(ctx, 0, 0, r * .34, c, INK, r * .05);
  },
  pancake: (ctx, c, r) => { // PancakeSwap stack + bunny ears
    ctx.strokeStyle = c; ctx.lineWidth = r * .2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-r * .34, -r * .4); ctx.quadraticCurveTo(-r * .5, -r * .95, -r * .26, -r * .92); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(r * .34, -r * .4); ctx.quadraticCurveTo(r * .5, -r * .95, r * .26, -r * .92); ctx.stroke();
    [[.42, '#e8a85c'], [.1, '#f2bc7a'], [-.22, '#f7cd92']].forEach(([dy, col]) => {
      ctx.beginPath(); ctx.ellipse(0, r * dy, r * .72, r * .3, 0, 0, Math.PI * 2);
      ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = r * .055; ctx.stroke();
    });
    ctx.fillStyle = '#fff3b0'; ctx.fillRect(-r * .18, -r * .52, r * .36, r * .22);
    ctx.strokeStyle = INK; ctx.lineWidth = r * .05; ctx.strokeRect(-r * .18, -r * .52, r * .36, r * .22);
  },
  ringO: (ctx, c, r) => {
    ctx.strokeStyle = c; ctx.lineWidth = r * .3;
    ctx.beginPath(); ctx.arc(0, 0, r * .58, 0, Math.PI * 2); ctx.stroke();
    circle(ctx, r * .58, -r * .58, r * .16, '#ffd166');
  },
  nodes: (ctx, c, r) => { // Fetch network triangle
    const pts = [[0, -r * .68], [r * .64, r * .5], [-r * .64, r * .5]];
    ctx.strokeStyle = c; ctx.lineWidth = r * .13;
    ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.stroke();
    pts.forEach(([x, y]) => circle(ctx, x, y, r * .2, c, INK, r * .04));
    circle(ctx, 0, r * .1, r * .15, '#ffd166');
  },
  graph: (ctx, c, r) => {
    ctx.strokeStyle = c; ctx.lineWidth = r * .14; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-r * .68, r * .55); ctx.lineTo(-r * .25, -r * .05);
    ctx.lineTo(r * .12, r * .28); ctx.lineTo(r * .62, -r * .6); ctx.stroke();
    [[-.68, .55], [-.25, -.05], [.12, .28], [.62, -.6]].forEach(([x, y]) => circle(ctx, r * x, r * y, r * .16, c, INK, r * .04));
  },
  flameA: (ctx, c, r) => {
    ctx.beginPath();
    ctx.moveTo(0, -r * .88);
    ctx.bezierCurveTo(r * .5, -r * .3, r * .72, r * .05, r * .72, r * .34);
    ctx.arc(0, r * .34, r * .72, 0, Math.PI, false);
    ctx.bezierCurveTo(-r * .72, r * .05, -r * .42, -r * .35, 0, -r * .88);
    ctx.fillStyle = c; ctx.fill();
    poly(ctx, [[0, -r * .05], [r * .3, r * .62], [r * .08, r * .62], [0, r * .32], [-r * .08, r * .62], [-r * .3, r * .62]], '#e63e2e');
  },
  globe: (ctx, c, r) => { // Worldcoin rings
    ctx.strokeStyle = c; ctx.lineWidth = r * .11;
    ctx.beginPath(); ctx.arc(0, 0, r * .74, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 0, r * .36, r * .74, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 0, r * .74, r * .36, 0, 0, Math.PI * 2); ctx.stroke();
  },
  eye: (ctx, c, r) => { // Arkham eye
    ctx.beginPath();
    ctx.moveTo(-r * .82, 0); ctx.quadraticCurveTo(0, -r * .72, r * .82, 0);
    ctx.quadraticCurveTo(0, r * .72, -r * .82, 0); ctx.closePath();
    ctx.fillStyle = c; ctx.fill();
    circle(ctx, 0, 0, r * .3, '#111111');
    circle(ctx, r * .1, -r * .1, r * .09, '#fff');
  },
  cube: (ctx, c, r) => {
    poly(ctx, [[0, -r * .78], [r * .68, -r * .38], [0, 0], [-r * .68, -r * .38]], c);
    poly(ctx, [[-r * .68, -r * .38], [0, 0], [0, r * .78], [-r * .68, r * .38]], 'rgba(11,43,51,.55)');
    poly(ctx, [[r * .68, -r * .38], [0, 0], [0, r * .78], [r * .68, r * .38]], 'rgba(255,255,255,.45)');
  },
  cubeE: (ctx, c, r) => { GLYPHS.cube(ctx, '#a78bfa', r); letter(ctx, 'E', c, r * .72); },
  bolt: (ctx, c, r) => poly(ctx, [[r * .22, -r * .88], [-r * .48, r * .18], [-r * .02, r * .18], [-r * .24, r * .88], [r * .52, -r * .22], [r * .04, -r * .22]], c),
  slashR: (ctx, c, r) => { letter(ctx, 'R', c, r); ctx.strokeStyle = '#ffd166'; ctx.lineWidth = r * .14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-r * .7, r * .62); ctx.lineTo(r * .7, -r * .62); ctx.stroke(); },
  pixels: (ctx, c, r) => {
    const s = r * .42;
    [[-1, -1, 1], [0, -1, .55], [1, -1, .3], [-1, 0, .55], [0, 0, 1], [1, 0, .55], [-1, 1, .3], [0, 1, .55], [1, 1, 1]]
      .forEach(([x, y, a]) => { ctx.globalAlpha = a; ctx.fillStyle = c; ctx.fillRect(x * s - s * .42, y * s - s * .42, s * .84, s * .84); });
    ctx.globalAlpha = 1;
  },
  triad: (ctx, c, r) => {
    poly(ctx, [[0, -r * .8], [r * .72, r * .6], [-r * .72, r * .6]], 'none');
    ctx.strokeStyle = c; ctx.lineWidth = r * .2; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(0, -r * .8); ctx.lineTo(r * .72, r * .6); ctx.lineTo(-r * .72, r * .6); ctx.closePath(); ctx.stroke();
    circle(ctx, 0, r * .12, r * .2, c);
  },
  axie: (ctx, c, r) => { // Axie blob face
    ctx.beginPath(); ctx.ellipse(0, r * .08, r * .72, r * .62, 0, 0, Math.PI * 2);
    ctx.fillStyle = c; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = r * .06; ctx.stroke();
    poly(ctx, [[0, -r * .95], [r * .2, -r * .45], [-r * .2, -r * .45]], '#ffd166'); // horn
    circle(ctx, -r * .28, -r * .05, r * .16, '#fff'); circle(ctx, r * .28, -r * .05, r * .16, '#fff');
    circle(ctx, -r * .28, -r * .03, r * .08, INK); circle(ctx, r * .28, -r * .03, r * .08, INK);
    ctx.beginPath(); ctx.arc(0, r * .22, r * .24, .2, Math.PI - .2);
    ctx.strokeStyle = INK; ctx.lineWidth = r * .08; ctx.lineCap = 'round'; ctx.stroke();
  },
  wand: (ctx, c, r) => {
    ctx.strokeStyle = '#fff'; ctx.lineWidth = r * .16; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-r * .55, r * .7); ctx.lineTo(r * .28, -r * .18); ctx.stroke();
    ctx.save(); ctx.translate(r * .42, -r * .42);
    poly(ctx, [[0, -r * .42], [r * .12, -r * .12], [r * .42, -r * .1], [r * .18, r * .08], [r * .26, r * .4], [0, r * .2], [-r * .26, r * .4], [-r * .18, r * .08], [-r * .42, -r * .1], [-r * .12, -r * .12]], c);
    ctx.restore();
  },
  shieldY: (ctx, c, r) => {
    ctx.beginPath();
    ctx.moveTo(0, -r * .8); ctx.lineTo(r * .64, -r * .58); ctx.lineTo(r * .64, r * .1);
    ctx.quadraticCurveTo(r * .64, r * .62, 0, r * .86);
    ctx.quadraticCurveTo(-r * .64, r * .62, -r * .64, r * .1);
    ctx.lineTo(-r * .64, -r * .58); ctx.closePath();
    ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fill();
    ctx.strokeStyle = c; ctx.lineWidth = r * .1; ctx.stroke();
    letter(ctx, 'Y', c, r * .85);
  },
};

// Draw one coin's brand logo centred at (cx, cy) with disc radius r.
export function drawCoinLogo(ctx, ticker, cx, cy, r) {
  const [disc, glyph, colour, label] = LOGOS[ticker] || ['#5f7f9e', 'letter', '#fff', (ticker || '?').slice(0, 2)];
  ctx.save();
  ctx.translate(cx, cy);
  // Soft drop shadow so the disc lifts off the art window.
  circle(ctx, 0, r * .07, r, 'rgba(23,49,59,.28)');
  circle(ctx, 0, 0, r, disc, INK, Math.max(2, r * .07));
  // Top gloss, kept clear of the glyph centre.
  ctx.save();
  ctx.beginPath(); ctx.arc(0, 0, r * .94, 0, Math.PI * 2); ctx.clip();
  ctx.globalAlpha = .2; ctx.fillStyle = '#fff';
  ctx.beginPath(); ctx.ellipse(-r * .34, -r * .58, r * .62, r * .3, -.5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.beginPath(); ctx.arc(0, 0, r * .96, 0, Math.PI * 2); ctx.clip();
  (GLYPHS[glyph] || GLYPHS.letter)(ctx, colour, r * .82, label);
  ctx.restore();
  ctx.restore();
}

// Pump or Perish game logo: gold coin, dark outline, rocket + star sparkle.
// Same mark on every card's corner chip, sized to read at chip scale.
export function drawGameLogo(ctx, cx, cy, r) {
  ctx.save();
  ctx.translate(cx, cy);
  const gold = ctx.createRadialGradient(-r * .35, -r * .4, r * .1, 0, 0, r);
  gold.addColorStop(0, '#fff0b3'); gold.addColorStop(.55, '#ffd94d'); gold.addColorStop(1, '#e8a81c');
  circle(ctx, 0, 0, r, gold, INK, Math.max(1.6, r * .13));
  ctx.save(); ctx.rotate(.5); // rocket leaning into the pump
  // Flame
  poly(ctx, [[-r * .2, r * .48], [0, r * .86], [r * .2, r * .48]], '#e2482e');
  // Fins
  poly(ctx, [[-r * .24, r * .12], [-r * .58, r * .58], [-r * .16, r * .52]], '#c93b36');
  poly(ctx, [[r * .24, r * .12], [r * .58, r * .58], [r * .16, r * .52]], '#c93b36');
  // Body
  ctx.beginPath();
  ctx.moveTo(0, -r * .78);
  ctx.quadraticCurveTo(r * .34, -r * .34, r * .3, r * .28);
  ctx.lineTo(r * .3, r * .52); ctx.lineTo(-r * .3, r * .52); ctx.lineTo(-r * .3, r * .28);
  ctx.quadraticCurveTo(-r * .34, -r * .34, 0, -r * .78);
  ctx.closePath();
  ctx.fillStyle = '#fffdf2'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = Math.max(1.2, r * .1); ctx.lineJoin = 'round'; ctx.stroke();
  circle(ctx, 0, -r * .12, r * .17, '#1d9e63', INK, Math.max(1, r * .07)); // window
  ctx.restore();
  // Star sparkle, top-left of the coin.
  ctx.save(); ctx.translate(-r * .58, -r * .56);
  poly(ctx, [[0, -r * .3], [r * .08, -r * .08], [r * .3, 0], [r * .08, r * .08], [0, r * .3], [-r * .08, r * .08], [-r * .3, 0], [-r * .08, -r * .08]], '#fff');
  ctx.restore();
  ctx.restore();
}
