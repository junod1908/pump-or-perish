import { COINS } from './coins.js';
import { drawCard } from './card-renderer.js';

function panel(ctx, x, y, width, height, fill = '#fffdf5', stroke = '#b9d4c7') {
  ctx.fillStyle = fill; ctx.strokeStyle = stroke; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(x, y, width, height, 22); ctx.fill(); ctx.stroke();
}

function drawBackdrop(ctx, width, height) {
  const sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, '#c5f1e8'); sky.addColorStop(.55, '#8fd8c5'); sky.addColorStop(1, '#5bb99e');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, width, height);
  ctx.globalAlpha = .12; ctx.fillStyle = '#fff';
  for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.ellipse(90 + i * 195, 120 + (i % 2) * 24, 105, 18, 0, 0, Math.PI * 2); ctx.fill(); }
  ctx.globalAlpha = 1;
}

export function drawTitle(ctx, width, height) {
  drawBackdrop(ctx, width, height);
  // Compact title band so the cover itself is a battle table: opponent hand
  // on top, your hand below, every rarity colour on show at once.
  panel(ctx, 70, 18, width - 140, 134, '#f9fff8', '#5da98e');
  ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#153c3b'; ctx.font = '1000 54px system-ui'; ctx.fillText('PUMP OR PERISH', width / 2, 74);
  ctx.fillStyle = '#277553'; ctx.font = '900 20px system-ui'; ctx.fillText('60 COIN CARDS  •  8 BRACKET BOSSES  •  12 MARKET SHOCKS', width / 2, 106);
  ctx.fillStyle = '#405f58'; ctx.font = '800 15px system-ui'; ctx.fillText('Read the ticker. Counter the telegraph.  •  Q LONG  •  W SHORT  •  E HOLD  •  L 3x LEVERAGE', width / 2, 132);
  panel(ctx, 48, 162, width - 96, 532, '#4bb494', '#258a70');
  ctx.fillStyle = '#0f4a3a'; ctx.font = '1000 16px system-ui';
  ctx.fillText('OPPONENT HAND  •  TELEGRAPH WILD / SHORT', width / 2, 186);
  const foe = [[24, 15], [39, -9], [59, 24], [53, -13], [42, 7]];
  foe.forEach(([index, change], i) => drawCard(ctx, { ...COINS[index], change }, 254 + i * 158, 196, 140, 190, false, 1, i === 2));
  // Versus strip: life totals flank the shock banner, nothing overlaps.
  ctx.textAlign = 'left'; ctx.fillStyle = '#0f4a3a'; ctx.font = '1000 15px system-ui';
  ctx.fillText('ETF EDDIE  •  BOSS 81/166', 84, 412);
  ctx.textAlign = 'right'; ctx.fillText('YOU 58/100 HP  •  CAPITAL $71', width - 84, 412);
  ctx.fillStyle = '#b64342'; ctx.beginPath(); ctx.roundRect(width / 2 - 170, 392, 340, 30, 15); ctx.fill();
  ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.font = '1000 15px system-ui';
  ctx.fillText('VS  •  MARKET SHOCK: ETF APPROVAL', width / 2, 412);
  // Your five: one card per tier, grey Common through red Mythic, one per suit.
  const hand = [[0, -8], [21, 18], [38, 9], [49, -6], [56, 21]];
  hand.forEach(([index, change], i) => drawCard(ctx, { ...COINS[index], change }, 145 + i * 202, 432, 182, 248, i === 2));
  ctx.textAlign = 'left';
}

function trophy(ctx, x, y, r = 62) {
  ctx.fillStyle = '#f5c949'; ctx.strokeStyle = '#a97015'; ctx.lineWidth = Math.max(4, r * .11);
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#fff5c9'; ctx.font = `1000 ${Math.round(r * .87)}px system-ui`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('★', x, y + 2);
  ctx.strokeStyle = '#9b651a'; ctx.lineWidth = Math.max(5, r * .16); ctx.beginPath(); ctx.moveTo(x - r * .55, y + r * .85); ctx.lineTo(x - r * .55, y + r * 1.24); ctx.lineTo(x + r * .55, y + r * 1.24); ctx.lineTo(x + r * .55, y + r * .85); ctx.stroke();
}

function crackedCoin(ctx, x, y, r = 62) {
  ctx.fillStyle = '#e77a6e'; ctx.strokeStyle = '#a63837'; ctx.lineWidth = Math.max(4, r * .11);
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#fff0d7'; ctx.lineWidth = Math.max(3, r * .1); ctx.beginPath(); ctx.moveTo(x - r * .11, y - r * .77); ctx.lineTo(x + r * .13, y - r * .23); ctx.lineTo(x - r * .19, y + r * .05); ctx.lineTo(x + r * .24, y + r * .37); ctx.lineTo(x + r * .05, y + r * .79); ctx.stroke();
}

export function drawEnd(ctx, width, height, state, champion = false) {
  drawBackdrop(ctx, width, height);
  panel(ctx, 70, 22, width - 140, 104, '#fbfff8', champion ? '#d2a635' : '#c75a54');
  ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = champion ? '#986209' : '#a33d43'; ctx.font = '1000 46px system-ui'; ctx.fillText(champion ? 'CHAMPION' : 'LIQUIDATED', width / 2, 70);
  ctx.fillStyle = '#294f47'; ctx.font = '900 18px system-ui'; ctx.fillText(champion ? 'YOU BEAT THE MARKET  •  TWO ENDINGS, ONE RUN' : 'THE MARKET GOT YOU  •  TWO ENDINGS, ONE RUN', width / 2, 102);
  // Both endings stay on the recap: the one you earned is lit and badged,
  // the other shows exactly what was at stake. Win and loss, side by side.
  panel(ctx, 70, 140, width - 140, 372, '#4bb494', '#258a70');
  const endings = [
    { x: 92, title: 'CHAMPION', earned: champion, card: COINS[58], fill: '#fff8e2', edge: '#d2a635', ink: '#986209',
      lines: champion ? [`${state.stats.cleared}/8 bosses cleared`, 'The final boss is down.', 'Your hand made the call.']
                      : ['Clear all 8 bracket bosses.', 'Beat the final boss.', 'Take the whole market.'] },
    { x: 648, title: 'LIQUIDATED', earned: !champion, card: COINS[19], fill: '#fdeeea', edge: '#c75a54', ink: '#a33d43',
      lines: !champion ? ['Leverage magnified the loss.', 'Capital gone, hand scattered.', 'Build a new hand, run it back.']
                       : ['Dump past -18% on 3x leverage', 'and the market takes 25 HP.', 'One bad call ends the run.'] },
  ];
  for (const e of endings) {
    ctx.save();
    if (!e.earned) ctx.globalAlpha = .94;
    panel(ctx, e.x, 162, 540, 328, e.fill, e.edge);
    if (e.earned) { ctx.strokeStyle = e.edge; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(e.x, 162, 540, 328, 22); ctx.stroke(); }
    ctx.textAlign = 'left'; ctx.fillStyle = e.ink; ctx.font = '1000 32px system-ui'; ctx.fillText(e.title, e.x + 26, 208);
    const badge = e.earned ? 'YOUR ENDING' : 'THE OTHER ENDING';
    ctx.font = '1000 13px system-ui'; const bw = ctx.measureText(badge).width + 28;
    ctx.fillStyle = e.earned ? e.edge : '#7d948a'; ctx.beginPath(); ctx.roundRect(e.x + 540 - bw - 22, 176, bw, 28, 14); ctx.fill();
    ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.fillText(badge, e.x + 540 - bw / 2 - 22, 195);
    drawCard(ctx, e.card, e.x + 26, 224, 172, 244);
    ctx.textAlign = 'left'; ctx.fillStyle = '#294f47'; ctx.font = '800 17px system-ui';
    e.lines.forEach((line, i) => ctx.fillText(line, e.x + 222, 268 + i * 34));
    if (e.title === 'CHAMPION') trophy(ctx, e.x + 372, 416, 36); else crackedCoin(ctx, e.x + 372, 416, 36);
    ctx.restore();
  }
  panel(ctx, 115, 528, width - 230, 92, '#f9fff8', '#9bc7b4');
  const stats = [['BOSSES', `${state.stats.cleared}/8`], ['BIGGEST PUMP', `${state.stats.biggestPump.toFixed(1)}%`], ['LIQUIDATIONS', `${state.stats.liquidations}`], ['CAPITAL', `$${state.capital}`]];
  stats.forEach(([label, value], i) => {
    const sx = 235 + i * 270; ctx.textAlign = 'center'; ctx.fillStyle = '#627b70'; ctx.font = '800 13px system-ui'; ctx.fillText(label, sx, 560);
    ctx.fillStyle = '#234a3d'; ctx.font = '1000 25px system-ui'; ctx.fillText(value, sx, 600);
  });
  ctx.textAlign = 'center'; ctx.fillStyle = '#285e4d'; ctx.font = '800 16px system-ui'; ctx.fillText('PRESS R OR CLICK RESTART RUN', width / 2, 656);
  ctx.textAlign = 'left';
}
