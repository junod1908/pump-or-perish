// Original parody mascots (v6, rules-safe). Every character here was invented
// for Pump or Perish: generic archetypes (bull, dog, frog, ghost, robot...)
// drawn in our own sticker style. No official coin logo, symbol glyph, or
// brand mark is reproduced — a coin reads from its big ticker pill, its frame
// colour, and its mascot archetype, never from a copied logo.
export const INK = '#17313b';

// ticker -> [archetype, body, accent, accessory]
const CAST = {
  BTC: ['bull', '#f59e0b', '#fff3d6', 'rocket'], ETH: ['wizard', '#8b7cf6', '#e6e0ff', 'gem'],
  SOL: ['surfer', '#2dd4bf', '#ccfbf1', 'wave'], AVAX: ['fox', '#ef4444', '#ffe4e6', 'scarf'],
  POL: ['owl', '#a855f7', '#f3e8ff', 'glasses'], ATOM: ['astronaut', '#38bdf8', '#e0f2fe', 'star'],
  DOT: ['ladybug', '#ec4899', '#fce7f3', 'spots'], NEAR: ['cat', '#334155', '#e2e8f0', 'moon'],
  ADA: ['turtle', '#2563eb', '#dbeafe', 'shell'], SUI: ['penguin', '#0ea5e9', '#e0f2fe', 'drop'],
  APT: ['robot', '#64748b', '#e2e8f0', 'antenna'], INJ: ['ninja', '#1d4ed8', '#bfdbfe', 'band'],
  ARB: ['knight', '#3b82f6', '#dbeafe', 'shield'], OP: ['hero', '#f43f5e', '#ffe4e6', 'cape'],
  STRK: ['dragon', '#fb7185', '#ffe4e6', 'horns'], TIA: ['ghost', '#c084fc', '#f3e8ff', 'bow'],
  SEI: ['crab', '#f97316', '#ffedd5', 'claws'], ALGO: ['penguin', '#111827', '#f9fafb', 'scarf'],
  DOGE: ['dog', '#d9a441', '#fef3c7', 'cap'], PEPE: ['frog', '#4ade80', '#dcfce7', 'crown'],
  SHIB: ['dog', '#ea580c', '#ffedd5', 'scarf'], BONK: ['dog', '#facc15', '#fef9c3', 'bat'],
  FLOKI: ['dog', '#b45309', '#fef3c7', 'helmet'], WIF: ['dog', '#f9a8d4', '#fdf2f8', 'beanie'],
  POPCAT: ['cat', '#fda4af', '#fff1f2', 'pop'], BRETT: ['frog', '#60a5fa', '#dbeafe', 'cap'],
  MOG: ['cat', '#f8fafc', '#e2e8f0', 'shades'], TURBO: ['frog', '#22c55e', '#dcfce7', 'bolt'],
  BOME: ['frog', '#84cc16', '#ecfccb', 'book'], NEIRO: ['dog', '#fde68a', '#fffbeb', 'bow'],
  UNI: ['unicorn', '#f9a8d4', '#fdf2f8', 'star'], AAVE: ['ghost', '#5eead4', '#ccfbf1', 'bow'],
  LDO: ['penguin', '#f59e0b', '#fef3c7', 'drop'], MKR: ['owl', '#10b981', '#d1fae5', 'glasses'],
  CRV: ['snail', '#f472b6', '#fce7f3', 'star'], SUSHI: ['chef', '#fb923c', '#ffedd5', 'hat'],
  JUP: ['astronaut', '#34d399', '#d1fae5', 'planet'], RAY: ['surfer', '#fbbf24', '#fef3c7', 'wave'],
  CAKE: ['bunny', '#fda4af', '#fff1f2', 'cake'], ONDO: ['whale', '#0ea5e9', '#e0f2fe', 'spout'],
  FET: ['robot', '#a78bfa', '#ede9fe', 'antenna'], RENDER: ['robot', '#f87171', '#fee2e2', 'camera'],
  TAO: ['owl', '#1f2937', '#e5e7eb', 'moon'], GRT: ['robot', '#818cf8', '#e0e7ff', 'glasses'],
  AKT: ['astronaut', '#f97316', '#ffedd5', 'star'], WLD: ['astronaut', '#e5e7eb', '#f9fafb', 'globe'],
  OCEAN: ['whale', '#2563eb', '#dbeafe', 'wave'], ARKM: ['owl', '#7c3aed', '#ede9fe', 'eye'],
  IMX: ['knight', '#94a3b8', '#f1f5f9', 'shield'], GALA: ['hero', '#eab308', '#fef9c3', 'cape'],
  BEAM: ['hero', '#06b6d4', '#cffafe', 'bolt'], RON: ['ninja', '#0ea5e9', '#e0f2fe', 'band'],
  ENJ: ['dragon', '#6366f1', '#e0e7ff', 'gem'], PIXEL: ['cat', '#facc15', '#fef9c3', 'pixel'],
  ILV: ['dragon', '#14b8a6', '#ccfbf1', 'horns'], AXS: ['axolotl', '#f9a8d4', '#fdf2f8', 'gills'],
  MAGIC: ['wizard', '#ec4899', '#fce7f3', 'star'], YGG: ['knight', '#22c55e', '#dcfce7', 'shield'],
  SUPER: ['hero', '#8b5cf6', '#ede9fe', 'cape'], WILD: ['fox', '#f97316', '#ffedd5', 'leaf'],
};


// Original fictional parody cast: every added ticker has its own generic archetype,
// palette and accessory, with no official mark or logo.
const FICTIONAL_CAST = {
  MNGZ:['mongoose','#f59e0b','#fff3d6','rocket'],RUGR:['raccoon','#64748b','#e2e8f0','mask'],PMPK:['pumpkin','#f97316','#ffedd5','leaf'],HYRN:['heron','#38bdf8','#e0f2fe','wave'],BGBR:['bear','#a16207','#fef3c7','cap'],CNDR:['cobra','#14b8a6','#ccfbf1','star'],FOMR:['ferret','#a78bfa','#ede9fe','bolt'],YLYK:['yak','#92400e','#fef3c7','horns'],SLTH:['sloth','#84cc16','#ecfccb','book'],DNGO:['dingo','#fb7185','#ffe4e6','scarf'],CHML:['chameleon','#22c55e','#dcfce7','glasses'],WHNK:['whale','#0ea5e9','#e0f2fe','spout'],
  BLPN:['bison','#8b5cf6','#ede9fe','shield'],WCKW:['wizard','#6366f1','#e0e7ff','gem'],DIPD:['duck','#facc15','#fef9c3','drop'],GRNB:['goblin','#22c55e','#dcfce7','bolt'],EXEL:['eel','#14b8a6','#ccfbf1','wave'],GAMG:['gecko','#84cc16','#ecfccb','star'],ALPA:['alpaca','#f5d0fe','#fdf4ff','scarf'],RVRN:['raven','#334155','#e2e8f0','moon'],METR:['meteor','#f43f5e','#ffe4e6','rocket'],PNPD:['panda','#111827','#f9fafb','cap'],STKS:['snake','#10b981','#d1fae5','crown'],VULT:['vulture','#78716c','#f5f5f4','glasses'],
  ORBT:['otter','#38bdf8','#e0f2fe','planet'],FLXF:['fox','#fb7185','#ffe4e6','bolt'],LIMT:['llama','#d6d3d1','#fafaf9','hat'],BRKR:['badger','#a3e635','#ecfccb','shield'],BTRP:['beetle','#ef4444','#fee2e2','spots'],MOOS:['moose','#92400e','#fef3c7','horns'],OPSM:['opossum','#94a3b8','#f1f5f9','glasses'],LYNX:['lynx','#f97316','#ffedd5','scarf'],FRKG:['flamingo','#fb7185','#fce7f3','bow'],ADRP:['ant','#ef4444','#fee2e2','rocket'],STOT:['stoat','#e2e8f0','#fff','shield'],BAKU:['baku','#8b5cf6','#ede9fe','horns'],
  RLYR:['rhino','#64748b','#e2e8f0','shield'],SHRW:['shrew','#78716c','#f5f5f4','cap'],LEMR:['lemur','#a78bfa','#ede9fe','glasses'],SPRD:['sparrow','#38bdf8','#e0f2fe','wave'],BLKF:['buffalo','#1f2937','#e5e7eb','horns'],IBEX:['ibex','#a16207','#fef3c7','horns'],SIGL:['salamander','#f97316','#ffedd5','star'],TRND:['tern','#0ea5e9','#e0f2fe','wave'],MRMT:['marmot','#b45309','#fef3c7','cap'],FLTC:['falcon','#475569','#e2e8f0','rocket'],RSRV:['reindeer','#92400e','#fef3c7','crown'],TIGR:['tiger','#f59e0b','#fff7ed','scarf'],
  CRGY:['corgi','#fbbf24','#fef3c7','cap'],VOLV:['viper','#16a34a','#dcfce7','bolt'],MARG:['magpie','#3b82f6','#dbeafe','gem'],COPR:['cougar','#b45309','#fef3c7','glasses'],SABL:['sable','#713f12','#fef3c7','scarf'],CNDL:['cat','#fbbf24','#fef3c7','candle'],BLCH:['binturong','#0f766e','#ccfbf1','crown'],TOKN:['toucan','#f97316','#ffedd5','bow'],PRCE:['pika','#facc15','#fef9c3','bolt'],SEAL:['seal','#38bdf8','#e0f2fe','drop'],PLOV:['plover','#ec4899','#fce7f3','star'],RBRN:['robin','#ef4444','#fee2e2','leaf']
};

// Original boss portraits, keyed by the portrait IDs in opponents.js.
const BOSS_CAST = {
  PAPER:['ghost','#b8c0c8','#f8fafc','bow'], BULL:['bull','#d97706','#fff3d6','scarf'],
  STAR:['owl','#8b5cf6','#ede9fe','star'], WHALE:['whale','#0ea5e9','#e0f2fe','spout'],
  VAULT:['robot','#64748b','#f1f5f9','shield'], GAVEL:['knight','#a16207','#fef3c7','glasses'],
  ETF:['dragon','#7c8fa2','#edf4fb','shield'], MAKER:['wizard','#b45309','#fef3c7','gem'],
  RAVEN:['fox','#334155','#e2e8f0','moon'], COBRA:['dog','#14b8a6','#ccfbf1','crown'],
  MOOSE:['bull','#92400e','#fef3c7','horns'], FOX:['fox','#fb7185','#ffe4e6','scarf'],
  QUOK:['bunny','#0f766e','#ccfbf1','crown'], CRSH:['meteor','#b91c1c','#fee2e2','bolt'],
  PEGG:['penguin','#d97706','#fef3c7','shield'], FRKL:['robot','#475569','#e2e8f0','gem'],
  ORCL:['owl','#7c3aed','#ede9fe','glasses'], LYNX:['cat','#ea580c','#ffedd5','scarf'],
  DROP:['frog','#0891b2','#cffafe','drop'], SHRT:['shrew','#be123c','#ffe4e6','cap'],
  NORI:['otter','#15803d','#dcfce7','wave'], TRSY:['turtle','#854d0e','#fef3c7','shield'],
  VOLA:['snake','#6d28d9','#ede9fe','star'], MOON:['axolotl','#0369a1','#e0f2fe','planet'],
};

function circ(ctx, x, y, r, fill, stroke = INK, lw = 0) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (lw) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
}
function ell(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fillStyle = fill; ctx.fill();
}
function poly(ctx, pts, fill, stroke = INK, lw = 0) {
  ctx.beginPath();
  pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
  if (lw) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.stroke(); }
}
function eyes(ctx, cx, cy, r, gap = .34, happy = false) {
  for (const s of [-1, 1]) {
    if (happy) {
      ctx.beginPath(); ctx.arc(cx + s * r * gap, cy, r * .13, Math.PI * 1.08, Math.PI * 1.92);
      ctx.strokeStyle = INK; ctx.lineWidth = r * .07; ctx.lineCap = 'round'; ctx.stroke();
    } else {
      circ(ctx, cx + s * r * gap, cy, r * .13, '#fff', INK, r * .045);
      circ(ctx, cx + s * r * gap, cy + r * .02, r * .065, INK);
      circ(ctx, cx + s * r * gap + r * .03, cy - r * .03, r * .025, '#fff');
    }
  }
}
function smile(ctx, cx, cy, r, open = false) {
  if (open) { ell(ctx, cx, cy, r * .2, r * .15, '#7c2d12'); ell(ctx, cx, cy + r * .06, r * .12, r * .07, '#fda4af'); return; }
  ctx.beginPath(); ctx.arc(cx, cy - r * .08, r * .24, Math.PI * .18, Math.PI * .82);
  ctx.strokeStyle = INK; ctx.lineWidth = r * .07; ctx.lineCap = 'round'; ctx.stroke();
}
function cheeks(ctx, cx, cy, r) {
  ctx.globalAlpha = .55;
  ell(ctx, cx - r * .58, cy, r * .16, r * .1, '#fb7185');
  ell(ctx, cx + r * .58, cy, r * .16, r * .1, '#fb7185');
  ctx.globalAlpha = 1;
}
function star(ctx, x, y, r, fill) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? r * .45 : r;
    pts.push([x + Math.cos(a) * rad, y + Math.sin(a) * rad]);
  }
  poly(ctx, pts, fill, INK, r * .12);
}

const DRAW = {
  bull(ctx, cx, cy, r, body, accent) {
    for (const s of [-1, 1]) { // horns
      ctx.beginPath(); ctx.arc(cx + s * r * .72, cy - r * .55, r * .3, Math.PI * (s < 0 ? .9 : 1.6), Math.PI * (s < 0 ? 1.9 : .1), s > 0);
      ctx.strokeStyle = '#fff7e0'; ctx.lineWidth = r * .17; ctx.lineCap = 'round'; ctx.stroke();
      ell(ctx, cx + s * r * .82, cy - r * .1, r * .2, r * .13, body, s * .5);
    }
    circ(ctx, cx, cy, r * .78, body, INK, r * .06);
    ell(ctx, cx, cy + r * .38, r * .46, r * .34, accent);
    circ(ctx, cx - r * .18, cy + r * .34, r * .07, INK); circ(ctx, cx + r * .18, cy + r * .34, r * .07, INK);
    ctx.beginPath(); ctx.arc(cx, cy + r * .42, r * .22, Math.PI * .15, Math.PI * .85);
    ctx.strokeStyle = INK; ctx.lineWidth = r * .06; ctx.stroke();
    circ(ctx, cx, cy - r * .62, r * .16, '#fbbf24', INK, r * .05); // nose ring tuft coin
    eyes(ctx, cx, cy - r * .18, r); cheeks(ctx, cx, cy + r * .12, r);
  },
  dog(ctx, cx, cy, r, body, accent) {
    for (const s of [-1, 1]) ell(ctx, cx + s * r * .68, cy - r * .25, r * .26, r * .48, body, s * .35); // floppy ears
    circ(ctx, cx, cy, r * .74, body, INK, r * .06);
    ell(ctx, cx, cy + r * .34, r * .42, r * .3, accent);
    ell(ctx, cx, cy + r * .16, r * .16, r * .11, INK);
    smile(ctx, cx, cy + r * .42, r, true);
    ell(ctx, cx + r * .3, cy - r * .42, r * .24, r * .18, accent, .4); // spot patch
    eyes(ctx, cx, cy - r * .2, r); cheeks(ctx, cx, cy + r * .1, r);
  },
  cat(ctx, cx, cy, r, body, accent) {
    for (const s of [-1, 1]) poly(ctx, [[cx + s * r * .62, cy - r * .42], [cx + s * r * .78, cy - r * .95], [cx + s * r * .2, cy - r * .68]], body, INK, r * .05);
    circ(ctx, cx, cy, r * .74, body, INK, r * .06);
    ell(ctx, cx, cy + r * .36, r * .4, r * .28, accent);
    poly(ctx, [[cx - r * .09, cy + r * .14], [cx + r * .09, cy + r * .14], [cx, cy + r * .26]], '#f472b6');
    smile(ctx, cx, cy + r * .4, r);
    ctx.strokeStyle = INK; ctx.lineWidth = r * .04; ctx.lineCap = 'round';
    for (const s of [-1, 1]) for (let i = 0; i < 2; i++) {
      ctx.beginPath(); ctx.moveTo(cx + s * r * .42, cy + r * (.18 + i * .14));
      ctx.lineTo(cx + s * r * .78, cy + r * (.1 + i * .18)); ctx.stroke();
    }
    eyes(ctx, cx, cy - r * .2, r); cheeks(ctx, cx, cy + r * .08, r);
  },
  frog(ctx, cx, cy, r, body, accent) {
    for (const s of [-1, 1]) { circ(ctx, cx + s * r * .42, cy - r * .62, r * .26, body, INK, r * .05); }
    ell(ctx, cx, cy + r * .08, r * .8, r * .66, body);
    ctx.beginPath(); ctx.ellipse(cx, cy + r * .08, r * .8, r * .66, 0, 0, Math.PI * 2);
    ctx.strokeStyle = INK; ctx.lineWidth = r * .06; ctx.stroke();
    ell(ctx, cx, cy + r * .42, r * .46, r * .3, accent);
    smile(ctx, cx, cy + r * .18, r * 1.25, true);
    eyes(ctx, cx, cy - r * .62, r, .42); cheeks(ctx, cx, cy + r * .12, r);
  },
  ghost(ctx, cx, cy, r, body, accent) {
    ctx.beginPath();
    ctx.arc(cx, cy - r * .1, r * .72, Math.PI, 0);
    ctx.lineTo(cx + r * .72, cy + r * .72);
    for (let i = 0; i < 4; i++) ctx.quadraticCurveTo(cx + r * (.54 - i * .36), cy + r * .48, cx + r * (.36 - i * .36), cy + r * .72);
    ctx.closePath(); ctx.fillStyle = body; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = r * .06; ctx.stroke();
    ell(ctx, cx - r * .78, cy + r * .15, r * .2, r * .13, body, -.6);
    ell(ctx, cx + r * .78, cy + r * .15, r * .2, r * .13, body, .6);
    eyes(ctx, cx, cy - r * .22, r, .3, true); smile(ctx, cx, cy + r * .14, r, true); cheeks(ctx, cx, cy + r * .05, r);
  },
  unicorn(ctx, cx, cy, r, body, accent) {
    poly(ctx, [[cx - r * .14, cy - r * .68], [cx + r * .14, cy - r * .68], [cx, cy - r * 1.25]], '#fbbf24', INK, r * .05);
    for (let i = 0; i < 4; i++) ell(ctx, cx - r * .68, cy - r * (.4 - i * .32), r * .24, r * .3, ['#f472b6', '#fbbf24', '#34d399', '#60a5fa'][i], .3);
    circ(ctx, cx, cy, r * .72, '#fff7fb', INK, r * .06);
    ell(ctx, cx, cy + r * .38, r * .42, r * .3, body);
    circ(ctx, cx - r * .16, cy + r * .34, r * .06, INK); circ(ctx, cx + r * .16, cy + r * .34, r * .06, INK);
    smile(ctx, cx, cy + r * .5, r);
    eyes(ctx, cx, cy - r * .2, r); cheeks(ctx, cx, cy + r * .1, r);
  },
  wizard(ctx, cx, cy, r, body, accent) {
    circ(ctx, cx, cy + r * .18, r * .66, '#ffe0bd', INK, r * .06);
    ell(ctx, cx, cy + r * .62, r * .44, r * .34, '#f8fafc'); // beard
    poly(ctx, [[cx - r * .85, cy - r * .32], [cx + r * .85, cy - r * .32], [cx + r * .18, cy - r * 1.3]], body, INK, r * .06);
    ell(ctx, cx, cy - r * .32, r * .88, r * .16, body);
    star(ctx, cx + r * .1, cy - r * .78, r * .2, '#fde047');
    eyes(ctx, cx, cy + r * .05, r); smile(ctx, cx, cy + r * .34, r); cheeks(ctx, cx, cy + r * .22, r);
  },
  robot(ctx, cx, cy, r, body, accent) {
    ctx.strokeStyle = INK; ctx.lineWidth = r * .07; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, cy - r * .72); ctx.lineTo(cx, cy - r * 1.02); ctx.stroke();
    circ(ctx, cx, cy - r * 1.08, r * .13, '#f43f5e', INK, r * .05);
    for (const s of [-1, 1]) circ(ctx, cx + s * r * .8, cy, r * .16, accent, INK, r * .05);
    ctx.beginPath(); ctx.roundRect(cx - r * .74, cy - r * .72, r * 1.48, r * 1.44, r * .3);
    ctx.fillStyle = body; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = r * .06; ctx.stroke();
    ctx.beginPath(); ctx.roundRect(cx - r * .56, cy - r * .42, r * 1.12, r * .62, r * .24);
    ctx.fillStyle = '#0f2a3a'; ctx.fill();
    circ(ctx, cx - r * .28, cy - r * .11, r * .11, '#5eead4'); circ(ctx, cx + r * .28, cy - r * .11, r * .11, '#5eead4');
    ctx.strokeStyle = '#5eead4'; ctx.lineWidth = r * .06;
    ctx.beginPath(); ctx.arc(cx, cy + r * .34, r * .24, Math.PI * .15, Math.PI * .85); ctx.stroke();
    circ(ctx, cx - r * .34, cy + r * .52, r * .08, '#f43f5e'); circ(ctx, cx, cy + r * .52, r * .08, '#fbbf24'); circ(ctx, cx + r * .34, cy + r * .52, r * .08, '#34d399');
  },
  owl(ctx, cx, cy, r, body, accent) {
    for (const s of [-1, 1]) poly(ctx, [[cx + s * r * .55, cy - r * .6], [cx + s * r * .72, cy - r * .98], [cx + s * r * .18, cy - r * .74]], body, INK, r * .05);
    ell(ctx, cx, cy, r * .74, r * .82, body);
    ctx.beginPath(); ctx.ellipse(cx, cy, r * .74, r * .82, 0, 0, Math.PI * 2);
    ctx.strokeStyle = INK; ctx.lineWidth = r * .06; ctx.stroke();
    ell(ctx, cx, cy + r * .42, r * .44, r * .38, accent);
    for (const s of [-1, 1]) { circ(ctx, cx + s * r * .32, cy - r * .28, r * .27, '#fff', INK, r * .05); circ(ctx, cx + s * r * .32, cy - r * .26, r * .11, INK); }
    poly(ctx, [[cx - r * .13, cy + r * .02], [cx + r * .13, cy + r * .02], [cx, cy + r * .2]], '#f59e0b', INK, r * .04);
    cheeks(ctx, cx, cy + r * .08, r);
  },
  fox(ctx, cx, cy, r, body, accent) {
    for (const s of [-1, 1]) {
      poly(ctx, [[cx + s * r * .58, cy - r * .45], [cx + s * r * .8, cy - r * 1.02], [cx + s * r * .14, cy - r * .7]], body, INK, r * .05);
      poly(ctx, [[cx + s * r * .56, cy - r * .58], [cx + s * r * .68, cy - r * .88], [cx + s * r * .3, cy - r * .66]], accent);
    }
    circ(ctx, cx, cy, r * .74, body, INK, r * .06);
    poly(ctx, [[cx - r * .62, cy + r * .18], [cx + r * .62, cy + r * .18], [cx, cy + r * .82]], '#fff7ed');
    ell(ctx, cx, cy + r * .3, r * .15, r * .1, INK);
    smile(ctx, cx, cy + r * .48, r);
    eyes(ctx, cx, cy - r * .22, r); cheeks(ctx, cx, cy + r * .1, r);
  },
  penguin(ctx, cx, cy, r, body, accent) {
    ell(ctx, cx, cy, r * .7, r * .84, body);
    ctx.beginPath(); ctx.ellipse(cx, cy, r * .7, r * .84, 0, 0, Math.PI * 2);
    ctx.strokeStyle = INK; ctx.lineWidth = r * .06; ctx.stroke();
    ell(ctx, cx, cy + r * .3, r * .46, r * .52, '#ffffff');
    for (const s of [-1, 1]) ell(ctx, cx + s * r * .72, cy + r * .18, r * .16, r * .4, body, s * .35);
    poly(ctx, [[cx - r * .15, cy - r * .05], [cx + r * .15, cy - r * .05], [cx, cy + r * .13]], '#f59e0b', INK, r * .04);
    eyes(ctx, cx, cy - r * .34, r); cheeks(ctx, cx, cy - r * .02, r);
  },
  turtle(ctx, cx, cy, r, body, accent) {
    circ(ctx, cx, cy + r * .12, r * .78, body, INK, r * .06); // shell
    circ(ctx, cx, cy + r * .12, r * .52, accent, INK, r * .04);
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 3;
      circ(ctx, cx + Math.cos(a) * r * .34, cy + r * .12 + Math.sin(a) * r * .34, r * .13, body);
    }
    circ(ctx, cx, cy - r * .72, r * .34, '#86efac', INK, r * .05); // head
    eyes(ctx, cx, cy - r * .78, r * .62, .34); smile(ctx, cx, cy - r * .56, r * .62);
  },
  whale(ctx, cx, cy, r, body, accent) {
    ell(ctx, cx - r * .05, cy + r * .1, r * .88, r * .62, body);
    poly(ctx, [[cx + r * .72, cy - r * .05], [cx + r * 1.05, cy - r * .5], [cx + r * 1.02, cy + r * .3]], body, INK, r * .05);
    ell(ctx, cx - r * .08, cy + r * .44, r * .62, r * .3, accent);
    ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = r * .08; ctx.lineCap = 'round';
    for (const dx of [-.28, 0, .28]) {
      ctx.beginPath(); ctx.moveTo(cx - r * .25, cy - r * .48);
      ctx.quadraticCurveTo(cx - r * .25 + dx * r, cy - r * .95, cx - r * .25 + dx * r * 1.7, cy - r * .78); ctx.stroke();
    }
    circ(ctx, cx - r * .48, cy - r * .02, r * .1, '#fff', INK, r * .04);
    circ(ctx, cx - r * .48, cy, r * .05, INK);
    ctx.beginPath(); ctx.arc(cx - r * .52, cy + r * .22, r * .26, Math.PI * .1, Math.PI * .7);
    ctx.strokeStyle = INK; ctx.lineWidth = r * .06; ctx.stroke();
    cheeks(ctx, cx - r * .15, cy + r * .18, r * .8);
  },
  dragon(ctx, cx, cy, r, body, accent) {
    for (const s of [-1, 1]) {
      poly(ctx, [[cx + s * r * .5, cy - r * .55], [cx + s * r * .78, cy - r * 1.0], [cx + s * r * .16, cy - r * .72]], '#fde68a', INK, r * .05);
      ell(ctx, cx + s * r * .8, cy - r * .05, r * .22, r * .36, accent, s * .5); // wing fins
    }
    circ(ctx, cx, cy, r * .74, body, INK, r * .06);
    ell(ctx, cx, cy + r * .4, r * .44, r * .3, accent);
    circ(ctx, cx - r * .17, cy + r * .32, r * .06, INK); circ(ctx, cx + r * .17, cy + r * .32, r * .06, INK);
    poly(ctx, [[cx - r * .2, cy + r * .52], [cx - r * .08, cy + r * .52], [cx - r * .14, cy + r * .68]], '#fff', INK, r * .03);
    poly(ctx, [[cx + r * .08, cy + r * .52], [cx + r * .2, cy + r * .52], [cx + r * .14, cy + r * .68]], '#fff', INK, r * .03);
    eyes(ctx, cx, cy - r * .22, r); cheeks(ctx, cx, cy + r * .1, r);
  },
  astronaut(ctx, cx, cy, r, body, accent) {
    circ(ctx, cx, cy, r * .82, '#f8fafc', INK, r * .07);
    ell(ctx, cx, cy - r * .02, r * .58, r * .5, '#164e63');
    circ(ctx, cx, cy + r * .06, r * .4, '#ffe0bd');
    eyes(ctx, cx, cy - r * .02, r * .8); smile(ctx, cx, cy + r * .22, r * .8); cheeks(ctx, cx, cy + r * .14, r * .8);
    ctx.beginPath(); ctx.arc(cx - r * .3, cy - r * .38, r * .34, Math.PI * .9, Math.PI * 1.45);
    ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = r * .09; ctx.lineCap = 'round'; ctx.stroke();
    circ(ctx, cx + r * .68, cy + r * .55, r * .17, body, INK, r * .05);
    star(ctx, cx + r * .68, cy + r * .55, r * .1, '#fff');
  },
  knight(ctx, cx, cy, r, body, accent) {
    poly(ctx, [[cx, cy - r * .78], [cx + r * .3, cy - r * 1.12], [cx + r * .55, cy - r * .72]], '#f43f5e', INK, r * .05); // plume
    ctx.beginPath(); ctx.roundRect(cx - r * .66, cy - r * .78, r * 1.32, r * 1.5, r * .42);
    ctx.fillStyle = body; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = r * .06; ctx.stroke();
    ctx.beginPath(); ctx.roundRect(cx - r * .5, cy - r * .3, r, r * .34, r * .16);
    ctx.fillStyle = '#0f2a3a'; ctx.fill();
    circ(ctx, cx - r * .24, cy - r * .13, r * .09, '#fff'); circ(ctx, cx + r * .24, cy - r * .13, r * .09, '#fff');
    ctx.strokeStyle = INK; ctx.lineWidth = r * .05;
    for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(cx + i * r * .24, cy + r * .28); ctx.lineTo(cx + i * r * .24, cy + r * .58); ctx.stroke(); }
    cheeks(ctx, cx, cy + r * .2, r);
  },
  ninja(ctx, cx, cy, r, body, accent) {
    circ(ctx, cx, cy, r * .74, body, INK, r * .06);
    ctx.beginPath(); ctx.roundRect(cx - r * .74, cy - r * .34, r * 1.48, r * .52, r * .24);
    ctx.fillStyle = '#ffe0bd'; ctx.fill();
    eyes(ctx, cx, cy - r * .08, r);
    poly(ctx, [[cx + r * .6, cy - r * .62], [cx + r * 1.05, cy - r * .85], [cx + r * .78, cy - r * .35]], '#f43f5e', INK, r * .04);
    circ(ctx, cx, cy - r * .58, r * .15, '#fbbf24', INK, r * .05);
    star(ctx, cx, cy + r * .42, r * .2, accent);
  },
  hero(ctx, cx, cy, r, body, accent) {
    poly(ctx, [[cx - r * .7, cy - r * .2], [cx - r * 1.0, cy + r * .85], [cx - r * .25, cy + r * .7]], body, INK, r * .05);
    poly(ctx, [[cx + r * .7, cy - r * .2], [cx + r * 1.0, cy + r * .85], [cx + r * .25, cy + r * .7]], body, INK, r * .05);
    circ(ctx, cx, cy, r * .72, '#ffe0bd', INK, r * .06);
    ctx.beginPath(); ctx.arc(cx, cy - r * .16, r * .72, Math.PI * 1.02, Math.PI * 1.98);
    ctx.quadraticCurveTo(cx, cy - r * .42, cx - r * .72, cy - r * .16);
    ctx.fillStyle = body; ctx.fill();
    ctx.beginPath(); ctx.roundRect(cx - r * .62, cy - r * .34, r * 1.24, r * .34, r * .17);
    ctx.fillStyle = body; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = r * .05; ctx.stroke();
    circ(ctx, cx - r * .3, cy - r * .17, r * .1, '#fff'); circ(ctx, cx + r * .3, cy - r * .17, r * .1, '#fff');
    smile(ctx, cx, cy + r * .3, r, true); cheeks(ctx, cx, cy + r * .16, r);
    star(ctx, cx, cy - r * .62, r * .17, '#fde047');
  },
  surfer(ctx, cx, cy, r, body, accent) {
    ell(ctx, cx, cy + r * .62, r * .95, r * .3, body); // wave
    ell(ctx, cx + r * .45, cy + r * .4, r * .5, r * .34, accent);
    circ(ctx, cx - r * .1, cy - r * .28, r * .56, '#ffe0bd', INK, r * .06);
    ctx.beginPath(); ctx.arc(cx - r * .1, cy - r * .42, r * .56, Math.PI * .95, Math.PI * 2.05);
    ctx.quadraticCurveTo(cx - r * .1, cy - r * .72, cx - r * .66, cy - r * .42);
    ctx.fillStyle = '#92400e'; ctx.fill();
    eyes(ctx, cx - r * .1, cy - r * .3, r * .8); smile(ctx, cx - r * .1, cy - r * .02, r * .8, true);
    cheeks(ctx, cx - r * .1, cy - r * .1, r * .8);
    ctx.save(); ctx.translate(cx - r * .05, cy + r * .52); ctx.rotate(-.18);
    ell(ctx, 0, 0, r * .78, r * .14, '#fbbf24'); ctx.restore();
  },
  crab(ctx, cx, cy, r, body, accent) {
    for (const s of [-1, 1]) {
      circ(ctx, cx + s * r * .82, cy - r * .3, r * .3, body, INK, r * .06);
      poly(ctx, [[cx + s * r * .82, cy - r * .58], [cx + s * r * 1.05, cy - r * .3], [cx + s * r * .82, cy - r * .05]], accent, INK, r * .04);
      ctx.strokeStyle = body; ctx.lineWidth = r * .11; ctx.lineCap = 'round';
      for (let i = 0; i < 3; i++) {
        ctx.beginPath(); ctx.moveTo(cx + s * r * .6, cy + r * (.25 + i * .2));
        ctx.lineTo(cx + s * r * .95, cy + r * (.45 + i * .22)); ctx.stroke();
      }
    }
    ell(ctx, cx, cy + r * .08, r * .74, r * .58, body);
    ctx.beginPath(); ctx.ellipse(cx, cy + r * .08, r * .74, r * .58, 0, 0, Math.PI * 2);
    ctx.strokeStyle = INK; ctx.lineWidth = r * .06; ctx.stroke();
    for (const s of [-1, 1]) { circ(ctx, cx + s * r * .3, cy - r * .55, r * .17, '#fff', INK, r * .05); circ(ctx, cx + s * r * .3, cy - r * .53, r * .08, INK); }
    smile(ctx, cx, cy + r * .22, r, true); cheeks(ctx, cx, cy + r * .12, r);
  },
  ladybug(ctx, cx, cy, r, body, accent) {
    circ(ctx, cx, cy + r * .1, r * .76, body, INK, r * .06);
    ctx.strokeStyle = INK; ctx.lineWidth = r * .06;
    ctx.beginPath(); ctx.moveTo(cx, cy - r * .62); ctx.lineTo(cx, cy + r * .84); ctx.stroke();
    for (const [dx, dy, rad] of [[-.42, -.15, .15], [.42, -.15, .15], [-.34, .42, .18], [.34, .42, .18], [-.58, .2, .11], [.58, .2, .11]])
      circ(ctx, cx + dx * r, cy + dy * r, rad * r, '#1f2937');
    circ(ctx, cx, cy - r * .72, r * .36, '#1f2937', INK, r * .05);
    eyes(ctx, cx, cy - r * .78, r * .6, .36); smile(ctx, cx, cy - r * .58, r * .6);
  },
  snail(ctx, cx, cy, r, body, accent) {
    circ(ctx, cx - r * .18, cy, r * .68, body, INK, r * .06);
    circ(ctx, cx - r * .18, cy, r * .46, accent);
    circ(ctx, cx - r * .18, cy, r * .26, body);
    circ(ctx, cx - r * .18, cy, r * .11, accent);
    ell(ctx, cx + r * .42, cy + r * .5, r * .55, r * .3, '#fde68a');
    circ(ctx, cx + r * .72, cy - r * .05, r * .34, '#fde68a', INK, r * .05);
    ctx.strokeStyle = INK; ctx.lineWidth = r * .05; ctx.lineCap = 'round';
    for (const s of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(cx + r * .72 + s * r * .14, cy - r * .32);
      ctx.lineTo(cx + r * .72 + s * r * .26, cy - r * .68); ctx.stroke();
      circ(ctx, cx + r * .72 + s * r * .27, cy - r * .72, r * .09, body, INK, r * .04);
    }
    eyes(ctx, cx + r * .72, cy - r * .1, r * .55, .34); smile(ctx, cx + r * .72, cy + r * .12, r * .55);
  },
  chef(ctx, cx, cy, r, body, accent) {
    circ(ctx, cx, cy + r * .22, r * .64, '#ffe0bd', INK, r * .06);
    for (const dx of [-.42, 0, .42]) circ(ctx, cx + dx * r, cy - r * .52, r * .34, '#ffffff', INK, r * .05);
    ctx.beginPath(); ctx.roundRect(cx - r * .58, cy - r * .55, r * 1.16, r * .34, r * .12);
    ctx.fillStyle = '#fff'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = r * .05; ctx.stroke();
    eyes(ctx, cx, cy + r * .12, r); smile(ctx, cx, cy + r * .42, r, true); cheeks(ctx, cx, cy + r * .3, r);
    ell(ctx, cx, cy + r * .78, r * .4, r * .16, body); // scarf
  },
  bunny(ctx, cx, cy, r, body, accent) {
    for (const s of [-1, 1]) {
      ell(ctx, cx + s * r * .36, cy - r * .78, r * .2, r * .52, '#fff', s * .18);
      ell(ctx, cx + s * r * .36, cy - r * .78, r * .1, r * .36, body, s * .18);
    }
    circ(ctx, cx, cy + r * .15, r * .68, '#ffffff', INK, r * .06);
    poly(ctx, [[cx - r * .1, cy + r * .3], [cx + r * .1, cy + r * .3], [cx, cy + r * .44]], '#f472b6');
    ctx.fillStyle = '#fff'; ctx.strokeStyle = INK; ctx.lineWidth = r * .04;
    ctx.beginPath(); ctx.roundRect(cx - r * .13, cy + r * .5, r * .26, r * .24, r * .05); ctx.fill(); ctx.stroke();
    eyes(ctx, cx, cy - r * .02, r); cheeks(ctx, cx, cy + r * .3, r);
  },
  axolotl(ctx, cx, cy, r, body, accent) {
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++)
      ell(ctx, cx + s * r * .78, cy - r * (.35 - i * .3), r * .26, r * .13, '#f472b6', s * (-.5 + i * .45));
    ell(ctx, cx, cy, r * .74, r * .64, body);
    ctx.beginPath(); ctx.ellipse(cx, cy, r * .74, r * .64, 0, 0, Math.PI * 2);
    ctx.strokeStyle = INK; ctx.lineWidth = r * .06; ctx.stroke();
    eyes(ctx, cx, cy - r * .18, r); smile(ctx, cx, cy + r * .2, r, true); cheeks(ctx, cx, cy + r * .08, r);
  },
};

// 120 expedition editions: distinct original creature, palette and accessory
// combinations generated from 10 themed expeditions × 12 creature names.
const expeditionPrefixes=['SO','LU','NE','CO','AR','VE','CS','AM','PR','CM'];
const expeditionCreatures=[
  ['axolotl','AX'],['penguin','PU'],['bear','TA'],['frog','MA'],['bunny','QU'],['penguin','NA'],
  ['owl','FI'],['turtle','PA'],['dog','CA'],['cat','OC'],['bird','KI'],['bull','WO'],
];
const expeditionPalettes=[
  ['#f97316','#fff3d6'],['#38bdf8','#e0f2fe'],['#8b5cf6','#ede9fe'],['#14b8a6','#ccfbf1'],
  ['#ec4899','#fce7f3'],['#84cc16','#ecfccb'],['#f43f5e','#ffe4e6'],['#0f766e','#ccfbf1'],
  ['#d97706','#fef3c7'],['#6366f1','#e0e7ff'],
];
const expeditionAccessories=['rocket','wave','star','bolt','scarf','glasses','shield','gem','planet','leaf','cap','crown'];
for(let edition=0;edition<expeditionPrefixes.length;edition++){
  expeditionCreatures.forEach(([kind,suffix],creatureIndex)=>{
    const ticker=`${expeditionPrefixes[edition]}${suffix}`;
    const [body,accent]=expeditionPalettes[edition];
    FICTIONAL_CAST[ticker]=[kind,body,accent,expeditionAccessories[(creatureIndex+edition)%expeditionAccessories.length]];
  });
}

function accessory(ctx, kind, cx, cy, r) {
  ctx.save();
  if (kind === 'crown') {
    ctx.translate(cx + r * .45, cy - r * .95); ctx.rotate(.25);
    poly(ctx, [[-r * .3, r * .18], [-r * .3, -r * .18], [-r * .1, r * .02], [0, -r * .3], [r * .1, r * .02], [r * .3, -r * .18], [r * .3, r * .18]], '#ffd94d', INK, r * .05);
  } else if (kind === 'cap' || kind === 'beanie') {
    ctx.beginPath(); ctx.arc(cx, cy - r * .52, r * .62, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = kind === 'cap' ? '#2563eb' : '#ec4899'; ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = r * .05; ctx.stroke();
    if (kind === 'cap') ell(ctx, cx + r * .62, cy - r * .5, r * .34, r * .1, '#1d4ed8');
    else circ(ctx, cx, cy - r * 1.16, r * .15, '#fff', INK, r * .04);
  } else if (kind === 'helmet') {
    ctx.beginPath(); ctx.arc(cx, cy - r * .42, r * .68, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = '#94a3b8'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = r * .05; ctx.stroke();
    for (const s of [-1, 1]) poly(ctx, [[cx + s * r * .62, cy - r * .55], [cx + s * r * .95, cy - r * .95], [cx + s * r * .45, cy - r * .8]], '#fff7e0', INK, r * .04);
  } else if (kind === 'shades') {
    ctx.fillStyle = '#111827';
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.roundRect(cx + s * r * .34 - r * .26, cy - r * .38, r * .52, r * .3, r * .12); ctx.fill(); }
    ctx.strokeStyle = '#111827'; ctx.lineWidth = r * .07;
    ctx.beginPath(); ctx.moveTo(cx - r * .12, cy - r * .26); ctx.lineTo(cx + r * .12, cy - r * .26); ctx.stroke();
  } else if (kind === 'glasses') {
    ctx.strokeStyle = INK; ctx.lineWidth = r * .06;
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(cx + s * r * .34, cy - r * .2, r * .27, 0, Math.PI * 2); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(cx - r * .07, cy - r * .2); ctx.lineTo(cx + r * .07, cy - r * .2); ctx.stroke();
  } else if (kind === 'bow') {
    ctx.translate(cx + r * .48, cy - r * .78); ctx.rotate(.3);
    poly(ctx, [[0, 0], [-r * .34, -r * .2], [-r * .34, r * .2]], '#f43f5e', INK, r * .04);
    poly(ctx, [[0, 0], [r * .34, -r * .2], [r * .34, r * .2]], '#f43f5e', INK, r * .04);
    circ(ctx, 0, 0, r * .1, '#fda4af', INK, r * .04);
  } else if (kind === 'scarf') {
    ell(ctx, cx, cy + r * .68, r * .58, r * .18, '#f43f5e');
    ctx.beginPath(); ctx.roundRect(cx + r * .3, cy + r * .68, r * .24, r * .44, r * .08);
    ctx.fillStyle = '#e11d48'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = r * .04; ctx.stroke();
  } else if (kind === 'star' || kind === 'gem' || kind === 'bolt' || kind === 'moon' || kind === 'drop' || kind === 'eye' || kind === 'pixel') {
    const x = cx + r * .78, y = cy - r * .72;
    if (kind === 'star') star(ctx, x, y, r * .26, '#fde047');
    else if (kind === 'gem') poly(ctx, [[x, y - r * .28], [x + r * .22, y - r * .05], [x, y + r * .3], [x - r * .22, y - r * .05]], '#67e8f9', INK, r * .05);
    else if (kind === 'bolt') poly(ctx, [[x + r * .08, y - r * .32], [x - r * .2, y + r * .08], [x, y + r * .08], [x - r * .08, y + r * .34], [x + r * .22, y - r * .06], [x + r * .02, y - r * .06]], '#fde047', INK, r * .04);
    else if (kind === 'moon') { circ(ctx, x, y, r * .24, '#fde68a', INK, r * .04); circ(ctx, x + r * .12, y - r * .06, r * .2, 'rgba(255,247,224,1)'); }
    else if (kind === 'drop') poly(ctx, [[x, y - r * .32], [x + r * .2, y + r * .12], [x - r * .2, y + r * .12]], '#38bdf8', INK, r * .04), circ(ctx, x, y + r * .12, r * .2, '#38bdf8');
    else if (kind === 'eye') { ell(ctx, x, y, r * .3, r * .2, '#fff'); circ(ctx, x, y, r * .11, '#7c3aed'); }
    else { ctx.fillStyle = '#f59e0b'; ctx.fillRect(x - r * .2, y - r * .2, r * .18, r * .18); ctx.fillRect(x + r * .02, y - r * .2, r * .18, r * .18); ctx.fillRect(x - r * .09, y + r * .02, r * .18, r * .18); }
  } else if (kind === 'rocket') {
    ctx.translate(cx + r * .82, cy - r * .55); ctx.rotate(.5);
    ell(ctx, 0, 0, r * .2, r * .38, '#f8fafc');
    poly(ctx, [[-r * .2, -r * .18], [r * .2, -r * .18], [0, -r * .52]], '#f43f5e', INK, r * .04);
    circ(ctx, 0, -r * .05, r * .1, '#38bdf8', INK, r * .04);
    poly(ctx, [[-r * .12, r * .34], [r * .12, r * .34], [0, r * .62]], '#f59e0b');
  } else if (kind === 'wave' || kind === 'spout') {
    ctx.strokeStyle = '#0284c7'; ctx.lineWidth = r * .1; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(cx - r * .55, cy + r * .78, r * .3, Math.PI, 0); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx + r * .05, cy + r * .82, r * .3, Math.PI, 0); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx + r * .65, cy + r * .78, r * .3, Math.PI, 0); ctx.stroke();
  } else if (kind === 'book') {
    ctx.translate(cx + r * .72, cy + r * .45); ctx.rotate(-.2);
    ctx.beginPath(); ctx.roundRect(-r * .3, -r * .38, r * .6, r * .76, r * .06);
    ctx.fillStyle = '#0ea5e9'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = r * .05; ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.fillRect(-r * .2, -r * .24, r * .4, r * .1); ctx.fillRect(-r * .2, -r * .04, r * .4, r * .1);
  } else if (kind === 'bat') {
    ctx.translate(cx + r * .8, cy + r * .3); ctx.rotate(.7);
    ctx.beginPath(); ctx.roundRect(-r * .09, -r * .55, r * .18, r * 1.0, r * .09);
    ctx.fillStyle = '#d6a35c'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = r * .04; ctx.stroke();
  } else if (kind === 'pop') {
    circ(ctx, cx + r * .8, cy - r * .6, r * .24, '#fff', INK, r * .05);
    star(ctx, cx + r * .8, cy - r * .6, r * .15, '#f472b6');
  } else if (kind === 'rainbow') {
    const cols = ['#f43f5e', '#f59e0b', '#fde047', '#22c55e', '#38bdf8'];
    cols.forEach((c, i) => {
      ctx.beginPath(); ctx.arc(cx, cy + r * .55, r * (1.02 - i * .1), Math.PI * 1.08, Math.PI * 1.92);
      ctx.strokeStyle = c; ctx.lineWidth = r * .09; ctx.stroke();
    });
  } else if (kind === 'cake') {
    ctx.translate(cx + r * .75, cy + r * .5);
    ctx.beginPath(); ctx.roundRect(-r * .32, -r * .05, r * .64, r * .36, r * .06);
    ctx.fillStyle = '#fda4af'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = r * .04; ctx.stroke();
    circ(ctx, 0, -r * .16, r * .12, '#f43f5e', INK, r * .04);
  } else if (kind === 'hat') {
    star(ctx, cx + r * .78, cy - r * .72, r * .22, '#fde047');
  } else if (kind === 'planet' || kind === 'globe') {
    const x = cx + r * .8, y = cy - r * .68;
    circ(ctx, x, y, r * .24, kind === 'planet' ? '#34d399' : '#38bdf8', INK, r * .04);
    ctx.beginPath(); ctx.ellipse(x, y, r * .42, r * .13, -.35, 0, Math.PI * 2);
    ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = r * .06; ctx.stroke();
  } else if (kind === 'camera') {
    ctx.translate(cx + r * .78, cy - r * .68);
    ctx.beginPath(); ctx.roundRect(-r * .3, -r * .2, r * .6, r * .42, r * .08);
    ctx.fillStyle = '#334155'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = r * .04; ctx.stroke();
    circ(ctx, 0, 0, r * .13, '#67e8f9', INK, r * .04);
  } else if (kind === 'leaf') {
    ell(ctx, cx + r * .55, cy - r * .85, r * .28, r * .13, '#22c55e', -.6);
  } else if (kind === 'shield') {
    ctx.translate(cx + r * .78, cy + r * .5);
    poly(ctx, [[-r * .28, -r * .32], [r * .28, -r * .32], [r * .28, r * .08], [0, r * .42], [-r * .28, r * .08]], '#fbbf24', INK, r * .05);
    star(ctx, 0, -r * .02, r * .16, '#fff');
  }
  ctx.restore();
}

export const MASCOT_TICKERS = [...Object.keys(CAST), ...Object.keys(FICTIONAL_CAST)];

export function drawCoinMascot(ctx, ticker, cx, cy, r) {
  const [kind, body, accent, acc] = BOSS_CAST[ticker] || CAST[ticker] || FICTIONAL_CAST[ticker] || ['cat', '#94a3b8', '#e2e8f0', 'star'];
  ctx.save();
  ctx.lineJoin = 'round';
  const fallback=['bull','dog','frog','ghost','unicorn','wizard','robot','owl','fox','penguin','turtle','whale','dragon','astronaut','knight','ninja','hero','surfer','crab','ladybug','snail','chef','bunny','axolotl'];
  const hash=[...ticker].reduce((a,c)=>a+c.charCodeAt(0),0);
  (DRAW[kind] || DRAW[fallback[hash%fallback.length]])(ctx, cx, cy, r, body, accent);
  accessory(ctx, acc, cx, cy, r);
  ctx.restore();
}

// Pump or Perish game logo: gold coin with a rocket — our own mark, on every card.
export function drawGameLogo(ctx, cx, cy, r) {
  ctx.save();
  circ(ctx, cx, cy + r * .08, r, 'rgba(18,44,52,.35)');
  circ(ctx, cx, cy, r, '#ffd94d', INK, Math.max(2, r * .14));
  circ(ctx, cx, cy, r * .78, null, '#d99a00', Math.max(1.5, r * .09));
  ctx.translate(cx, cy); ctx.rotate(.5);
  ell(ctx, 0, -r * .05, r * .3, r * .52, '#fffdf2');
  poly(ctx, [[-r * .3, -r * .32], [r * .3, -r * .32], [0, -r * .72]], '#f43f5e');
  circ(ctx, 0, -r * .12, r * .16, '#38bdf8', INK, r * .06);
  poly(ctx, [[-r * .18, r * .42], [r * .18, r * .42], [0, r * .78]], '#f59e0b');
  ctx.restore();
}
