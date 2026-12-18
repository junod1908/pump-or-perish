import { COINS, SUITS } from './coins.js';
import { BOSSES } from './opponents.js';
import { SHOCKS } from './market.js';
import { drawCard, INK } from './card-renderer.js';
import { drawCoinMascot } from './coin-mascots.js';
import { drawMoonshotChain } from './moonshot.js';
export function panel(ctx,x,y,width,height,fill='#fffdf5',stroke='#17313b',radius=22){ctx.beginPath();ctx.roundRect(x,y+6,width,height,radius);ctx.fillStyle='rgba(0,0,0,.45)';ctx.fill();ctx.beginPath();ctx.roundRect(x,y,width,height,radius);ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=stroke;ctx.lineWidth=2.5;ctx.stroke();}
export function chevronPanel(ctx,x,y,width,height,base='#9fdcc0',chev='#7fc7a8',radius=24){ctx.beginPath();ctx.roundRect(x,y+6,width,height,radius);ctx.fillStyle='rgba(0,0,0,.45)';ctx.fill();ctx.save();ctx.beginPath();ctx.roundRect(x,y,width,height,radius);ctx.clip();ctx.fillStyle=base;ctx.fillRect(x,y,width,height);ctx.globalAlpha=.5;ctx.strokeStyle=chev;ctx.lineWidth=12;ctx.lineJoin='round';for(let row=0;row<Math.ceil(height/64)+1;row++){const cy=y+26+row*64;for(let col=-1;col<Math.ceil(width/92)+1;col++){const cx=x+col*92+(row%2?46:0);ctx.beginPath();ctx.moveTo(cx-26,cy-20);ctx.lineTo(cx+8,cy);ctx.lineTo(cx-26,cy+20);ctx.stroke();}}ctx.restore();ctx.beginPath();ctx.roundRect(x,y,width,height,radius);ctx.strokeStyle='#17313b';ctx.lineWidth=2.5;ctx.stroke();}
function drawBackdrop(ctx,w,h){const g=ctx.createLinearGradient(0,0,0,h);g.addColorStop(0,'#71c9ac');g.addColorStop(.55,'#93dcc0');g.addColorStop(1,'#63bd97');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);ctx.globalAlpha=.16;ctx.strokeStyle='#2ec4b6';ctx.lineWidth=2;for(let x=45;x<w;x+=160){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+100,h);ctx.stroke();}ctx.globalAlpha=1;}
export function drawTitle(ctx,w,h){drawBackdrop(ctx,w,h);
  panel(ctx,24,8,w-48,104,'#fffdf5','#17313b');ctx.textAlign='center';
  ctx.fillStyle='#92400e';ctx.font='1000 58px system-ui';ctx.fillText('PUMP OR PERISH',w/2,58);
  ctx.fillStyle='#173b35';ctx.font='1000 18px system-ui';ctx.fillText('120 COIN CARDS • 12 BOSSES • 18 SHOCKS • MOONSHOT CHAINS & PUMP COMBOS',w/2,93);
  chevronPanel(ctx,24,120,w-48,470,'#9fdcc0','#7fc7a8');
  ctx.textAlign='left';ctx.fillStyle='#173b35';ctx.font='1000 16px system-ui';ctx.fillText('YOU • HAND OF 5',68,148);
  ctx.fillStyle='#15803d';ctx.font='900 14px system-ui';ctx.fillText('YOU 58 / 100 HP',68,174);
  ctx.fillStyle='#17313b';ctx.beginPath();ctx.roundRect(68,183,255,15,8);ctx.fill();ctx.fillStyle='#35d58a';ctx.beginPath();ctx.roundRect(71,186,249*0.58,9,5);ctx.fill();
  ctx.textAlign='right';ctx.fillStyle='#b91c1c';ctx.font='1000 16px system-ui';ctx.fillText('ETF EDDIE • BOSS 7/12',1212,148);
  ctx.fillStyle='#173b35';ctx.font='900 14px system-ui';ctx.fillText('BOSS 81 / 166 HP',1212,174);
  ctx.fillStyle='#17313b';ctx.beginPath();ctx.roundRect(957,183,255,15,8);ctx.fill();ctx.fillStyle='#f05d66';ctx.beginPath();ctx.roundRect(960,186,249*81/166,9,5);ctx.fill();
  ctx.textAlign='center';ctx.fillStyle='#7f1d1d';ctx.font='1000 20px system-ui';ctx.fillText('BOSS TELL  •  LONG  •  DEFI ⬡',640,162);
  // Boss mascot sits in the collision lane behind both readable, oversized cards.
  ctx.save();ctx.globalAlpha=.34;drawCoinMascot(ctx,'ETF',640,322,92);ctx.restore();
  ctx.save();ctx.translate(535,328);ctx.rotate(-.1);drawCard(ctx,{...COINS[102],change:21},-104,-143,208,286,true);ctx.restore();
  ctx.save();ctx.translate(745,328);ctx.rotate(.1);drawCard(ctx,{...COINS[95],change:24},-104,-143,208,286,false,1,true);ctx.restore();
  ctx.fillStyle='#fff05a';ctx.strokeStyle=INK;ctx.lineWidth=5;ctx.beginPath();ctx.roundRect(518,280,244,68,25);ctx.fill();ctx.stroke();
  ctx.fillStyle='#a51d2d';ctx.font='1000 58px system-ui';ctx.fillText('−87',640,330);
  ctx.fillStyle='#173b35';ctx.font='1000 17px system-ui';ctx.fillText('COUNTER CARD GLOWS • READ THE TELL, THEN STRIKE',640,510);
  drawMoonshotChain(ctx,535,553,['L1','L1','L1'],210);
  ctx.fillStyle='#92400e';ctx.font='1000 16px system-ui';ctx.fillText('3 SAME SUITS = MOONSHOT x5',910,559);
  panel(ctx,24,602,w-48,106,'#fffdf5','#17313b');
  const hand=[[4,-8],[27,18],[56,9],[67,-6],[89,13]];hand.forEach(([i,c],k)=>drawCard(ctx,{...COINS[i],change:c},54+k*103,610,76,90,k===1));
  ctx.textAlign='left';ctx.fillStyle='#92400e';ctx.font='1000 24px system-ui';ctx.fillText('★ CHAMPION = WIN',600,646);ctx.fillStyle='#173b35';ctx.font='900 15px system-ui';ctx.fillText('Beat all 12 bosses',600,674);
  ctx.fillStyle='#b91c1c';ctx.font='1000 24px system-ui';ctx.fillText('✕ LIQUIDATED = LOSS',895,646);ctx.fillStyle='#173b35';ctx.font='900 15px system-ui';ctx.fillText('3× dump past −18% ends it',895,674);
  ctx.textAlign='left';}

export function drawPackScale(ctx,state){drawBackdrop(ctx,1280,720);
  panel(ctx,24,8,1232,96,'#fffdf5','#17313b');ctx.textAlign='center';ctx.fillStyle='#92400e';ctx.font='1000 32px system-ui';ctx.fillText('120 ORIGINAL COIN MASCOTS • BUILD YOUR HAND',640,48);ctx.fillStyle='#173b35';ctx.font='900 17px system-ui';ctx.fillText('12 BOSS PORTRAITS • 18 MARKET SHOCKS • MOONSHOT CHAINS',640,80);
  panel(ctx,28,114,1224,126,'#fffdf5','#17313b');
  BOSSES.forEach((boss,i)=>{const col=i%6,row=Math.floor(i/6),x=40+col*200,y=120+row*58;drawCoinMascot(ctx,boss.portrait,x+20,y+25,20);ctx.textAlign='left';ctx.fillStyle='#173b35';ctx.font='900 12px system-ui';ctx.fillText(`${String(i+1).padStart(2,'0')} ${boss.name}`,x+45,y+22);ctx.fillStyle='#7c332c';ctx.font='800 10px system-ui';ctx.fillText(`${boss.theme} • ${boss.hp} HP`,x+45,y+39);});
  panel(ctx,28,252,218,256,'#fffdf5','#17313b');ctx.textAlign='center';ctx.fillStyle='#92400e';ctx.font='1000 18px system-ui';ctx.fillText('120 CARD CAST',137,278);
  for(let i=0;i<COINS.length;i++){const col=i%12,row=Math.floor(i/12),x=48+col*15.3,y=303+row*17.5;const suit=SUITS.find(item=>item.name===COINS[i].suit)||SUITS[0];ctx.beginPath();ctx.arc(x,y,6.7,0,Math.PI*2);ctx.fillStyle=suit.color;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=1;ctx.stroke();drawCoinMascot(ctx,COINS[i].ticker,x,y,4.6);}
  ctx.fillStyle='#173b35';ctx.font='800 11px system-ui';ctx.fillText('5 SUITS • 12 ABILITIES',137,486);
  panel(ctx,258,252,994,256,'#fffdf5','#17313b');ctx.textAlign='center';ctx.fillStyle='#92400e';ctx.font='1000 19px system-ui';ctx.fillText('FIRST FIVE • PICK A COIN FOR YOUR DECK',755,278);ctx.fillStyle='#1d5c4d';ctx.font='800 13px system-ui';ctx.fillText('Power + % Move + Suit colour and shape',755,298);
  const gap=12,cw=184,ch=200,left=284;state.pack.forEach((card,i)=>drawCard(ctx,card,left+i*(cw+gap),307,cw,ch,state.selected===i));
  panel(ctx,28,520,1224,188,'#17313b','#17313b');ctx.textAlign='center';ctx.fillStyle='#fff05a';ctx.font='1000 18px system-ui';ctx.fillText('18 SHOCKS • MARKET TAPE',640,545);
  SHOCKS.forEach((shock,i)=>{const col=i%6,row=Math.floor(i/6),x=42+col*201,y=555+row*46;ctx.beginPath();ctx.roundRect(x,y,190,35,17);ctx.fillStyle=row===1?'#b72f43':'#e9f4ed';ctx.fill();ctx.fillStyle=row===1?'#fff':'#17313b';ctx.font='900 11.5px system-ui';ctx.fillText(`${String(i+1).padStart(2,'0')}  ${shock.toUpperCase()}`,x+95,y+22);});
}
function trophy(ctx,x,y,r=58){ctx.fillStyle='#92400e';ctx.strokeStyle='#163744';ctx.lineWidth=5;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle='#fff6c9';ctx.font=`1000 ${r}px system-ui`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('★',x,y+2);}
function cracked(ctx,x,y,r=58){ctx.fillStyle='#e66f78';ctx.strokeStyle='#163744';ctx.lineWidth=5;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.strokeStyle='#fff';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(x-r*.12,y-r*.7);ctx.lineTo(x+r*.12,y-r*.15);ctx.lineTo(x-r*.16,y+.05*r);ctx.lineTo(x+r*.22,y+r*.48);ctx.stroke();}
export function drawEnd(ctx,w,h,state,champion=false){drawBackdrop(ctx,w,h);panel(ctx,36,16,w-72,104,'#fffdf5','#17313b');ctx.textAlign='center';ctx.fillStyle=champion?'#92400e':'#b91c1c';ctx.font='1000 48px system-ui';ctx.fillText(champion?'CHAMPION':'LIQUIDATED',w/2,70);ctx.fillStyle='#173b35';ctx.font='900 16px system-ui';ctx.fillText(champion?'THE MARKET BOWS • FINALITY FOX DEFEATED':'THE MARKET GOT YOU • LEVERAGE SNAP',w/2,98);
  chevronPanel(ctx,36,138,w-72,430,'#9fdcc0','#7fc7a8');const cards=[{x:72,title:'CHAMPION',earned:champion,card:COINS[58],lines:champion?[`${state.stats.cleared}/12 bosses cleared`,'Every intent was readable.','Your hand made the call.']:['Clear all 12 bracket bosses.','Counter the final telegraph.','Take the whole market.']},{x:660,title:'LIQUIDATED',earned:!champion,card:COINS[79],lines:!champion?['Leverage magnified the loss.','Capital gone, hand scattered.','Build a new hand, run it back.']:['A dump past −18% on 3× leverage','takes 25 HP and capital.','One bad call ends the run.']}];for(const e of cards){panel(ctx,e.x,164,548,348,e.title==='CHAMPION'?'#bbf7d0':'#fecdd3',e.earned?(e.title==='CHAMPION'?'#92400e':'#b91c1c'):'#17313b');ctx.textAlign='left';ctx.fillStyle=e.title==='CHAMPION'?'#92400e':'#b91c1c';ctx.font='1000 34px system-ui';ctx.fillText(e.title==='CHAMPION'?'★ CHAMPION — WIN':'✕ LIQUIDATED — LOSS',e.x+24,214);drawCard(ctx,e.card,e.x+24,252,170,238,e.earned);ctx.fillStyle='#173b35';ctx.font='800 17px system-ui';e.lines.forEach((line,i)=>ctx.fillText(line,e.x+220,278+i*36));e.title==='CHAMPION'?trophy(ctx,e.x+420,442,34):cracked(ctx,e.x+420,442,34);}panel(ctx,112,584,w-224,78,'#fffdf5','#17313b');const stats=[['BOSSES',`${state.stats.cleared}/12`],['BIGGEST PUMP',`${state.stats.biggestPump.toFixed(1)}%`],['LIQUIDATIONS',`${state.stats.liquidations}`],['CAPITAL',`$${state.capital}`]];stats.forEach(([l,v],i)=>{const x=220+i*280;ctx.textAlign='center';ctx.fillStyle='#1d5c4d';ctx.font='800 12px system-ui';ctx.fillText(l,x,613);ctx.fillStyle='#173b35';ctx.font='1000 23px system-ui';ctx.fillText(v,x,642);});ctx.textAlign='left';}
