export function text(ctx, value, x, y, size = 18, color = '#f7fbff', weight = 800) {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px system-ui`;
  ctx.fillText(value, x, y);
}

export function bar(ctx, x, y, width, height, value, max, color) {
  ctx.fillStyle = '#263746';
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, 8);
  ctx.fill();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, width * Math.max(0, value / max), height, 8);
  ctx.fill();
  ctx.strokeStyle = '#c8d7df';
  ctx.lineWidth = 1;
  ctx.stroke();
}
