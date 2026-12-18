import { COINS, SUITS } from './coins.js';
import { BOSSES } from './opponents.js';
import { SHOCKS } from './market.js';
import { drawCard, INK } from './card-renderer.js';
import { drawCoinMascot } from './coin-mascots.js';
import { drawMoonshotChain } from './moonshot.js';

export function panel(ctx,x,y,width,height,fill='#fffdf5',stroke='#17313b',radius=22){ctx.beginPath();ctx.roundRect(x,y+6,width,height,radius);ctx.fillStyle='rgba(0,0,0,.45)';ctx.fill();ctx.beginPath();ctx.roundRect(x,y,width,height,radius);ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=stroke;ctx.lineWidth=2.5;ctx.stroke();}
export function chevronPanel(ctx,x,y,width,height,base='#9fdcc0',chev='#7fc7a8',radius=24){ctx.beginPath();ctx.roundRect(x,y+6,width,height,radius);ctx.fillStyle='rgba(0,0,0,.45)';ctx.fill();ctx.save();ctx.beginPath();ctx.roundRect(x,y,width,height,radius);ctx.clip();ctx.fillStyle=base;ctx.fillRect(x,y,width,height);ctx.globalAlpha=.5;ctx.strokeStyle=chev;ctx.lineWidth=12;ctx.lineJoin='round';for(let row=0;row<Math.ceil(height/64)+1;row++){const cy=y+26+row*64;for(let col=-1;col<Math.ceil(width/92)+1;col++){const cx=x+col*92+(row%2?46:0);ctx.beginPath();ctx.moveTo(cx-26,cy-20);ctx.lineTo(cx+8,cy);ctx.lineTo(cx-26,cy+20);ctx.stroke();}}ctx.restore();ctx.beginPath();ctx.roundRect(x,y,width,height,radius);ctx.strokeStyle='#17313b';ctx.lineWidth=2.5;ctx.stroke();}
function drawBackdrop(ctx,w,h){const g=ctx.createLinearGradient(0,0,0,h);g.addColorStop(0,'#71c9ac');g.addColorStop(.55,'#93dcc0');g.addColorStop(1,'#63bd97');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);ctx.globalAlpha=.16;ctx.strokeStyle='#2ec4b6';ctx.lineWidth=2;for(let x=45;x<w;x+=160){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+100,h);ctx.stroke();}ctx.globalAlpha=1;}
function titleLine(ctx,label,y,size,color){ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`1000 ${size}px system-ui`;ctx.fillStyle=color;ctx.fillText(label,640,y,1190);}
function hpBar(ctx,x,y,width,value,max,color){ctx.fillStyle=INK;ctx.beginPath();ctx.roundRect(x,y,width,24,12);ctx.fill();ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x+3,y+3,(width-6)*Math.max(0,value/max),18,9);ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=2;ctx.stroke();}
function miniHandCard(ctx,card,x,y,w,h){
  const suit=SUITS.find(entry=>entry.name===card.suit)||SUITS[0];
  ctx.beginPath();ctx.roundRect(x,y+3,w,h,12);ctx.fillStyle='rgba(23,49,59,.45)';ctx.fill();
  ctx.beginPath();ctx.roundRect(x,y,w,h,12);ctx.fillStyle=suit.color;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.stroke();
  drawCoinMascot(ctx,card.ticker,x+31,y+h/2,19);
  ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillStyle=INK;ctx.font='1000 19px system-ui';ctx.fillText(card.ticker,x+58,y+16,w-92);
  ctx.font='800 11px system-ui';ctx.fillText(card.name,x+58,y+30,w-92);
  ctx.font='1000 17px system-ui';ctx.fillText(`POWER ${card.atk}`,x+58,y+48,92);
  ctx.textAlign='right';ctx.fillStyle=card.change>=0?'#087b43':'#b91c1c';ctx.font='1000 18px system-ui';ctx.fillText(`${card.change>=0?'▲ +':'▼ '}${Math.abs(card.change)}%`,x+w-12,y+48,88);
  ctx.textAlign='left';ctx.textBaseline='alphabetic';
}
export function drawTitle(ctx,w,h){
  drawBackdrop(ctx,w,h);
  panel(ctx,22,8,w-44,108,'#fffdf5','#17313b');
  titleLine(ctx,'Pump or Perish:',37,35,'#92400e');
  titleLine(ctx,'240 Coin Cards, 24 Bosses, 36 Shocks,',73,24,'#173b35');
  titleLine(ctx,'Moonshot Chains & Pump Combos',100,23,'#173b35');
  panel(ctx,28,126,455,74,'#e8fff2','#17313b',18);
  ctx.textAlign='left';ctx.textBaseline='alphabetic';ctx.fillStyle='#173b35';ctx.font='1000 22px system-ui';ctx.fillText('YOU  •  58 / 100 HP',48,155);hpBar(ctx,48,165,410,58,100,'#35d58a');
  panel(ctx,797,126,455,74,'#fff0e8','#17313b',18);
  ctx.textAlign='right';ctx.fillStyle='#8f2632';ctx.font='1000 22px system-ui';ctx.fillText('ETF EDDIE  •  BOSS 7 / 24',1232,155);hpBar(ctx,822,165,410,81,166,'#f05d66');
  // The tell has its own open row above the impact. It never sits under either card.
  panel(ctx,338,207,604,46,'#fff05a','#17313b',18);
  titleLine(ctx,'BOSS TELL  •  LONG  •  DEFI  ⬡',231,23,'#17313b');
  chevronPanel(ctx,35,264,1210,276,'#9fdcc0','#7fc7a8',24);
  ctx.save();ctx.translate(390,403);ctx.rotate(-.075);drawCard(ctx,{...COINS[102],change:21},-111,-137,222,274,false);ctx.restore();
  ctx.save();ctx.translate(890,403);ctx.rotate(.075);drawCard(ctx,{...COINS[95],change:24},-111,-137,222,274,true,1,true);ctx.restore();
  // The impact badge sits in the open clash lane without hiding either card's values.
  panel(ctx,515,358,250,82,'#fff05a','#17313b',26);ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#a51d2d';ctx.font='1000 66px system-ui';ctx.fillText('−87',640,400);
  ctx.textBaseline='alphabetic';ctx.textAlign='left';
  // Small readable hand strip, then outcome chips, with no copy behind the cards.
  panel(ctx,24,552,1232,94,'#fffdf5','#17313b',20);
  ctx.fillStyle='#173b35';ctx.font='1000 13px system-ui';ctx.fillText('YOUR HAND OF 5',42,570);
  const hand=[[4,-8],[27,18],[56,9],[67,-6],[89,13]];hand.forEach(([i,c],k)=>miniHandCard(ctx,{...COINS[i],change:c},40+k*240,576,232,62));
  panel(ctx,30,657,584,48,'#bbf7d0','#17313b',19);ctx.textAlign='center';ctx.fillStyle='#14532d';ctx.font='1000 23px system-ui';ctx.fillText('★  WIN  •  CLEAR ALL 24 BOSSES',322,689);
  panel(ctx,666,657,584,48,'#fecdd3','#17313b',19);ctx.fillStyle='#9f1239';ctx.fillText('✕  LOSS  •  LEVERAGE LIQUIDATION',958,689);ctx.textAlign='left';
}
export function drawPackScale(ctx,state){
  drawBackdrop(ctx,1280,720);
  panel(ctx,22,7,1236,74,'#fffdf5','#17313b',20);titleLine(ctx,'THE ORIGINAL PARODY COLLECTION',43,31,'#173b35');titleLine(ctx,'MASCOTS • SUITS • ABILITIES',68,17,'#92400e');
  panel(ctx,24,89,1232,346,'#fffdf5','#17313b',20);
  panel(ctx,42,98,294,46,'#fff05a','#17313b',17);ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#17313b';ctx.font='1000 28px system-ui';ctx.fillText('240 COIN CARDS',189,121);
  // 20 columns x 12 rows: one original mascot per unique catalogue card.
  COINS.forEach((coin,i)=>{const col=i%20,row=Math.floor(i/20),cx=57+col*60.8,cy=167+row*21.5;const suit=SUITS.find(item=>item.name===coin.suit)||SUITS[0];ctx.beginPath();ctx.arc(cx,cy,10.2,0,Math.PI*2);ctx.fillStyle=suit.color;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=1.5;ctx.stroke();drawCoinMascot(ctx,coin.ticker,cx,cy,7.5);});
  const swatches=SUITS.map(s=>`${s.shape} ${s.name}`).join('    ');ctx.fillStyle='#173b35';ctx.font='900 14px system-ui';ctx.fillText(swatches,640,423);
  panel(ctx,24,446,1232,100,'#e4fff0','#17313b',20);panel(ctx,42,452,204,38,'#bbf7d0','#17313b',16);ctx.fillStyle='#14532d';ctx.font='1000 22px system-ui';ctx.fillText('24 BOSSES',144,471);
  BOSSES.forEach((boss,i)=>{const col=i%12,row=Math.floor(i/12),x=260+col*81,y=466+row*36;drawCoinMascot(ctx,boss.portrait,x+12,y+8,13);ctx.textAlign='left';ctx.fillStyle='#17313b';ctx.font='1000 12px system-ui';ctx.fillText(String(i+1).padStart(2,'0'),x+27,y+11);});
  panel(ctx,24,558,1232,150,'#17313b','#17313b',20);panel(ctx,42,563,202,38,'#fff05a','#17313b',16);ctx.textAlign='center';ctx.fillStyle='#17313b';ctx.font='1000 22px system-ui';ctx.fillText('36 SHOCKS',143,582);
  SHOCKS.forEach((shock,i)=>{const col=i%6,row=Math.floor(i/6),x=42+col*200,y=607+row*16.2;ctx.beginPath();ctx.roundRect(x,y,188,14,7);ctx.fillStyle=row%2?'#d3eee0':'#fffdf5';ctx.fill();ctx.fillStyle='#17313b';ctx.font='900 12px system-ui';ctx.fillText(`${String(i+1).padStart(2,'0')}  ${shock.toUpperCase()}`,x+94,y+10.5,180);});
}
function trophy(ctx,x,y,r=58){ctx.fillStyle='#92400e';ctx.strokeStyle='#163744';ctx.lineWidth=5;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle='#fff6c9';ctx.font=`1000 ${r}px system-ui`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('★',x,y+2);}
function cracked(ctx,x,y,r=58){ctx.fillStyle='#e66f78';ctx.strokeStyle='#163744';ctx.lineWidth=5;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.strokeStyle='#fff';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(x-r*.12,y-r*.7);ctx.lineTo(x+r*.12,y-r*.15);ctx.lineTo(x-r*.16,y+.05*r);ctx.lineTo(x+r*.22,y+r*.48);ctx.stroke();}
export function drawEnd(ctx,w,h,state,champion=false){
  drawBackdrop(ctx,w,h);panel(ctx,26,12,w-52,100,'#fffdf5','#17313b');titleLine(ctx,champion?'WIN  •  CHAMPION':'LOSS  •  LIQUIDATED',51,51,champion?'#167343':'#b91c1c');titleLine(ctx,champion?'24 BOSSES DOWN  •  THE MARKET BOWS':'LEVERAGE SNAP  •  BUILD A NEW HAND',88,23,'#173b35');
  panel(ctx,28,128,600,428,'#bbf7d0','#14532d',25);panel(ctx,652,128,600,428,'#fecdd3','#9f1239',25);
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#14532d';ctx.font='1000 39px system-ui';ctx.fillText('★  WIN',328,178);ctx.fillStyle='#9f1239';ctx.fillText('✕  LOSS',952,178);
  drawCard(ctx,COINS[58],68,218,196,282,champion);drawCard(ctx,COINS[79],692,218,196,282,!champion);
  ctx.textAlign='left';ctx.textBaseline='alphabetic';ctx.fillStyle='#14532d';ctx.font='1000 25px system-ui';ctx.fillText(champion?'RUN COMPLETE':'NEXT RUN, BETTER READ',283,260);ctx.fillStyle='#173b35';ctx.font='900 19px system-ui';(champion?['24 / 24 bosses cleared','Combos, counters, chains.','Your hand made the call.']:['The 3× dump took 25 HP.','The tell was there to read.','Counter the next run.']).forEach((line,i)=>ctx.fillText(line,283,302+i*38));
  trophy(ctx,490,452,43);ctx.textAlign='left';ctx.textBaseline='alphabetic';ctx.fillStyle='#9f1239';ctx.font='1000 25px system-ui';ctx.fillText(champion?'MARKET MASTER':'LEVERAGE LIQUIDATION',908,305);ctx.fillStyle='#173b35';ctx.font='900 18px system-ui';(champion?['Moonshot chain connected.','Pump Combo stayed alive.','Collect the final reward.']:['A drawdown past −18%','ends the leveraged run.','Draft a steadier hand.']).forEach((line,i)=>ctx.fillText(line,908,345+i*35));cracked(ctx,1150,465,40);
  panel(ctx,70,572,1140,124,'#fffdf5','#17313b',20);const stats=[['BOSSES',`${state.stats.cleared}/24`],['BEST PUMP',`${Number(state.stats.biggestPump||0).toFixed(1)}%`],['LIQUIDATIONS',`${state.stats.liquidations}`],['CAPITAL',`$${state.capital}`]];stats.forEach(([label,value],i)=>{const x=212+i*285;ctx.textAlign='center';ctx.fillStyle='#1d5c4d';ctx.font='900 16px system-ui';ctx.fillText(label,x,620);ctx.fillStyle='#173b35';ctx.font='1000 31px system-ui';ctx.fillText(value,x,664);});ctx.textAlign='left';
}
