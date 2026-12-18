import { SUITS } from './coins.js';

const rarity = {
  Common: { color: '#8795a3', dark: '#465563', icon: '●' },
  Rare: { color: '#347bd1', dark: '#174c91', icon: '◆' },
  Epic: { color: '#8851c7', dark: '#542c88', icon: '✦' },
  Legendary: { color: '#d99b17', dark: '#926009', icon: '✹' },
  Mythic: { color: '#e65c36', dark: '#a52e24', icon: '✸' },
};
const tiers = ['Common', 'Rare', 'Epic', 'Legendary', 'Mythic'];

function rounded(ctx, x, y, width, height, radius, fill, stroke, lineWidth = 1) {
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke;
  ctx.lineWidth = lineWidth;
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, radius);
  ctx.fill();
  if (lineWidth) ctx.stroke();
}

function drawShape(ctx, shape, x, y, size, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(2, size * .1);
  ctx.lineJoin = 'round';
  ctx.beginPath();
  if (shape === '◆') {
    ctx.moveTo(0, -size); ctx.lineTo(size * .78, 0); ctx.lineTo(0, size); ctx.lineTo(-size * .78, 0); ctx.closePath(); ctx.fill();
  } else if (shape === '★') {
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? size * .43 : size; i ? ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r) : ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
    ctx.closePath(); ctx.fill();
  } else if (shape === '⬡') {
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; i ? ctx.lineTo(Math.cos(a) * size, Math.sin(a) * size) : ctx.moveTo(Math.cos(a) * size, Math.sin(a) * size); }
    ctx.closePath(); ctx.stroke();
  } else if (shape === '▲') {
    ctx.moveTo(0, -size); ctx.lineTo(size * .9, size * .72); ctx.lineTo(-size * .9, size * .72); ctx.closePath(); ctx.fill();
  } else {
    ctx.arc(0, 0, size * .78, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

function drawMascot(ctx, card, cx, cy, radius, suit, color) {
  const tier = Math.max(0, tiers.indexOf(card.tier));
  ctx.save();
  if (tier >= 3) {
    ctx.strokeStyle = color;
    ctx.globalAlpha = .45;
    ctx.lineWidth = Math.max(1, radius * .025);
    for (let i = 0; i < 16; i++) {
      const a = i * Math.PI / 8;
      ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * radius * 1.05, cy + Math.sin(a) * radius * 1.05);
      ctx.lineTo(cx + Math.cos(a) * radius * 1.38, cy + Math.sin(a) * radius * 1.38); ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
  ctx.shadowColor = color; ctx.shadowBlur = tier >= 2 ? radius * .3 : radius * .12;
  const coin = ctx.createRadialGradient(cx - radius * .34, cy - radius * .4, radius * .06, cx, cy, radius);
  coin.addColorStop(0, '#fff8d8'); coin.addColorStop(.32, card.suit === 'Meme' ? '#ffbd69' : '#f8d875');
  coin.addColorStop(.72, color); coin.addColorStop(1, '#7a4b27');
  ctx.fillStyle = coin; ctx.beginPath(); ctx.arc(cx, cy, radius, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0;
  ctx.strokeStyle = '#fff3c4'; ctx.lineWidth = Math.max(2, radius * .08); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = Math.max(1, radius * .035); ctx.beginPath(); ctx.arc(cx, cy, radius * .78, -.9, 2.3); ctx.stroke();
  // Each suit keeps its own shape silhouette behind a friendly, readable coin face.
  drawShape(ctx, suit.shape, cx, cy - radius * .28, radius * .38, suit.color);
  const eyeY = cy + radius * .02, eyeGap = radius * .27, eyeR = Math.max(2, radius * .075);
  ctx.fillStyle = '#382b27';
  ctx.beginPath(); ctx.arc(cx - eyeGap, eyeY, eyeR, 0, Math.PI * 2); ctx.arc(cx + eyeGap, eyeY, eyeR, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#382b27'; ctx.lineWidth = Math.max(2, radius * .07); ctx.beginPath();
  ctx.arc(cx, cy + radius * .12, radius * .27, .18, Math.PI - .18); ctx.stroke();
  ctx.restore();
}

export function drawCard(ctx, card, x, y, width, height, selected = false, alpha = 1, telegraph = false) {
  const suit = SUITS.find(item => item.name === card.suit) || SUITS[0];
  const tier = rarity[card.tier] || rarity.Common;
  const scale = Math.min(width / 172, height / 240);
  const pad = Math.max(8, width * .075);
  const small = height < 210;
  const headerH = height * .215;
  const artTop = y + headerH + height * .035;
  const artBottom = y + height * .545;
  const footerY = y + height * .628;
  const font = n => Math.max(8, n * scale);
  const text = (value, tx, ty, size, color, weight = 800, align = 'left', maxWidth = 0) => {
    ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillStyle = color;
    let px = Math.max(8, size * scale);
    ctx.font = `${weight} ${px}px system-ui, sans-serif`;
    while (maxWidth && px > 6.5 && ctx.measureText(value).width > maxWidth) {
      px -= .5; ctx.font = `${weight} ${px}px system-ui, sans-serif`;
    }
    ctx.fillText(value, tx, ty);
  };

  ctx.save(); ctx.globalAlpha = alpha;
  ctx.shadowColor = selected ? '#20a56d' : telegraph ? '#db514c' : 'rgba(26,49,60,.28)';
  ctx.shadowBlur = selected || telegraph ? 18 : 9; ctx.shadowOffsetY = selected ? 5 : 3;
  rounded(ctx, x, y, width, height, Math.max(9, width * .075), tier.color, tier.dark, Math.max(4, width * .035));
  ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
  const inset = Math.max(4, width * .035);
  rounded(ctx, x + inset, y + inset, width - inset * 2, height - inset * 2, Math.max(6, width * .05), '#fffaf0', tier.dark, Math.max(1, width * .009));
  ctx.save(); ctx.beginPath(); ctx.roundRect(x + inset, y + inset, width - inset * 2, height - inset * 2, Math.max(6, width * .05)); ctx.clip();
  ctx.fillStyle = tier.color; ctx.fillRect(x + inset, y + inset, width - inset * 2, headerH);
  ctx.fillStyle = tier.dark; ctx.fillRect(x + inset, y + inset + headerH - 2, width - inset * 2, 3);
  const tickerSize = small ? 19 : 25;
  text(card.ticker, x + pad, y + height * .083, tickerSize, '#fff', 1000, 'left', width - pad * 2 - Math.max(12, width * .105) * 2 - 6);
  text(card.name, x + pad, y + height * .161, small ? 9 : 11, '#fff', 700, 'left', width - pad * 2 - Math.max(12, width * .105) * 2 - 6);
  const pipR = Math.max(12, width * .105), pipX = x + width - pad - pipR, pipY = y + height * .102;
  ctx.fillStyle = '#fffaf0'; ctx.strokeStyle = tier.dark; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(pipX, pipY, pipR, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  text(`$${card.cost}`, pipX, pipY, small ? 10 : 12, tier.dark, 1000, 'center');

  const artH = artBottom - artTop;
  const artX = x + pad * .72, artW = width - pad * 1.44;
  rounded(ctx, artX, artTop, artW, artH, Math.max(6, width * .04), '#f5ecd8', '#e4d9c2', 1);
  const cx = x + width / 2, cy = artTop + artH * .52;
  drawMascot(ctx, card, cx, cy, Math.min(artH * .37, width * .235), suit, tier.color);
  drawShape(ctx, suit.shape, x + width - pad * 1.2, artBottom - pad * .9, Math.max(7, width * .045), suit.color);

  const badgeW = Math.min(width - pad * 2, width * .7), badgeH = Math.max(15, height * .062), badgeX = x + (width - badgeW) / 2, badgeY = y + height * .552;
  rounded(ctx, badgeX, badgeY, badgeW, badgeH, badgeH / 2, tier.color, tier.dark, 1);
  drawShape(ctx, tier.icon, badgeX + badgeH * .65, badgeY + badgeH / 2, badgeH * .24, '#fff');
  text(card.tier.toUpperCase(), badgeX + badgeW / 2 + badgeH * .18, badgeY + badgeH / 2, small ? 8 : 10, '#fff', 1000, 'center', badgeW - badgeH * 1.6);

  // Three aligned, high-contrast stat rows and one short ability pill stay inside the card frame.
  const rowH = height * .068, rowStart = footerY;
  ctx.strokeStyle = '#e6dece'; ctx.lineWidth = 1;
  for (let i = 0; i < 3; i++) { const ly = rowStart + rowH * (i + 1) - rowH * .08; ctx.beginPath(); ctx.moveTo(x + pad, ly); ctx.lineTo(x + width - pad, ly); ctx.stroke(); }
  text('PRICE', x + pad, rowStart + rowH * .5, 8, '#78818a', 800, 'left', width * .4);
  text(`$${Number(card.price).toFixed(2)}`, x + width - pad, rowStart + rowH * .5, small ? 10 : 12, '#263645', 900, 'right', width * .5);
  const moveColor = card.change >= 0 ? '#16834d' : '#c83f46';
  text('MOMENTUM', x + pad, rowStart + rowH * 1.5, 8, '#78818a', 800, 'left', width * .46);
  text(`${card.change >= 0 ? '▲ +' : '▼ '}${Math.abs(card.change || 0).toFixed(0)}%`, x + width - pad, rowStart + rowH * 1.5, small ? 13 : 16, moveColor, 1000, 'right', width * .44);
  text('POWER', x + pad, rowStart + rowH * 2.5, 8, '#78818a', 800, 'left', width * .4);
  text(`${card.atk + (card.upgrade || 0) * 4} ATK`, x + width - pad, rowStart + rowH * 2.5, small ? 12 : 15, '#263645', 1000, 'right', width * .5);
  const pillY = y + height * .855, pillH = Math.max(16, height * .08);
  rounded(ctx, x + pad * .8, pillY, width - pad * 1.6, pillH, pillH / 2, '#e9f1eb', '#c8d9cd', 1);
  text(card.ability, x + width / 2, pillY + pillH / 2, small ? 9 : 11, '#355b45', 900, 'center', width - pad * 2.2);

  if (card.tier === 'Legendary' || card.tier === 'Mythic') {
    ctx.save(); ctx.globalAlpha = .17; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(x + width * .68, y + inset); ctx.lineTo(x + width * .82, y + inset); ctx.lineTo(x + width * .34, y + height - inset); ctx.lineTo(x + width * .2, y + height - inset); ctx.closePath(); ctx.fill();
    ctx.globalAlpha = .9; for (let i = 0; i < 4; i++) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x + width * (.2 + i * .2), y + height * (.31 + (i % 2) * .12), Math.max(1, width * .012), 0, Math.PI * 2); ctx.fill(); } ctx.restore();
  }
  if (selected || telegraph) {
    ctx.strokeStyle = telegraph ? '#d94745' : '#148c59'; ctx.lineWidth = Math.max(2, width * .025);
    ctx.beginPath(); ctx.roundRect(x + 1, y + 1, width - 2, height - 2, Math.max(9, width * .075)); ctx.stroke();
  }
  ctx.restore(); ctx.restore();
}
