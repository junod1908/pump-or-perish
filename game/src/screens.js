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
  panel(ctx, 70, 28, width - 140, 286, '#f9fff8', '#5da98e');
  ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#153c3b'; ctx.font = '1000 72px system-ui'; ctx.fillText('PUMP OR PERISH', width / 2, 110);
  ctx.fillStyle = '#277553'; ctx.font = '900 22px system-ui'; ctx.fillText('60 COIN CARDS  •  8 BRACKET BOSSES  •  12 MARKET SHOCKS', width / 2, 151);
  ctx.fillStyle = '#405f58'; ctx.font = '800 17px system-ui'; ctx.fillText('LEVERAGE  •  RUG PULLS  •  PACK OPENINGS', width / 2, 183);
  ctx.fillStyle = '#244a43'; ctx.font = '700 19px system-ui'; ctx.fillText('Read the ticker. Counter the telegraph. Survive the leverage.', width / 2, 225);
  ctx.fillStyle = '#58736a'; ctx.font = '700 15px system-ui'; ctx.fillText('Choose a coin  •  Q LONG  •  W SHORT  •  E HOLD  •  L 3x LEVERAGE', width / 2, 260);
  panel(ctx, 64, 334, width - 128, 340, '#4bb494', '#258a70');
  ctx.fillStyle = '#17634f'; ctx.font = '1000 18px system-ui'; ctx.fillText('THE MARKET TABLE  •  BUILD YOUR FIVE CARD HAND', width / 2, 362);
  const w = 174, h = 244, gap = 38, start = (width - (5 * w + 4 * gap)) / 2;
  COINS.slice(0, 5).forEach((card, i) => drawCard(ctx, card, start + i * (w + gap), 385, w, h));
  ctx.textAlign = 'left';
}

function trophy(ctx, x, y) {
  ctx.fillStyle = '#f5c949'; ctx.strokeStyle = '#a97015'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(x, y, 62, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#fff5c9'; ctx.font = '1000 54px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('★', x, y + 2);
  ctx.strokeStyle = '#9b651a'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(x - 34, y + 53); ctx.lineTo(x - 34, y + 77); ctx.lineTo(x + 34, y + 77); ctx.lineTo(x + 34, y + 53); ctx.stroke();
}

function crackedCoin(ctx, x, y) {
  ctx.fillStyle = '#e77a6e'; ctx.strokeStyle = '#a63837'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(x, y, 62, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#fff0d7'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x - 7, y - 48); ctx.lineTo(x + 8, y - 14); ctx.lineTo(x - 12, y + 3); ctx.lineTo(x + 15, y + 23); ctx.lineTo(x + 3, y + 49); ctx.stroke();
}

export function drawEnd(ctx, width, height, state, champion = false) {
  drawBackdrop(ctx, width, height);
  panel(ctx, 70, 26, width - 140, 130, '#fbfff8', champion ? '#d2a635' : '#c75a54');
  ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = champion ? '#986209' : '#a33d43'; ctx.font = '1000 58px system-ui'; ctx.fillText(champion ? 'CHAMPION' : 'LIQUIDATED', width / 2, 91);
  ctx.fillStyle = '#294f47'; ctx.font = '900 21px system-ui'; ctx.fillText(champion ? 'YOU BEAT THE MARKET' : 'THE MARKET GOT YOU', width / 2, 128);
  panel(ctx, 70, 177, width - 140, 336, '#4bb494', '#258a70');
  const x = 113;
  drawCard(ctx, COINS[champion ? 58 : 19], x, 216, 186, 260);
  ctx.textAlign = 'left'; ctx.fillStyle = champion ? '#fff4c5' : '#fff0e8';
  ctx.font = '1000 31px system-ui'; ctx.fillText(champion ? 'BRACKET COMPLETE' : 'RUN ENDED', 355, 258);
  ctx.fillStyle = '#f5fff9'; ctx.font = '800 18px system-ui';
  ctx.fillText(`${state.stats.cleared}/8 bosses cleared`, 355, 302);
  ctx.fillText('5 suits  •  60 coin cards  •  12 market shocks', 355, 338);
  ctx.fillText(champion ? 'The final boss is down. Your hand made the call.' : 'Leverage magnified the loss. Build a new hand and try again.', 355, 376);
  champion ? trophy(ctx, 1045, 348) : crackedCoin(ctx, 1045, 348);
  panel(ctx, 115, 548, width - 230, 104, '#f9fff8', '#9bc7b4');
  const stats = [['BOSSES', `${state.stats.cleared}/8`], ['BIGGEST PUMP', `${state.stats.biggestPump.toFixed(1)}%`], ['LIQUIDATIONS', `${state.stats.liquidations}`], ['CAPITAL', `$${state.capital}`]];
  stats.forEach(([label, value], i) => {
    const sx = 235 + i * 270; ctx.textAlign = 'center'; ctx.fillStyle = '#627b70'; ctx.font = '800 13px system-ui'; ctx.fillText(label, sx, 581);
    ctx.fillStyle = '#234a3d'; ctx.font = '1000 25px system-ui'; ctx.fillText(value, sx, 622);
  });
  ctx.textAlign = 'center'; ctx.fillStyle = '#285e4d'; ctx.font = '800 16px system-ui'; ctx.fillText('PRESS R OR CLICK RESTART RUN', width / 2, 690);
  ctx.textAlign = 'left';
}
