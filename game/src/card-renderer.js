import { SUITS } from './coins.js';

const rarityColors = { Common: '#a7b4c0', Rare: '#58d6ff', Epic: '#bd91ff', Legendary: '#ffd166', Mythic: '#ff8b3d' };
const rarityRank = { Common: 0, Rare: 1, Epic: 2, Legendary: 3, Mythic: 4 };

function polygon(ctx, points, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  points.forEach(([px, py], index) => index ? ctx.lineTo(px, py) : ctx.moveTo(px, py));
  ctx.closePath();
  ctx.fill();
}

function drawMascot(ctx, card, cx, cy, radius, suit) {
  const tier = rarityRank[card.tier] || 0;
  const foil = rarityColors[card.tier] || '#a7b4c0';
  if (tier >= 2) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = foil;
    ctx.globalAlpha = tier === 2 ? .22 : .34;
    ctx.lineWidth = tier === 4 ? 3 : 2;
    for (let i = 0; i < 16; i++) {
      const a = i * Math.PI / 8;
      ctx.beginPath(); ctx.moveTo(Math.cos(a) * radius * .78, Math.sin(a) * radius * .78);
      ctx.lineTo(Math.cos(a) * radius * (tier === 4 ? 1.5 : 1.28), Math.sin(a) * radius * (tier === 4 ? 1.5 : 1.28)); ctx.stroke();
    }
    ctx.restore();
  }

  const gold = card.suit === 'Meme' ? '#ffcf75' : suit.color;
  const metal = card.tier === 'Mythic' ? '#ff9f43' : card.tier === 'Legendary' ? '#ffd166' : '#78a6bf';
  ctx.save();
  ctx.shadowColor = foil; ctx.shadowBlur = tier >= 3 ? 18 : 7;
  const grad = ctx.createRadialGradient(cx - radius * .35, cy - radius * .4, radius * .08, cx, cy, radius);
  grad.addColorStop(0, card.tier === 'Mythic' ? '#fff2c6' : '#f9e5a1');
  grad.addColorStop(.35, metal); grad.addColorStop(1, '#38495b');
  ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(cx, cy, radius, 0, Math.PI * 2); ctx.fill();
  ctx.shadowBlur = 0; ctx.strokeStyle = foil; ctx.lineWidth = Math.max(2, radius * .08); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = Math.max(1, radius * .025);
  ctx.beginPath(); ctx.arc(cx, cy, radius * .82, -.8, 2.5); ctx.stroke();

  // The suit emblem sits in its own little medallion, below the ticker and clear of all copy.
  ctx.fillStyle = '#172634'; ctx.globalAlpha = .92; ctx.beginPath(); ctx.arc(cx, cy - radius * .32, radius * .3, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
  ctx.fillStyle = suit.color;
  ctx.font = `900 ${Math.round(radius * .48)}px system-ui`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(suit.shape, cx, cy - radius * .31);

  // Friendly coin character features vary by suit: meme grin, diamond golem, hex bot, oracle, gamer.
  const eyeY = cy + radius * .02, eyeGap = radius * .29, eyeR = Math.max(2, radius * .075);
  ctx.fillStyle = '#182432';
  if (card.suit === 'Meme') {
    ctx.beginPath(); ctx.arc(cx - eyeGap, eyeY, eyeR, 0, Math.PI * 2); ctx.arc(cx + eyeGap, eyeY, eyeR, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#452c2c'; ctx.lineWidth = Math.max(2, radius * .07); ctx.beginPath(); ctx.arc(cx, cy + radius * .17, radius * .33, .15, Math.PI - .15); ctx.stroke();
    ctx.strokeStyle = '#fff5d3'; ctx.lineWidth = Math.max(1, radius * .035); ctx.beginPath(); ctx.moveTo(cx - radius * .22, cy + radius * .2); ctx.lineTo(cx + radius * .22, cy + radius * .2); ctx.stroke();
  } else if (card.suit === 'DeFi') {
    ctx.fillStyle = '#182432'; ctx.beginPath(); ctx.arc(cx - eyeGap, eyeY, eyeR, 0, Math.PI * 2); ctx.arc(cx + eyeGap, eyeY, eyeR, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#182432'; ctx.lineWidth = Math.max(2, radius * .065); ctx.beginPath(); ctx.moveTo(cx - radius * .2, cy + radius * .27); ctx.lineTo(cx + radius * .2, cy + radius * .27); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.65)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy + radius * .04, radius * .48, .2, 2.9); ctx.stroke();
  } else if (card.suit === 'AI') {
    ctx.strokeStyle = '#182432'; ctx.lineWidth = Math.max(2, radius * .06);
    ctx.beginPath(); ctx.moveTo(cx - eyeGap, eyeY); ctx.lineTo(cx - eyeGap * .45, eyeY); ctx.moveTo(cx + eyeGap * .45, eyeY); ctx.lineTo(cx + eyeGap, eyeY); ctx.stroke();
    ctx.fillStyle = '#182432'; ctx.fillRect(cx - radius * .18, cy + radius * .24, radius * .36, Math.max(2, radius * .07));
    ctx.fillStyle = '#d9f7ff'; ctx.beginPath(); ctx.arc(cx, cy + radius * .02, radius * .05, 0, Math.PI * 2); ctx.fill();
  } else if (card.suit === 'Gaming') {
    ctx.fillStyle = '#182432'; ctx.beginPath(); ctx.arc(cx - eyeGap, eyeY, eyeR, 0, Math.PI * 2); ctx.arc(cx + eyeGap, eyeY, eyeR, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#182432'; ctx.lineWidth = Math.max(2, radius * .065); ctx.beginPath(); ctx.arc(cx, cy + radius * .17, radius * .22, .15, Math.PI - .15); ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.globalAlpha = .8; ctx.beginPath(); ctx.arc(cx - radius * .48, cy + radius * .48, radius * .1, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
  } else {
    ctx.fillStyle = '#182432'; ctx.beginPath(); ctx.arc(cx - eyeGap, eyeY, eyeR, 0, Math.PI * 2); ctx.arc(cx + eyeGap, eyeY, eyeR, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#182432'; ctx.lineWidth = Math.max(2, radius * .06); ctx.beginPath(); ctx.moveTo(cx - radius * .18, cy + radius * .24); ctx.quadraticCurveTo(cx, cy + radius * .36, cx + radius * .18, cy + radius * .24); ctx.stroke();
  }
  ctx.restore();
}

export function drawCard(ctx, card, x, y, width, height, selected = false, alpha = 1, telegraph = false) {
  const suit = SUITS.find(item => item.name === card.suit) || SUITS[0];
  const compact = height < 145;
  const scale = Math.min(width / 210, height / 190);
  const pad = Math.max(7, 9 * scale);
  const nameSize = Math.max(9, Math.min(15, 13 * scale));
  const tickerSize = Math.max(15, Math.min(27, 23 * scale));
  const tierColor = rarityColors[card.tier] || '#fff';
  const moveColor = card.change >= 0 ? '#8be28b' : '#ff7777';
  const move = `${card.change >= 0 ? '▲ +' : '▼ '}${Math.abs(card.change || 0).toFixed(0)}%`;
  ctx.save(); ctx.globalAlpha = alpha;
  ctx.shadowColor = selected ? '#c3f56b' : telegraph ? '#ff525f' : 'transparent';
  ctx.shadowBlur = selected ? 15 : telegraph ? 16 : 0;
  const bg = ctx.createLinearGradient(x, y, x, y + height); bg.addColorStop(0, '#19344a'); bg.addColorStop(1, '#0b1a29');
  ctx.fillStyle = bg; ctx.strokeStyle = telegraph ? '#ff525f' : selected ? '#c3f56b' : tierColor; ctx.lineWidth = telegraph ? 4 : selected ? 3 : 1.5;
  ctx.beginPath(); ctx.roundRect(x, y, width, height, 11); ctx.fill(); ctx.stroke(); ctx.shadowBlur = 0;
  ctx.save(); ctx.beginPath(); ctx.roundRect(x + 2, y + 2, width - 4, height - 4, 9); ctx.clip();
  if ((rarityRank[card.tier] || 0) >= 2) { ctx.fillStyle = tierColor; ctx.globalAlpha = .07; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + width, y); ctx.lineTo(x + width * .42, y + height); ctx.fill(); ctx.globalAlpha = 1; }
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  const topY = y + Math.max(17, height * .115);
  ctx.fillStyle = tierColor; ctx.font = `900 ${Math.max(8, 9 * scale)}px system-ui`; ctx.fillText(card.tier.toUpperCase(), x + pad, topY);
  // Suit lives in a dedicated corner badge; the ticker starts well to its left.
  const badgeR = Math.max(9, 11 * scale), badgeX = x + width - pad - badgeR, badgeY = y + badgeR + 4;
  ctx.fillStyle = '#0c1b29'; ctx.strokeStyle = suit.color; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(badgeX, badgeY, badgeR, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = suit.color; ctx.font = `900 ${Math.max(11, badgeR * 1.3)}px system-ui`; ctx.fillText(suit.shape, badgeX, badgeY + .5);
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = '#f8fbff'; ctx.font = `1000 ${tickerSize}px system-ui`; ctx.fillText(card.ticker, x + pad, y + Math.max(38, height * .26));
  ctx.fillStyle = '#c8d7e2'; ctx.font = `700 ${nameSize}px system-ui`; ctx.fillText(card.name.length > 19 ? `${card.name.slice(0, 17)}…` : card.name, x + pad, y + Math.max(51, height * .35));

  const footerTop = y + height - (compact ? 42 : 58);
  const artTop = y + (compact ? height * .35 : Math.max(55, height * .38)), artBottom = footerTop - 3;
  const battlePlayer = width === 220 && height === 148;
  const battleOpponent = width === 220 && height === 150;
  const battleMascotRadius = battlePlayer ? 34 : battleOpponent ? 30 : null;
  const artRadius = battleMascotRadius ?? Math.max(15, Math.min((artBottom - artTop) * .47, width * .19));
  // Battle cards keep their copy on the left; this middle bay gives the larger coin room to breathe.
  const artCenterX = battlePlayer || battleOpponent ? x + width * .74 : x + width * .5;
  drawMascot(ctx, card, artCenterX, (artTop + artBottom) * .5, artRadius, suit);
  ctx.strokeStyle = 'rgba(175,205,223,.23)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x + pad, footerTop); ctx.lineTo(x + width - pad, footerTop); ctx.stroke();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  const abilitySize = Math.max(8, Math.min(12, 10.5 * scale));
  ctx.fillStyle = '#ead28b'; ctx.font = `800 ${abilitySize}px system-ui`;
  const abilityText = `${card.ability} • COST $${card.cost}`;
  ctx.fillText(abilityText.length > 25 ? `${abilityText.slice(0, 23)}…` : abilityText, x + pad, y + height - (compact ? 34 : 41));
  ctx.fillStyle = moveColor; ctx.font = `1000 ${Math.max(13, Math.min(compact ? 18 : 22, width * .105))}px system-ui`;
  ctx.fillText(move, x + pad, y + height - (compact ? 17 : 22));
  ctx.textAlign = 'right'; ctx.fillStyle = '#f7fbff'; ctx.font = `800 ${Math.max(8, Math.min(11, 9.5 * scale))}px system-ui`;
  ctx.fillText(`ATK ${card.atk + (card.upgrade || 0) * 4}  •  $${card.price.toFixed(2)}`, x + width - pad, y + height - 5);
  ctx.restore(); ctx.restore();
}
