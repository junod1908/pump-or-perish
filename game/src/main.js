// Pump or Perish boots the simulated market, deals a five-coin deck, resolves telegraphed boss turns,
// and draws the title, pack, battle, draft, pause, and run recap screens on one responsive canvas.
import { COINS, SUITS, validateCatalogue } from './coins.js';
import { BOSSES, nextIntent } from './opponents.js';
import { tickMarket, SHOCKS } from './market.js';
import { resolveTurn } from './battle.js';
import { makePack, takePackCard, heal, upgrade, sellCard } from './pack-draft.js';
import { drawCard, INK } from './card-renderer.js';
import { drawCoinMascot } from './coin-mascots.js';
import { drawChart } from './chart.js';
import { text, bar } from './hud.js';
import { drawTitle, drawEnd, panel, chevronPanel } from './screens.js';
import { createAudio } from './audio.js';
import { juice, updateJuice } from './juice.js';
import { installInput } from './input.js';

const canvas=document.querySelector('#game'),ctx=canvas.getContext('2d'),status=document.querySelector('#status');
const playButton=document.querySelector('#play'),muteButton=document.querySelector('#mute'),restartButton=document.querySelector('#restart');
let seed=Number(new URLSearchParams(location.search).get('seed'))||17;
function random(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;}
function instance(c){return {...c,price:c.price,spark:[0,0,0,0,0,0,0,0],change:0,upgrade:0,shieldUsed:false};}
function newState(){const rng=random;return{rng,screen:'title',stage:0,turn:0,hand:[],enemyHand:[],pack:[],selected:0,hover:-1,stance:'LONG',leverage:false,hp:100,maxHp:100,bossHp:72,capital:25,boss:BOSSES[0],enemyIndex:0,shock:'',banner:'',lastDamage:0,floatDamage:0,stats:{cleared:0,biggestPump:0,liquidations:0},shake:0,particles:[],flash:'',paused:false};}
const state=newState(),audio=createAudio();
function startRun(){Object.assign(state,newState());state.screen='pack';state.pack=makePack(state,5);state.banner='YOUR FIRST FIVE';playButton.style.display='none';status.textContent='Opening pack. Click a card to add it to your deck.';audio.play('deal');}
function startBattle(){state.hand=state.pack.splice(0,5);state.enemyHand=makePack(state,5);state.boss=BOSSES[state.stage];state.bossHp=state.boss.hp;state.screen='battle';state.turn=0;state.enemyIndex=0;state.enemyIntent=nextIntent(state.boss,0);state.banner='';state.shock='';state.intentNote='';}
// Draft swap (keyboard or click) must start the NEXT boss fresh: full bossHp,
// new enemy hand, reset turn/intent — otherwise bossHp<=0 grants free stages.
function advanceAfterDraft(index){if(!takePackCard(state,index))return;state.enemyHand=makePack(state,5);state.boss=BOSSES[state.stage];state.bossHp=state.boss.hp;state.turn=0;state.enemyIndex=0;state.enemyIntent=nextIntent(state.boss,0);state.shock='';state.banner='';state.intentNote='';}
function action(type, value) {
  if (type === 'hover') {
    if (state.screen === 'pack') state.hover = value.y >= 218 && value.y <= 464 ? Math.max(0, Math.min(4, Math.floor((value.x - 318) / 183))) : -1;
    else if (state.screen === 'draft') state.hover = value.y >= 178 && value.y <= 472 ? Math.max(0, Math.min(2, Math.floor((value.x - 297) / 238))) : -1;
    else if (state.screen === 'battle' && value.y >= 452) state.hover = Math.max(0, Math.min(4, Math.floor((value.x - 185) / 187)));
    else state.hover = -1;
    return;
  }
  if (type === 'mute') {
    const muted = audio.toggle();
    muteButton.textContent = muted ? 'Sound Off' : 'Sound On';
    return;
  }
  if (type === 'restart') return startRun();
  if (type === 'pause') {
    if (state.screen === 'battle') state.screen = state.paused ? 'battle' : 'pause';
    state.paused = !state.paused;
    return;
  }
  if (type === 'shop') {
    if (value === 'heal') heal(state);
    else if (value === 'upgrade') upgrade(state, state.selected);
    else if (value === 'sell') sellCard(state, state.selected);
    return;
  }
  if (type === 'select') {
    state.selected = Math.max(0, Math.min(4, value));
    return;
  }
  if (type === 'stance') { state.stance = value; return; }
  if (type === 'leverage') { state.leverage = !state.leverage; return; }
  if (type === 'play') {
    if (state.screen === 'pack') return startBattle();
    if (state.screen === 'draft') { advanceAfterDraft(0); return; }
    if (state.screen !== 'battle') return;

    const selectedCard = state.hand[state.selected];
    const stanceSnapshot = state.stance;
    const changeSnapshot = selectedCard?.change ?? 0;
    const foeSnapshot = state.enemyHand[state.enemyIndex % Math.max(1,state.enemyHand.length)];
    const foeChangeSnapshot = foeSnapshot?.change ?? 0;
    const shock = tickMarket(state);
    state.banner = shock || '';
    if (shock) juice(state, 'hit');
    const result = resolveTurn(state, state.selected, stanceSnapshot, state.leverage, {change:changeSnapshot, foeChange:foeChangeSnapshot});
    state.leverage = false;
    audio.play(result.damage ? 'hit' : 'dump');
    juice(state, state.screen === 'champion' ? 'win' : 'hit');
    if (state.screen === 'draft') state.pack = makePack(state, 3);
    if (state.screen === 'loss' || state.screen === 'champion') {
      audio.play(state.screen === 'champion' ? 'win' : 'dump');
    }
    if (state.screen === 'battle') {
      state.enemyIntent = nextIntent(state.boss, state.turn);
    }
    status.textContent = `Turn ${state.turn}: ${result.damage || 0} damage. ${state.hp} HP remaining.`;
    return;
  }
  if (type !== 'pointer') return;

  const { x, y } = value;
  if (state.screen === 'title') return startRun();
  if (state.screen === 'pack') {
    if (y >= 218 && y <= 464) { const index = Math.max(0, Math.min(4, Math.floor((x - 318) / 183))); if (state.pack[index]) state.selected = index; }
    return;
  }
  if (state.screen === 'draft') {
    if (y >= 178 && y <= 472) { const index = Math.min(2, Math.max(0, Math.floor((x - 297) / 238))); advanceAfterDraft(index); }
    return;
  }
  if (state.screen === 'battle') {
    if (y >= 452) {
      state.selected = Math.max(0, Math.min(4, Math.floor((x - 185) / 187)));
      return;
    }
    if (y >= 410 && y <= 442) {
      if (x < 314) state.stance = 'LONG';
      else if (x < 624) state.stance = 'SHORT';
      else if (x < 934) state.stance = 'HOLD';
      else state.leverage = !state.leverage;
      return;
    }
    return;
  }
  if (state.screen === 'champion' || state.screen === 'loss') return startRun();
  if (state.screen === 'pause') {
    state.screen = 'battle';
    state.paused = false;
  }
}
installInput(canvas,action);playButton.addEventListener('click',()=>state.screen==='title'?startRun():action('play'));muteButton.addEventListener('click',()=>action('mute'));restartButton.addEventListener('click',startRun);
function resize(){const dpr=Math.min(devicePixelRatio||1,2),w=canvas.clientWidth,h=canvas.clientHeight;canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(canvas.width/1280,0,0,canvas.height/720,0,0);}
function background(){
  const felt=ctx.createLinearGradient(0,0,0,720);felt.addColorStop(0,'#071321');felt.addColorStop(.5,'#0b2637');felt.addColorStop(1,'#063d49');ctx.fillStyle=felt;ctx.fillRect(0,0,1280,720);
  ctx.globalAlpha=.18;ctx.strokeStyle='#2ec4b6';ctx.lineWidth=2;for(let y=110;y<720;y+=118){ctx.beginPath();ctx.moveTo(24,y);ctx.lineTo(1256,y);ctx.stroke();}ctx.globalAlpha=1;
  ctx.globalAlpha=.13;ctx.strokeStyle='#8bd3c7';for(let x=80;x<1280;x+=180){ctx.beginPath();ctx.moveTo(x,80);ctx.lineTo(x+80,720);ctx.stroke();}ctx.globalAlpha=1;
}
function cardRow(cards,y,w,h,selectedIndex=-1,telegraphIndex=-1,startX=null,gapOverride=null){const gap=gapOverride??(1190-cards.length*w)/(cards.length-1||1),left=startX??(1280-(cards.length*w+(cards.length-1)*gap))/2;cards.forEach((c,i)=>{const px=left+i*(w+gap);if(state.hover===i){ctx.save();ctx.translate(px+w/2,y+h/2-6);ctx.rotate(i%2?.012:-.012);drawCard(ctx,c,-w/2,-h/2,w,h,selectedIndex===i,1,telegraphIndex===i);ctx.restore();}else drawCard(ctx,c,px,y,w,h,selectedIndex===i,1,telegraphIndex===i);});}
function render(){resize();ctx.save();const shake=state.shake,now=performance.now();ctx.translate(Math.sin(now*.043)*shake,Math.sin(now*.057)*shake*.6);background();if(state.screen==='title'){drawTitle(ctx,1280,720);playButton.style.display='block';restartButton.style.display='none';}
else if(state.screen==='champion'||state.screen==='loss'){drawEnd(ctx,1280,720,state,state.screen==='champion');restartButton.style.display='block';playButton.style.display='none';}
else if(state.screen==='pack'){
  panel(ctx,56,32,1168,96,'#102b3d','#56d7c8');ctx.textAlign='center';text(ctx,'FIRST FIVE  •  PICK A COIN FOR YOUR DECK',640,72,28,'#f6d365',1000);text(ctx,'120 COINS  •  12 BRACKET BOSSES  •  18 MARKET SHOCKS',640,104,16,'#9eddd4',800);
  chevronPanel(ctx,48,152,1184,400,'#0f3346','#164f5c');drawPouch(ctx,186,352,198,280,-.09);cardRow(state.pack,218,188,250,state.selected,-1,300,7);ctx.textAlign='left';text(ctx,'COLLECTION',72,580,14,'#9eddd4',1000);text(ctx,'120',72,610,30,'#f6d365',1000);text(ctx,'12',138,610,30,'#f6d365',1000);text(ctx,'18',204,610,30,'#f6d365',1000);text(ctx,'CARDS',72,630,11,'#9eddd4',800);text(ctx,'BOSSES',138,630,11,'#9eddd4',800);text(ctx,'SHOCKS',204,630,11,'#9eddd4',800);
  ctx.textAlign='center';text(ctx,'SELECT A CARD  •  SPACE OR START BATTLE',640,592,19,'#d5f6ef',1000);text(ctx,'Leverage magnifies every pump and every rug pull.',640,622,16,'#9eddd4',800);playButton.textContent='Start Battle';playButton.style.display='block';restartButton.style.display='none';}
else if(state.screen==='draft'){panel(ctx,48,24,1184,104,'#102b3d','#56d7c8');ctx.textAlign='center';text(ctx,`STAGE CLEARED  •  $${state.capital} CAPITAL`,640,66,26,'#f6d365',1000);text(ctx,'Choose one market offer to swap into your hand of 5',640,100,16,'#9eddd4',800);chevronPanel(ctx,75,144,1130,372,'#0f3346','#164f5c');cardRow(state.pack,178,210,294,-1,-1,297,28);text(ctx,'Click an offer to swap  •  H heal $12  •  U upgrade $10  •  S sell selected $8',640,550,16,'#d5f6ef',900);text(ctx,'Space takes the first offer and returns to the market',640,582,15,'#9eddd4',800);playButton.style.display='block';playButton.textContent='Take First Card';}
else if(state.screen==='pause'){text(ctx,'PAUSED',510,320,52,'#ffd166');text(ctx,'Press P to return',540,370,20);}
else {playButton.style.display='none';restartButton.style.display='none';drawBattle();}
for(const p of state.particles){ctx.globalAlpha=p.life/34;ctx.fillStyle=p.color;ctx.fillRect(p.x,p.y,5,5);}ctx.globalAlpha=1;ctx.restore();updateJuice(state);if(new URLSearchParams(location.search).has('shot'))window.__shotReady=true;requestAnimationFrame(render);}
// Tilted foil pouch on the chevron stage: crimped seals, gold band, coin emblem.
function drawPouch(ctx,cx,cy,w,h,angle){
  ctx.save();ctx.translate(cx,cy);
  ctx.fillStyle='rgba(10,40,34,.35)';ctx.beginPath();ctx.ellipse(6,h/2+14,w*.46,16,0,0,Math.PI*2);ctx.fill();
  ctx.rotate(angle);
  const x=-w/2,y=-h/2;
  const foil=ctx.createLinearGradient(x,y,x+w,y+h);
  foil.addColorStop(0,'#2fbf8f');foil.addColorStop(.45,'#159a6c');foil.addColorStop(.72,'#0f7a58');foil.addColorStop(1,'#25a97c');
  ctx.beginPath();ctx.roundRect(x,y,w,h,26);ctx.fillStyle=foil;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.stroke();
  ctx.save();ctx.beginPath();ctx.roundRect(x,y,w,h,26);ctx.clip();
  // Crimped foil seals, top and bottom.
  for(const sy of [y+6,y+h-30]){ctx.fillStyle='rgba(255,255,255,.22)';ctx.fillRect(x,sy,w,24);
    ctx.strokeStyle='rgba(10,50,40,.45)';ctx.lineWidth=2;ctx.beginPath();
    for(let i=0;i<=12;i++){const px=x+8+i*(w-16)/12;ctx.moveTo(px,sy+3);ctx.lineTo(px,sy+21);}ctx.stroke();}
  // Gold band + chevron skirt.
  ctx.fillStyle='#ffd94d';ctx.fillRect(x,y+h*.615,w,10);
  ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=9;ctx.lineJoin='round';
  for(let r=0;r<3;r++)for(let c=0;c<4;c++){const px=x+26+c*48,py=y+h*.68+r*30;
    ctx.beginPath();ctx.moveTo(px-14,py-11);ctx.lineTo(px+6,py);ctx.lineTo(px-14,py+11);ctx.stroke();}
  // Foil shine.
  ctx.globalAlpha=.18;ctx.fillStyle='#fff';ctx.beginPath();
  ctx.moveTo(x+w*.18,y);ctx.lineTo(x+w*.42,y);ctx.lineTo(x+w*.1,y+h);ctx.lineTo(x-w*.08,y+h);ctx.closePath();ctx.fill();ctx.globalAlpha=1;
  ctx.restore();
  // Coin emblem + chunky label.
  ctx.beginPath();ctx.arc(0,y+h*.34,w*.27,0,Math.PI*2);ctx.fillStyle='#f9d976';ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.stroke();
  ctx.beginPath();ctx.arc(0,y+h*.34,w*.2,0,Math.PI*2);ctx.strokeStyle='rgba(255,255,255,.8)';ctx.lineWidth=3;ctx.stroke();
  ctx.textAlign='center';ctx.fillStyle=INK;ctx.font='1000 30px system-ui';ctx.fillText('★',0,y+h*.34+11);
  ctx.fillStyle='#fffdf2';ctx.font='1000 25px system-ui';ctx.fillText('PUMP PACK',0,y+h*.52);
  ctx.font='900 14px system-ui';ctx.fillStyle='#d9f5e6';ctx.fillText('5 COIN CARDS INSIDE',0,y+h*.52+24);
  // OPENED sticker.
  ctx.save();ctx.translate(w*.34,y+34);ctx.rotate(.3);
  ctx.beginPath();ctx.roundRect(-52,-15,104,30,15);ctx.fillStyle='#ffd94d';ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=2.5;ctx.stroke();
  ctx.fillStyle=INK;ctx.font='1000 15px system-ui';ctx.fillText('OPENED!',0,5);ctx.restore();
  ctx.restore();
}
function drawBattle(){
  ctx.textAlign='left'; const boss=state.boss; panel(ctx,18,10,1244,88,'#102b3d','#56d7c8');
  text(ctx,boss.name,42,38,23,'#f4fbff',1000); text(ctx,`BOSS ${state.bossHp}/${boss.hp}`,42,72,16,'#b8dbe0',900); bar(ctx,190,49,250,18,state.bossHp,boss.hp,'#f05d66');
  drawCoinMascot(ctx, state.enemyHand[0]?.ticker || 'BTC', 500, 52, 33);
  text(ctx,`YOU ${state.hp}/${state.maxHp} HP`,930,38,22,'#7ff0b2',1000); bar(ctx,930,50,270,18,state.hp,state.maxHp,'#35d58a'); text(ctx,`CAPITAL $${state.capital}`,930,82,16,'#ffd166',900);
  text(ctx,`BRACKET ${state.stage+1}/12`,560,38,19,'#f4fbff',1000); text(ctx,'● '.repeat(Math.min(12,state.stage+1)),560,74,14,'#f4c95d',900);
  chevronPanel(ctx,28,106,1224,224,'#0f3346','#164f5c');
  const foeIndex=state.enemyIndex%Math.max(1,state.enemyHand.length), foe=state.enemyHand[foeIndex]||state.enemyHand[0];
  ctx.textAlign='left'; text(ctx,'OPPONENT HAND',52,139,16,'#8ce7df',1000); text(ctx,'NEXT INTENT',1040,139,15,'#8ce7df',900);
  ctx.textAlign='right'; text(ctx,`${state.enemyIntent||boss.intent}  •  ${foe?.ticker||'—'}`,1218,168,22,'#ff9b9b',1000); ctx.textAlign='left';
  cardRow(state.enemyHand,150,124,174,-1,foeIndex,294,18);
  const label=state.shock?`MARKET SHOCK • ${state.shock.toUpperCase()}`:state.banner?`MARKET MOVE • ${state.banner.toUpperCase()}`:'MARKET CALM • READ THE CANDLE';
  ctx.textAlign='center'; ctx.fillStyle=state.shock?'#f06b72':'#ffd166'; ctx.font='1000 15px system-ui'; ctx.fillText(label,640,139);
  ctx.textAlign='left'; text(ctx,'SUIT COUNTER CYCLE',40,340,13,'#9bd8d3',1000); SUITS.forEach((s,i)=>{const x=238+i*148;ctx.fillStyle=s.color;ctx.beginPath();ctx.arc(x,334,13,0,Math.PI*2);ctx.fill();ctx.fillStyle='#082033';ctx.font='1000 14px system-ui';ctx.fillText(s.shape,x-7,340);text(ctx,`${s.name} → ${s.beats}`,x+22,340,13,'#d4f4ef',900);});
  const opts=[['Q  LONG','#27c77a'],['W  SHORT','#f06b72'],['E  HOLD','#ffd166'],[state.leverage?'L  3× ARMED':'L  3× LEVERAGE','#b892ff']];
  opts.forEach((o,i)=>{const x=28+i*310,active=i===3?state.leverage:state.stance===['LONG','SHORT','HOLD'][i];ctx.fillStyle=active?o[1]:'#14394b';ctx.beginPath();ctx.roundRect(x,356,286,35,17);ctx.fill();ctx.strokeStyle='#68d7cc';ctx.lineWidth=2;ctx.stroke();ctx.textAlign='center';text(ctx,o[0],x+143,380,15,active?'#081a28':'#e9ffff',1000);});
  ctx.textAlign='left'; text(ctx,state.intentNote||'Counter the telegraphed intent for bonus damage or reduced incoming hit.',44,416,15,'#b7e3df',900);
  chevronPanel(ctx,28,432,1224,280,'#102b3d','#164f5c'); cardRow(state.hand,446,186,240,state.selected,-1,136,18); ctx.textAlign='center'; text(ctx,'YOUR HAND OF 5  •  SELECT, SET STANCE, THEN TRADE',640,704,14,'#b7e3df',1000); ctx.textAlign='left';
  if(state.floatDamage){panel(ctx,510,246,260,58,'#ffe6a9','#e6ad36');ctx.textAlign='center';text(ctx,`IMPACT  −${state.floatDamage}`,640,281,25,'#9f3542',1000);ctx.textAlign='left';state.floatDamage=0;}
}
window.__pump={state,validate:()=>({...validateCatalogue(),bosses:BOSSES.length,events:SHOCKS.length}),playTurn:(cardIndex,stance)=>{state.selected=cardIndex;state.stance=stance;action('play');return state;},forceWin:()=>{state.stage=11;state.boss=BOSSES[11];state.bossHp=1;state.capital=999;state.stats.cleared=11;action('play');return state;},forceLoss:()=>{state.hp=1;state.capital=999;state.hand[0].change=-30;state.selected=0;state.stance='LONG';state.leverage=true;action('play');return state;},startRun,startBattle};
function stageShot(){const shot=new URLSearchParams(location.search).get('shot');if(!shot)return;if(shot==='cover'){state.screen='title';}
else if(shot==='pack'){state.screen='pack';for(let i=0;i<23;i++)state.rng();state.pack=makePack(state,5);state.pack[4].tier='Mythic';}
else if(shot==='draft'){state.screen='draft';state.stage=3;state.capital=64;state.pack=makePack(state,3);state.hand=makePack(state,5);}
else if(shot==='champion'){state.screen='champion';state.stats.cleared=12;state.stage=12;state.hp=58;state.capital=93;state.stats.biggestPump=24;state.stats.liquidations=1;}
else {state.screen='battle';state.stage=shot==='shock'?6:3;state.boss=BOSSES[state.stage];state.bossHp=shot==='shock'?81:61;state.hp=shot==='shock'?58:76;state.capital=shot==='shock'?71:46;state.hand=makePack(state,5);state.enemyHand=makePack(state,5);state.selected=2;state.enemyIntent=shot==='shock'?'SHORT':'LONG';state.intentNote='COUNTER INTENT TO HIT HARDER';state.turn=shot==='shock'?6:3;
  const moves=shot==='shock'?[-8,12,-34,6,17]:[9,-12,34,-7,16];state.hand.forEach((card,i)=>{card.change=moves[i];card.spark=[moves[i]*-.15,moves[i]*.2,moves[i]*.38,moves[i]*.55,moves[i]*.72,moves[i]*.86,moves[i]*.94,moves[i]];});
  state.enemyHand.forEach((card,i)=>{const values=[15,-9,24,-13,7];card.change=values[i];card.spark=[...values.slice(0,4),...values.slice(1,5)];});state.enemyIntent='SHORT';state.shock=shot==='shock'?'ETF Approval':'';state.banner='';state.floatDamage=shot==='shock'?36:0;state.leverage=shot==='shock';}
}
stageShot();requestAnimationFrame(render);
