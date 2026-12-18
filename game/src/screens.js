function coin(ctx, x, y, r, color, letter) {
  const g = ctx.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r); g.addColorStop(0,'#fff2b5'); g.addColorStop(.35,color); g.addColorStop(1,'#583f19');
  ctx.fillStyle=g; ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fill();
  ctx.strokeStyle='#ffe39a'; ctx.lineWidth=Math.max(3,r*.09); ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,.55)'; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(x,y,r*.78,-.8,2.2); ctx.stroke();
  ctx.fillStyle='#332915'; ctx.font=`1000 ${r*.9}px system-ui`; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(letter,x,y+2);
}

export function drawTitle(ctx, width, height) {
  ctx.fillStyle = '#081522'; ctx.fillRect(0, 0, width, height);
  const glow=ctx.createRadialGradient(width/2,210,20,width/2,260,620); glow.addColorStop(0,'rgba(79,153,181,.24)'); glow.addColorStop(1,'rgba(4,12,22,0)'); ctx.fillStyle=glow; ctx.fillRect(0,0,width,height);
  ctx.save(); ctx.translate(width/2,475); ctx.globalAlpha=.11; ctx.strokeStyle='#63d5ff'; ctx.lineWidth=3; ctx.beginPath(); ctx.arc(0,0,310,0,Math.PI*2); ctx.stroke(); ctx.beginPath(); ctx.arc(0,0,270,0,Math.PI*2); ctx.stroke(); ctx.restore();
  ctx.textAlign = 'center'; ctx.textBaseline='alphabetic';
  ctx.fillStyle = '#f6fbff'; ctx.shadowColor='#71dcff'; ctx.shadowBlur=22; ctx.font = '1000 88px system-ui'; ctx.fillText('PUMP OR PERISH', width / 2, 114); ctx.shadowBlur=0;
  ctx.fillStyle = '#9dec69'; ctx.font = '900 23px system-ui'; ctx.fillText('60 COIN CARDS  •  8 BRACKET BOSSES  •  12 MARKET SHOCKS', width / 2, 158);
  ctx.fillStyle = '#d3e0e8'; ctx.font = '700 17px system-ui'; ctx.fillText('LEVERAGE  •  RUG PULLS  •  PACK OPENINGS', width / 2, 190);
  ctx.font = '700 20px system-ui'; ctx.fillText('Read the ticker. Counter the telegraph. Survive the leverage.', width / 2, 228);
  ctx.font = '700 16px system-ui'; ctx.fillStyle='#b7c9d7'; ctx.fillText('Pick a coin  •  Q LONG  •  W SHORT  •  E HOLD  •  L 3x LEVERAGE', width / 2, 256);
  ctx.textAlign = 'left';
}

function trophy(ctx,x,y) {
  coin(ctx,x,y,63,'#ffd166','P');
  ctx.strokeStyle='#ffdf80'; ctx.lineWidth=11; ctx.beginPath(); ctx.moveTo(x-38,y+48); ctx.lineTo(x-38,y+74); ctx.lineTo(x+38,y+74); ctx.lineTo(x+38,y+48); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x-54,y-24); ctx.quadraticCurveTo(x-96,y-10,x-54,y+25); ctx.moveTo(x+54,y-24); ctx.quadraticCurveTo(x+96,y-10,x+54,y+25); ctx.stroke();
}

function crackedCoin(ctx,x,y) {
  ctx.fillStyle='#752d3a'; ctx.beginPath(); ctx.arc(x,y,57,0,Math.PI*2); ctx.fill(); ctx.strokeStyle='#ff7681'; ctx.lineWidth=5; ctx.stroke();
  ctx.strokeStyle='#ffb2ae'; ctx.lineWidth=5; ctx.beginPath(); ctx.moveTo(x-6,y-47); ctx.lineTo(x+9,y-14); ctx.lineTo(x-12,y+2); ctx.lineTo(x+14,y+22); ctx.lineTo(x+2,y+51); ctx.stroke();
  ctx.fillStyle='#ffd5c9'; ctx.font='1000 26px system-ui'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText('−$',x,y+1);
}

export function drawEnd(ctx, width, height, state, champion = false) {
  ctx.fillStyle='#081522'; ctx.fillRect(0,0,width,height);
  const glow=ctx.createRadialGradient(width/2,315,20,width/2,330,660); glow.addColorStop(0,champion?'rgba(255,190,66,.21)':'rgba(255,71,96,.19)'); glow.addColorStop(1,'rgba(4,12,22,0)'); ctx.fillStyle=glow; ctx.fillRect(0,0,width,height);
  // Frozen confetti and coin rays make the recap feel like a completed run, even in staged shots.
  for(let i=0;i<42;i++){const a=i*2.399,rr=120+(i*47%360),px=width/2+Math.cos(a)*rr,py=310+Math.sin(a)*rr*.55;ctx.save();ctx.translate(px,py);ctx.rotate(a);ctx.fillStyle=['#ffd166','#8be28b','#58d6ff','#ff6f91'][i%4];ctx.globalAlpha=.75;ctx.fillRect(-3,-8,6,16);ctx.restore();}
  ctx.textAlign='center'; ctx.textBaseline='alphabetic'; ctx.fillStyle=champion?'#ffd166':'#ff7180'; ctx.shadowColor=ctx.fillStyle; ctx.shadowBlur=24; ctx.font='1000 68px system-ui'; ctx.fillText(champion?'CHAMPION':'LIQUIDATED',width/2,94); ctx.shadowBlur=0;
  ctx.fillStyle='#f7fbff'; ctx.font='900 25px system-ui'; ctx.fillText(champion?'YOU BEAT THE MARKET':'THE MARKET GOT YOU',width/2,132);
  ctx.fillStyle='#9dec69'; ctx.font='800 17px system-ui'; ctx.fillText(`BRACKET COMPLETE  •  ${state.stats.cleared}/8 BOSSES`,width/2,166);
  const panels=[{x:70,title:'CHAMPION',sub:'MARKET CONQUEROR',color:'#ffd166'},{x:670,title:'LIQUIDATED',sub:'THE COST OF LEVERAGE',color:'#ff7180'}];
  panels.forEach((p,i)=>{ctx.fillStyle=i?'rgba(81,28,42,.8)':'rgba(48,42,25,.84)';ctx.strokeStyle=p.color;ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(p.x,190,540,330,20);ctx.fill();ctx.stroke();ctx.textAlign='left';ctx.fillStyle=p.color;ctx.font='1000 24px system-ui';ctx.fillText(p.title,p.x+28,229);ctx.fillStyle='#b9c9d5';ctx.font='800 13px system-ui';ctx.fillText(p.sub,p.x+29,252);});
  trophy(ctx,335,350); crackedCoin(ctx,935,350);
  ctx.textAlign='center';ctx.fillStyle='#eff6fb';ctx.font='800 15px system-ui';ctx.fillText('8 named bosses  •  5 coin suits  •  12 market shocks',340,449);ctx.fillText('Cracked coin  •  red liquidation stamp  •  run ends',940,449);
  ctx.fillStyle='#112638';ctx.strokeStyle='#668195';ctx.lineWidth=1.5;ctx.beginPath();ctx.roundRect(150,548,980,92,16);ctx.fill();ctx.stroke();
  const stats=[['BOSSES',`${state.stats.cleared}/8`],['BIGGEST PUMP',`${state.stats.biggestPump.toFixed(1)}%`],['LIQUIDATIONS',`${state.stats.liquidations}`],['CAPITAL',`$${state.capital}`]];
  stats.forEach((item,i)=>{const sx=272+i*245;ctx.textAlign='center';ctx.fillStyle='#91aabd';ctx.font='800 13px system-ui';ctx.fillText(item[0],sx,579);ctx.fillStyle=i===1?'#8be28b':'#f7fbff';ctx.font='1000 25px system-ui';ctx.fillText(item[1],sx,616);});
  ctx.fillStyle='#d4e1e8';ctx.font='700 17px system-ui';ctx.fillText('PRESS R OR CLICK RESTART RUN',width/2,682);
  ctx.textAlign='left';
}
