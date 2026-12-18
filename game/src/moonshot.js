// Applies the Moonshot x5 multiplier and draws its visible three-card chain.
import { SUITS } from './coins.js';

export const MOONSHOT_MULTIPLIER = 5;

export function applyMoonshot(damage, triggered) {
  return triggered ? Math.round(damage * MOONSHOT_MULTIPLIER) : damage;
}

export function drawMoonshotChain(ctx, x, y, history = [], width = 220) {
  const suits = history.slice(-3);
  const gap = width / 2;
  const active = suits.length === 3 && suits.every(suit => suit === suits[0]);
  ctx.save();
  ctx.strokeStyle = active ? '#fff05a' : '#70a995';
  ctx.lineWidth = active ? 7 : 4;
  ctx.shadowColor = active ? '#fff05a' : 'transparent';
  ctx.shadowBlur = active ? 16 : 0;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + width, y); ctx.stroke();
  suits.forEach((name, index) => {
    const suit = SUITS.find(item => item.name === name) || SUITS[0];
    const px = x + index * gap;
    ctx.beginPath(); ctx.arc(px, y, 20, 0, Math.PI * 2);
    ctx.fillStyle = suit.color; ctx.fill(); ctx.strokeStyle = '#17313b'; ctx.lineWidth = 3; ctx.stroke();
    ctx.shadowBlur = 0; ctx.fillStyle = '#17313b'; ctx.font = '1000 22px system-ui';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(suit.shape, px, y + 1);
  });
  ctx.restore();
  return active;
}
