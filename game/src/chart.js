export function drawChart(ctx, x, y, width, height, card, turn) {
  ctx.save();
  const bg = ctx.createLinearGradient(x, y, x, y + height); bg.addColorStop(0, '#102538'); bg.addColorStop(1, '#081522');
  ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(x, y, width, height, 14); ctx.fill();
  ctx.strokeStyle = '#456178'; ctx.lineWidth = 1.5; ctx.stroke();
  const plotTop = y + 43, plotBottom = y + height - 27, left = x + 18, right = x + width - 15;
  for (let i = 0; i < 4; i++) {
    const gy = plotTop + i * (plotBottom - plotTop) / 3;
    ctx.strokeStyle = 'rgba(174,207,223,.18)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(left, gy); ctx.lineTo(right, gy); ctx.stroke();
  }
  for (let i = 0; i < 7; i++) {
    const gx = left + i * (right - left) / 6;
    ctx.strokeStyle = 'rgba(174,207,223,.1)'; ctx.beginPath(); ctx.moveTo(gx, plotTop); ctx.lineTo(gx, plotBottom); ctx.stroke();
  }
  const values = (card.spark || []).slice(-8);
  while (values.length < 8) values.unshift(0);
  values[values.length - 1] = card.change || 0;
  const max = Math.max(12, ...values.map(v => Math.abs(v))) * 1.18;
  const mid = (plotTop + plotBottom) / 2;
  values.forEach((value, i) => {
    const px = left + i * (right - left) / 7;
    const prior = i ? values[i - 1] : value - (value >= 0 ? 4 : -4);
    const rising = value >= prior;
    const color = rising ? '#70e38a' : '#ff6575';
    const candleW = Math.max(7, Math.min(13, width / 34));
    const plotHeight = plotBottom - plotTop;
    const closeY = mid - value / max * plotHeight * .44;
    const bodyH = Math.max(7, Math.abs(value) / max * plotHeight * 1.35);
    const bodyTop = rising ? closeY : closeY - bodyH;
    const bodyBottom = rising ? closeY + bodyH : closeY;
    const wick = 6 + (i % 3) * 3;
    ctx.strokeStyle = color; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(px, Math.max(plotTop, bodyTop - wick)); ctx.lineTo(px, Math.min(plotBottom, bodyBottom + wick)); ctx.stroke();
    ctx.fillStyle = color;
    ctx.fillRect(px - candleW / 2, Math.max(plotTop, bodyTop), candleW, Math.max(7, Math.min(plotBottom - plotTop, bodyBottom - bodyTop)));
  });
  const pumping = card.change >= 0, color = pumping ? '#8be28b' : '#ff7777';
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = color; ctx.font = '1000 27px system-ui';
  ctx.fillText(`${pumping ? '↗' : '↘'} ${pumping ? '+' : '−'}${Math.abs(card.change || 0).toFixed(0)}%`, x + 16, y + 31);
  ctx.textAlign = 'right'; ctx.fillStyle = '#d5e2eb'; ctx.font = '800 12px system-ui';
  ctx.fillText(`${card.ticker}  •  MARKET TURN ${turn}`, x + width - 14, y + height - 8);
  ctx.restore();
}
