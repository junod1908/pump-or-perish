import { COINS } from './coins.js';
import { drawCard, INK } from './card-renderer.js';

// Bright panel, dark outline, big radius, hard offset shadow — the v3 UI kit.
export function panel(ctx, x, y, width, height, fill = '#fffdf5', stroke = INK, radius = 22) {
  ctx.beginPath(); ctx.roundRect(x, y + 5, width, height, radius);
  ctx.fillStyle = 'rgba(18,44,52,.32)'; ctx.fill();
  ctx.beginPath(); ctx.roundRect(x, y, width, height, radius);
  ctx.fillStyle = fill; ctx.fill();
  ctx.strokeStyle = stroke; ctx.lineWidth = 2.5; ctx.stroke();
}

// Chevron stage: the table panel recoloured with chevron rows (pack-stage pattern).
export function chevronPanel(ctx, x, y, width, height, base = '#1f9d78', chev = '#27b086', radius = 24) {
  ctx.beginPath(); ctx.roundRect(x, y + 5, width, height, radius);
  ctx.fillStyle = 'rgba(18,44,52,.35)'; ctx.fill();
  ctx.save();
  ctx.beginPath(); ctx.roundRect(x, y, width, height, radius); ctx.clip();
  ctx.fillStyle = base; ctx.fillRect(x, y, width, height);
  ctx.globalAlpha = .45; ctx.strokeStyle = chev; ctx.lineWidth = 13; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  for (let row = 0; row < Math.ceil(height / 64) + 1; row++) {
    const cy = y + 26 + row * 64;
    for (let col = -1; col < Math.ceil(width / 92) + 1; col++) {
      const cx = x + col * 92 + (row % 2 ? 46 : 0);
      ctx.beginPath();
      ctx.moveTo(cx - 26, cy - 20); ctx.lineTo(cx + 8, cy); ctx.lineTo(cx - 26, cy + 20);
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
  ctx.restore();
  ctx.beginPath(); ctx.roundRect(x, y, width, height, radius);
  ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke();
}

function drawBackdrop(ctx, width, height) {
  const sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, '#c9f2e4'); sky.addColorStop(.55, '#8fd8c5'); sky.addColorStop(1, '#5bb99e');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, width, height);
  ctx.globalAlpha = .1; ctx.fillStyle = '#fff';
  for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.ellipse(90 + i * 195, 110 + (i % 2) * 26, 105, 17, 0, 0, Math.PI * 2); ctx.fill(); }
  ctx.globalAlpha = 1;
}

export function drawTitle(ctx, width, height) {
  drawBackdrop(ctx, width, height);
  // Compact title band so the cover itself is a battle table: opponent hand
  // on top, your hand below, every frame colour on show at once.
  panel(ctx, 70, 14, width - 140, 122);
  ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#7fc9a8'; ctx.font = '1000 54px system-ui';
  ctx.fillText('PUMP OR PERISH', width / 2, 66);
  ctx.fillStyle = '#143c38'; ctx.fillText('PUMP OR PERISH', width / 2, 62);
  ctx.fillStyle = '#1e7a4e'; ctx.font = '1000 20px system-ui';
  ctx.fillText('60 COIN CARDS  •  8 BRACKET BOSSES  •  12 MARKET SHOCKS', width / 2, 94);
  ctx.fillStyle = '#405f58'; ctx.font = '800 15px system-ui';
  ctx.fillText('Read the ticker. Counter the telegraph.  •  Q LONG  •  W SHORT  •  E HOLD  •  L 3x LEVERAGE', width / 2, 120);
  chevronPanel(ctx, 48, 148, width - 96, 552);
  ctx.fillStyle = '#0c4234'; ctx.font = '1000 16px system-ui';
  ctx.fillText('OPPONENT HAND  •  TELEGRAPH WILD / SHORT', width / 2, 174);
  // 5:7 portrait cards throughout.
  const foe = [[24, 15], [39, -9], [59, 24], [53, -13], [42, 7]];
  foe.forEach(([index, change], i) => drawCard(ctx, { ...COINS[index], change }, 280 + i * 148, 188, 128, 179, false, 1, i === 2));
  // Versus strip: life totals flank the shock banner, nothing overlaps.
  ctx.textAlign = 'left'; ctx.fillStyle = '#0c4234'; ctx.font = '1000 15px system-ui';
  ctx.fillText('ETF EDDIE  •  BOSS 81/166', 84, 394);
  ctx.textAlign = 'right'; ctx.fillText('YOU 58/100 HP  •  CAPITAL $71', width - 84, 394);
  ctx.beginPath(); ctx.roundRect(width / 2 - 170, 377, 340, 30, 15);
  ctx.fillStyle = 'rgba(18,44,52,.4)'; ctx.fill();
  ctx.beginPath(); ctx.roundRect(width / 2 - 170, 374, 340, 30, 15);
  ctx.fillStyle = '#c93b36'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.font = '1000 15px system-ui';
  ctx.fillText('VS  •  MARKET SHOCK: ETF APPROVAL', width / 2, 394);
  // Your five: one card per tier, slate Common through red Mythic, one per suit.
  const hand = [[0, -8], [21, 18], [38, 9], [49, -6], [56, 21]];
  hand.forEach(([index, change], i) => drawCard(ctx, { ...COINS[index], change }, 174 + i * 190, 416, 172, 241, i === 2));
  ctx.fillStyle = '#0c4234'; ctx.font = '1000 14px system-ui';
  ctx.fillText('YOUR HAND OF 5  •  POWER + MOVE ON EVERY CARD', width / 2, 684);
  ctx.textAlign = 'left';
}

function trophy(ctx, x, y, r = 62) {
  ctx.fillStyle = '#f5c949'; ctx.strokeStyle = INK; ctx.lineWidth = Math.max(3, r * .09);
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#fff5c9'; ctx.font = `1000 ${Math.round(r * .87)}px system-ui`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('★', x, y + 2);
  ctx.strokeStyle = INK; ctx.lineWidth = Math.max(4, r * .13); ctx.beginPath(); ctx.moveTo(x - r * .55, y + r * .85); ctx.lineTo(x - r * .55, y + r * 1.24); ctx.lineTo(x + r * .55, y + r * 1.24); ctx.lineTo(x + r * .55, y + r * .85); ctx.stroke();
}

function crackedCoin(ctx, x, y, r = 62) {
  ctx.fillStyle = '#e77a6e'; ctx.strokeStyle = INK; ctx.lineWidth = Math.max(3, r * .09);
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#fff0d7'; ctx.lineWidth = Math.max(3, r * .1); ctx.beginPath(); ctx.moveTo(x - r * .11, y - r * .77); ctx.lineTo(x + r * .13, y - r * .23); ctx.lineTo(x - r * .19, y + r * .05); ctx.lineTo(x + r * .24, y + r * .37); ctx.lineTo(x + r * .05, y + r * .79); ctx.stroke();
}

export function drawEnd(ctx, width, height, state, champion = false) {
  drawBackdrop(ctx, width, height);
  panel(ctx, 70, 20, width - 140, 100);
  ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = champion ? '#d9b84a' : '#e08a84'; ctx.font = '1000 46px system-ui';
  ctx.fillText(champion ? 'CHAMPION' : 'LIQUIDATED', width / 2, 72);
  ctx.fillStyle = champion ? '#8a5c06' : '#a33d43';
  ctx.fillText(champion ? 'CHAMPION' : 'LIQUIDATED', width / 2, 68);
  ctx.fillStyle = '#294f47'; ctx.font = '900 18px system-ui';
  ctx.fillText(champion ? 'YOU BEAT THE MARKET  •  TWO ENDINGS, ONE RUN' : 'THE MARKET GOT YOU  •  TWO ENDINGS, ONE RUN', width / 2, 100);
  // Both endings stay on the recap: the one you earned is lit and badged,
  // the other shows exactly what was at stake. Win and loss, side by side.
  chevronPanel(ctx, 70, 132, width - 140, 380);
  const endings = [
    { x: 92, title: 'CHAMPION', earned: champion, card: COINS[58], fill: '#fff8e2', edge: '#c9930a', ink: '#8a5c06',
      lines: champion ? [`${state.stats.cleared}/8 bosses cleared`, 'The final boss is down.', 'Your hand made the call.']
                      : ['Clear all 8 bracket bosses.', 'Beat the final boss.', 'Take the whole market.'] },
    { x: 648, title: 'LIQUIDATED', earned: !champion, card: COINS[19], fill: '#fdeeea', edge: '#c75a54', ink: '#a33d43',
      lines: !champion ? ['Leverage magnified the loss.', 'Capital gone, hand scattered.', 'Build a new hand, run it back.']
                       : ['Dump past -18% on 3x leverage', 'and the market takes 25 HP.', 'One bad call ends the run.'] },
  ];
  for (const e of endings) {
    ctx.save();
    if (!e.earned) ctx.globalAlpha = .95;
    panel(ctx, e.x, 152, 540, 340, e.fill, e.edge);
    if (e.earned) { ctx.strokeStyle = e.edge; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(e.x, 152, 540, 340, 22); ctx.stroke(); }
    ctx.textAlign = 'left'; ctx.fillStyle = e.ink; ctx.font = '1000 32px system-ui'; ctx.fillText(e.title, e.x + 26, 198);
    const badge = e.earned ? 'YOUR ENDING' : 'THE OTHER ENDING';
    ctx.font = '1000 13px system-ui'; const bw = ctx.measureText(badge).width + 28;
    ctx.beginPath(); ctx.roundRect(e.x + 540 - bw - 22, 169, bw, 28, 14);
    ctx.fillStyle = 'rgba(18,44,52,.35)'; ctx.fill();
    ctx.beginPath(); ctx.roundRect(e.x + 540 - bw - 22, 166, bw, 28, 14);
    ctx.fillStyle = e.earned ? e.edge : '#7d948a'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.fillText(badge, e.x + 540 - bw / 2 - 22, 185);
    drawCard(ctx, e.card, e.x + 26, 218, 170, 238);
    ctx.textAlign = 'left'; ctx.fillStyle = '#294f47'; ctx.font = '800 17px system-ui';
    e.lines.forEach((line, i) => ctx.fillText(line, e.x + 222, 262 + i * 34));
    if (e.title === 'CHAMPION') trophy(ctx, e.x + 372, 422, 36); else crackedCoin(ctx, e.x + 372, 422, 36);
    ctx.restore();
  }
  panel(ctx, 115, 524, width - 230, 92);
  const stats = [['BOSSES', `${state.stats.cleared}/8`], ['BIGGEST PUMP', `${state.stats.biggestPump.toFixed(1)}%`], ['LIQUIDATIONS', `${state.stats.liquidations}`], ['CAPITAL', `$${state.capital}`]];
  stats.forEach(([label, value], i) => {
    const sx = 235 + i * 270; ctx.textAlign = 'center'; ctx.fillStyle = '#627b70'; ctx.font = '800 13px system-ui'; ctx.fillText(label, sx, 556);
    ctx.fillStyle = '#234a3d'; ctx.font = '1000 25px system-ui'; ctx.fillText(value, sx, 596);
  });
  ctx.textAlign = 'center'; ctx.fillStyle = '#1e5c47'; ctx.font = '1000 16px system-ui'; ctx.fillText('PRESS R OR CLICK RESTART RUN', width / 2, 648);
  ctx.textAlign = 'left';
}
