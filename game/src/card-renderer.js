// Card readability system (v3): five redundant signals, readable at thumbnail size.
// 1) portrait 5:7 body, one saturated frame colour per card, thick dark outline,
//    big rounded corners; 2) bright name pill sticker straddling the top edge;
// 3) art window ~70% of card height, no text box; 4) bottom strip with two numbers
// only — big Power and the green/red % move; 5) strength read from the Power number
// and frame colour, never from a rarity label (tier = frame hue + tiny dot row).
// Art, palette, tickers and mascot are original to this game.
import { SUITS } from './coins.js';

export const INK = '#17313b';
const CREAM = '#fffdf2';

const tiers = ['Common', 'Rare', 'Epic', 'Legendary', 'Mythic'];
const frame = {
  Common:    { body: '#5f7f9e', deep: '#3c5a78' },
  Rare:      { body: '#2470d8', deep: '#154a96' },
  Epic:      { body: '#7c3fd1', deep: '#55268f' },
  Legendary: { body: '#e09a00', deep: '#9c6700' },
  Mythic:    { body: '#e2482e', deep: '#9e2a18' },
};
// Suit tints wash the art window so suit reads as colour + silhouette, not text.
const suitTint = { L1: '#d8f3ff', Meme: '#ffe0e8', DeFi: '#fff0c9', AI: '#eadfff', Gaming: '#dcf5d8' };

function rounded(ctx, x, y, w, h, r, fill, stroke, lineWidth = 0) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (lineWidth) { ctx.strokeStyle = stroke; ctx.lineWidth = lineWidth; ctx.stroke(); }
}

function drawShape(ctx, shape, x, y, size, color, filled = true) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(2, size * .16);
  ctx.lineJoin = 'round';
  ctx.beginPath();
  if (shape === '◆') {
    ctx.moveTo(0, -size); ctx.lineTo(size * .78, 0); ctx.lineTo(0, size); ctx.lineTo(-size * .78, 0); ctx.closePath();
  } else if (shape === '★') {
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? size * .45 : size; i ? ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r) : ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
    ctx.closePath();
  } else if (shape === '⬡') {
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; i ? ctx.lineTo(Math.cos(a) * size, Math.sin(a) * size) : ctx.moveTo(Math.cos(a) * size, Math.sin(a) * size); }
    ctx.closePath();
  } else if (shape === '▲') {
    ctx.moveTo(0, -size); ctx.lineTo(size * .92, size * .74); ctx.lineTo(-size * .92, size * .74); ctx.closePath();
  } else {
    ctx.arc(0, 0, size * .8, 0, Math.PI * 2);
  }
  if (filled) ctx.fill(); else ctx.stroke();
  ctx.restore();
}

// Original coin mascot: gold coin, suit emblem, expression follows the % move
// (smile on a pump, frown on a dump) so direction reads without any number.
function drawMascot(ctx, card, cx, cy, r, suit, tierIndex) {
  ctx.save();
  // Sunburst halo for high tiers — foil energy without a rarity word.
  if (tierIndex >= 3) {
    ctx.strokeStyle = frame[card.tier].body;
    ctx.globalAlpha = .5;
    ctx.lineWidth = Math.max(2, r * .05);
    ctx.lineCap = 'round';
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6 + .26;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r * 1.12, cy + Math.sin(a) * r * 1.12);
      ctx.lineTo(cx + Math.cos(a) * r * 1.34, cy + Math.sin(a) * r * 1.34);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  const coin = ctx.createRadialGradient(cx - r * .36, cy - r * .42, r * .08, cx, cy, r);
  coin.addColorStop(0, '#fff6cf');
  coin.addColorStop(.38, card.suit === 'Meme' ? '#ffc06e' : '#f9d976');
  coin.addColorStop(.78, '#eda93c');
  coin.addColorStop(1, '#c97e22');
  ctx.fillStyle = coin;
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = Math.max(2, r * .065); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = Math.max(1.5, r * .04);
  ctx.beginPath(); ctx.arc(cx, cy, r * .8, -2.4, -.6); ctx.stroke();
  drawShape(ctx, suit.shape, cx, cy - r * .34, r * .34, suit.color);
  ctx.strokeStyle = INK; ctx.lineWidth = Math.max(1.5, r * .035);
  // Chunky eyes with highlights.
  const eyeY = cy + r * .06, eyeGap = r * .3, eyeR = Math.max(2.5, r * .095);
  ctx.fillStyle = INK;
  ctx.beginPath(); ctx.arc(cx - eyeGap, eyeY, eyeR, 0, Math.PI * 2); ctx.arc(cx + eyeGap, eyeY, eyeR, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.beginPath(); ctx.arc(cx - eyeGap + eyeR * .35, eyeY - eyeR * .35, eyeR * .38, 0, Math.PI * 2);
  ctx.arc(cx + eyeGap + eyeR * .35, eyeY - eyeR * .35, eyeR * .38, 0, Math.PI * 2); ctx.fill();
  // Cheeks.
  ctx.fillStyle = 'rgba(244,114,140,.5)';
  ctx.beginPath(); ctx.ellipse(cx - r * .52, cy + r * .3, r * .15, r * .09, 0, 0, Math.PI * 2);
  ctx.ellipse(cx + r * .52, cy + r * .3, r * .15, r * .09, 0, 0, Math.PI * 2); ctx.fill();
  // Mouth follows the market.
  ctx.strokeStyle = INK; ctx.lineWidth = Math.max(2, r * .07); ctx.lineCap = 'round';
  ctx.beginPath();
  if ((card.change || 0) >= 0) ctx.arc(cx, cy + r * .16, r * .3, .25, Math.PI - .25);
  else ctx.arc(cx, cy + r * .62, r * .26, Math.PI + .35, -0.35);
  ctx.stroke();
  // Crown sticker for Legendary/Mythic, tilted like a sticker.
  if (tierIndex >= 3) {
    ctx.save();
    ctx.translate(cx + r * .52, cy - r * .86);
    ctx.rotate(.28);
    const s = r * .34;
    ctx.fillStyle = '#ffd94d'; ctx.strokeStyle = INK; ctx.lineWidth = Math.max(1.5, r * .045); ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-s, s * .55); ctx.lineTo(-s, -s * .35); ctx.lineTo(-s * .38, s * .08); ctx.lineTo(0, -s * .62);
    ctx.lineTo(s * .38, s * .08); ctx.lineTo(s, -s * .35); ctx.lineTo(s, s * .55); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

export function drawCard(ctx, card, x, y, width, height, selected = false, alpha = 1, telegraph = false) {
  const suit = SUITS.find(item => item.name === card.suit) || SUITS[0];
  const tierIndex = Math.max(0, tiers.indexOf(card.tier));
  const skin = frame[card.tier] || frame.Common;
  const w = width, h = height;
  const pad = w * .07;
  const radius = w * .095;
  const outline = Math.max(2.5, w * .02);
  const lift = selected ? -6 : 0;
  y += lift;

  const text = (value, tx, ty, size, color, weight = 900, align = 'center', maxWidth = 0) => {
    ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillStyle = color;
    let px = size;
    ctx.font = `${weight} ${px}px system-ui, sans-serif`;
    while (maxWidth && px > 6.5 && ctx.measureText(value).width > maxWidth) {
      px -= .5; ctx.font = `${weight} ${px}px system-ui, sans-serif`;
    }
    ctx.fillText(value, tx, ty);
    return px;
  };

  ctx.save();
  ctx.globalAlpha = alpha;

  // Hard offset shadow (sticker look), green when selected, red when telegraphed.
  rounded(ctx, x, y + h * .022, w, h, radius,
    selected ? '#1d9e63' : telegraph ? '#c93b36' : 'rgba(18,44,52,.4)', null, 0);
  // Saturated body, one colour, thick dark outline, big corners.
  rounded(ctx, x, y, w, h, radius, skin.body, INK, outline);
  // Inner pinstripe.
  rounded(ctx, x + w * .028, y + w * .028, w * .944, h - w * .056, radius * .82,
    null, 'rgba(255,255,255,.4)', Math.max(1.2, w * .008));
  // Selection / telegraph ring, under every sticker.
  if (selected || telegraph) {
    ctx.strokeStyle = telegraph ? '#d93a34' : '#17a866';
    ctx.lineWidth = Math.max(3, w * .026);
    ctx.beginPath(); ctx.roundRect(x - 2, y - 2, w + 4, h + 4, radius + 2); ctx.stroke();
  }

  // --- Art window: ~70% of card height, no text box. ---
  const ax = x + pad, ay = y + h * .075, aw = w - pad * 2, ah = h * .70;
  const sky = ctx.createLinearGradient(0, ay, 0, ay + ah);
  sky.addColorStop(0, suitTint[card.suit] || '#e8f4ee');
  sky.addColorStop(1, '#fff7e0');
  rounded(ctx, ax, ay, aw, ah, w * .06, sky, INK, Math.max(2, w * .014));
  ctx.save();
  ctx.beginPath(); ctx.roundRect(ax, ay, aw, ah, w * .06); ctx.clip();
  const cx = x + w / 2, cy = ay + ah * .5;
  // Giant translucent suit silhouette behind the mascot.
  ctx.globalAlpha = .28;
  drawShape(ctx, suit.shape, cx, cy - ah * .04, Math.min(aw, ah) * .44, suit.color, card.suit !== 'DeFi');
  ctx.globalAlpha = 1;
  // Sparkline of the move across the art floor — direction without digits.
  let spark = (card.spark && card.spark.length ? card.spark : [0, 0, 0, 0, 0, 0, 0, card.change || 0]).slice(-8);
  if (spark.every(v => !v) && card.change) spark = [-.2, .1, -.05, .3, .18, .55, .8, 1].map(f => f * card.change);
  const peak = Math.max(14, ...spark.map(v => Math.abs(v)));
  const floorY = ay + ah * .86;
  ctx.strokeStyle = (card.change || 0) >= 0 ? 'rgba(22,150,84,.85)' : 'rgba(205,60,66,.85)';
  ctx.lineWidth = Math.max(2, w * .016); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.beginPath();
  spark.forEach((v, i) => {
    const px = ax + aw * .08 + (aw * .84 * i) / 7;
    const py = floorY - (v / peak) * ah * .13;
    i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
  });
  ctx.stroke();
  // Ground shadow + mascot, big enough to read at 300px.
  ctx.fillStyle = 'rgba(23,49,59,.18)';
  ctx.beginPath(); ctx.ellipse(cx, ay + ah * .9, aw * .3, ah * .045, 0, 0, Math.PI * 2); ctx.fill();
  drawMascot(ctx, card, cx, cy, Math.min(aw, ah) * .35, suit, tierIndex);
  // Foil shine for the top tiers.
  if (tierIndex >= 3) {
    ctx.globalAlpha = .16; ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.moveTo(ax + aw * .62, ay); ctx.lineTo(ax + aw * .8, ay);
    ctx.lineTo(ax + aw * .3, ay + ah); ctx.lineTo(ax + aw * .12, ay + ah);
    ctx.closePath(); ctx.fill();
    ctx.globalAlpha = .95;
    for (let i = 0; i < 4; i++) {
      drawShape(ctx, '★', ax + aw * (.16 + i * .23), ay + ah * (.18 + (i % 2) * .14), Math.max(3, w * .026), '#fff');
    }
    ctx.globalAlpha = 1;
  }
  ctx.restore();

  // Suit chip sticker, top-left of the art window.
  const chipR = Math.max(9, w * .085);
  ctx.beginPath(); ctx.arc(ax + chipR * .55, ay + chipR * .55, chipR, 0, Math.PI * 2);
  ctx.fillStyle = CREAM; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = Math.max(1.8, w * .013); ctx.stroke();
  drawShape(ctx, suit.shape, ax + chipR * .55, ay + chipR * .55, chipR * .58, suit.color);

  // Ability sticker straddling the art window's bottom edge (gameplay info,
  // kept as a sticker — not a text box).
  const abilitySize = Math.max(8.5, h * .047);
  ctx.font = `900 ${abilitySize}px system-ui, sans-serif`;
  const abilityW = Math.min(aw * .72, ctx.measureText(card.ability).width + w * .13);
  const abilityH = Math.max(15, h * .068);
  rounded(ctx, cx - abilityW / 2, ay + ah - abilityH / 2 + h * .012, abilityW, abilityH, abilityH / 2,
    CREAM, INK, Math.max(1.8, w * .013));
  text(card.ability, cx, ay + ah + h * .012, abilitySize, '#2c5a44', 900, 'center', abilityW - w * .08);

  // --- Bottom strip: two numbers only. Big Power, green/red % move. ---
  const sx = ax, sy = y + h * .82, sw = aw, sh = h * .14;
  rounded(ctx, sx, sy + 3, sw, sh, sh * .34, skin.deep, null, 0);
  rounded(ctx, sx, sy, sw, sh, sh * .34, CREAM, INK, Math.max(2, w * .015));
  const power = card.atk + (card.upgrade || 0) * 4;
  const up = (card.change || 0) >= 0;
  text('POWER', sx + sw * .07, sy + sh * .26, Math.max(7, h * .034), '#7a8a90', 900, 'left');
  text(`${power}`, sx + sw * .07, sy + sh * .68, Math.max(13, h * .082), INK, 1000, 'left', sw * .34);
  ctx.strokeStyle = '#d8e2da'; ctx.lineWidth = Math.max(1.2, w * .01);
  ctx.beginPath(); ctx.moveTo(cx, sy + sh * .16); ctx.lineTo(cx, sy + sh * .84); ctx.stroke();
  text('MOVE', sx + sw * .93, sy + sh * .26, Math.max(7, h * .034), '#7a8a90', 900, 'right');
  text(`${up ? '▲ +' : '▼ '}${Math.abs(card.change || 0).toFixed(0)}%`,
    sx + sw * .93, sy + sh * .68, Math.max(11, h * .068), up ? '#149154' : '#cf3c42', 1000, 'right', sw * .42);
  // Tier dots: quiet rarity signal under the strip, no label.
  const dotR = Math.max(1.8, w * .016), dotGap = dotR * 3.1;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.arc(cx + (i - 2) * dotGap, y + h * .978, dotR, 0, Math.PI * 2);
    ctx.fillStyle = i <= tierIndex ? CREAM : 'rgba(255,253,242,.35)';
    ctx.fill();
  }

  // --- Name pill sticker straddling the top edge. ---
  const pillW = w * .8, pillH = h * .118;
  const pillX = cx - pillW / 2, pillY = y - pillH * .36;
  rounded(ctx, pillX, pillY + 3, pillW, pillH, pillH / 2, skin.deep, null, 0);
  rounded(ctx, pillX, pillY, pillW, pillH, pillH / 2, CREAM, INK, Math.max(2.2, w * .016));
  text(card.ticker, cx - w * .045, pillY + pillH * .36, Math.max(10, h * .06), INK, 1000, 'center', pillW * .72);
  text(card.name, cx - w * .045, pillY + pillH * .74, Math.max(7.5, h * .038), '#5d7a72', 800, 'center', pillW * .72);

  // Cost coin sticker overlapping the pill's right tip.
  const costR = Math.max(11, w * .105);
  const costX = x + w - costR * .72, costY = y + costR * .28;
  ctx.beginPath(); ctx.arc(costX, costY + 2.5, costR, 0, Math.PI * 2);
  ctx.fillStyle = skin.deep; ctx.fill();
  ctx.beginPath(); ctx.arc(costX, costY, costR, 0, Math.PI * 2);
  ctx.fillStyle = '#ffd94d'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = Math.max(2, w * .015); ctx.stroke();
  text(`$${card.cost}`, costX, costY + .5, Math.max(9, h * .05), INK, 1000, 'center', costR * 1.7);

  if (telegraph) {
    const badgeR = Math.max(9, w * .085);
    ctx.beginPath(); ctx.arc(x - 1, y + badgeR * .8, badgeR, 0, Math.PI * 2);
    ctx.fillStyle = '#d93a34'; ctx.fill(); ctx.strokeStyle = CREAM; ctx.lineWidth = 2.5; ctx.stroke();
    text('!', x - 1, y + badgeR * .82, badgeR * 1.15, '#fff', 1000, 'center');
  }
  ctx.restore();
}
