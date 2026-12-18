// Pump or Perish boots the simulated market, deals a five-coin deck, resolves telegraphed boss turns,
// and draws the title, pack, battle, draft, pause, and run recap screens on one responsive canvas.
import { COINS, SUITS, validateCatalogue } from './coins.js';
import { BOSSES, nextIntent } from './opponents.js';
import { tickMarket, SHOCKS } from './market.js';
import { resolveTurn } from './battle.js';
import { makePack, takePackCard, heal, upgrade, sellCard } from './pack-draft.js';
import { drawCard, INK } from './card-renderer.js';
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
function startBattle(){state.hand=state.pack.splice(0,5);state.enemyHand=makePack(state,5);state.boss=BOSSES[state.stage];state.bossHp=state.boss.hp;state.screen='battle';state.turn=0;state.enemyIndex=0;state.banner='';state.shock='';}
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
    if (state.screen === 'draft') {
      takePackCard(state, 0);
      return;
    }
    if (state.screen !== 'battle') return;

    const shock = tickMarket(state);
    state.banner = shock || '';
    if (shock) juice(state, 'hit');
    const result = resolveTurn(state, state.selected, state.stance, state.leverage);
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
    if (y >= 178 && y <= 472) { const index = Math.min(2, Math.max(0, Math.floor((x - 297) / 238))); takePackCard(state, index); }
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
  const felt=ctx.createLinearGradient(0,0,0,720);felt.addColorStop(0,'#b8eee1');felt.addColorStop(.5,'#83d3bd');felt.addColorStop(1,'#55b395');ctx.fillStyle=felt;ctx.fillRect(0,0,1280,720);
  ctx.globalAlpha=.11;ctx.strokeStyle='#effff4';ctx.lineWidth=2;for(let y=130;y<720;y+=145){ctx.beginPath();ctx.moveTo(24,y);ctx.lineTo(1256,y);ctx.stroke();}ctx.globalAlpha=1;
}
function cardRow(cards,y,w,h,selectedIndex=-1,telegraphIndex=-1,startX=null,gapOverride=null){const gap=gapOverride??(1190-cards.length*w)/(cards.length-1||1),left=startX??(1280-(cards.length*w+(cards.length-1)*gap))/2;cards.forEach((c,i)=>{const px=left+i*(w+gap);if(state.hover===i){ctx.save();ctx.translate(px+w/2,y+h/2-6);ctx.rotate(i%2?.012:-.012);drawCard(ctx,c,-w/2,-h/2,w,h,selectedIndex===i,1,telegraphIndex===i);ctx.restore();}else drawCard(ctx,c,px,y,w,h,selectedIndex===i,1,telegraphIndex===i);});}
function render(){resize();ctx.save();const shake=state.shake,now=performance.now();ctx.translate(Math.sin(now*.043)*shake,Math.sin(now*.057)*shake*.6);background();if(state.screen==='title'){drawTitle(ctx,1280,720);playButton.style.display='block';restartButton.style.display='none';}
else if(state.screen==='champion'||state.screen==='loss'){drawEnd(ctx,1280,720,state,state.screen==='champion');restartButton.style.display='block';playButton.style.display='none';}
else if(state.screen==='pack'){
  panel(ctx,56,32,1168,96);ctx.textAlign='center';text(ctx,'FIRST FIVE  •  PICK A COIN FOR YOUR DECK',640,72,28,'#1c5948',1000);text(ctx,'60 COINS  •  5 TIERS  •  A NEW MARKET RUN',640,104,16,'#477264',800);
  chevronPanel(ctx,48,152,1184,400);drawPouch(ctx,186,352,198,280,-.09);cardRow(state.pack,218,174,244,state.selected,-1,318,9);
  ctx.textAlign='center';text(ctx,'SELECT A CARD  •  SPACE OR START BATTLE',640,592,19,'#154d3f',1000);text(ctx,'Leverage magnifies every pump and every rug pull.',640,622,16,'#285f4e',800);playButton.textContent='Start Battle';playButton.style.display='block';restartButton.style.display='none';}
else if(state.screen==='draft'){panel(ctx,48,24,1184,104);ctx.textAlign='center';text(ctx,`STAGE CLEARED  •  $${state.capital} CAPITAL`,640,66,26,'#1c5948',1000);text(ctx,'Choose one market offer to swap into your hand of 5',640,100,16,'#477264',800);chevronPanel(ctx,75,144,1130,372);cardRow(state.pack,178,210,294,-1,-1,297,28);text(ctx,'Click an offer to swap  •  H heal $12  •  U upgrade $10  •  S sell selected $8',640,550,16,'#154d3f',900);text(ctx,'Space takes the first offer and returns to the market',640,582,15,'#285f4e',800);playButton.style.display='block';playButton.textContent='Take First Card';}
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
  ctx.textAlign='left';const boss=state.boss;panel(ctx,18,10,1244,82);
  text(ctx,boss.name,40,37,21,'#275b49',1000);text(ctx,`BOSS  ${state.bossHp}/${boss.hp}`,40,70,15,'#526d61',900);bar(ctx,202,37,206,18,state.bossHp,boss.hp,'#dc5b54');
  text(ctx,`YOU  ${state.hp}/${state.maxHp} HP`,956,37,19,'#16834d',1000);bar(ctx,956,48,250,16,state.hp,state.maxHp,'#36ad69');text(ctx,`CAPITAL  $${state.capital}`,956,79,15,'#94640c',900);
  text(ctx,`BRACKET ${state.stage+1}/8`,540,37,17,'#275b49',950);BOSSES.forEach((b,i)=>{ctx.fillStyle=i<state.stage?'#16834d':i===state.stage?'#e5a925':'#bed1c8';ctx.beginPath();ctx.arc(563+i*22,66,6,0,Math.PI*2);ctx.fill();});
  const foeIndex=state.enemyIndex%state.enemyHand.length,foe=state.enemyHand[foeIndex]||state.enemyHand[0];
  chevronPanel(ctx,28,98,1224,206);
  // Shock banner gets its own pill row; the opponent label sits below it,
  // clear of the banner and clear of the cards. Nothing overlaps.
  {const label=state.shock?`MARKET SHOCK  •  ${state.shock.toUpperCase()}  •  AFFECTED CARDS`:state.banner?`MARKET MOVE  •  ${state.banner.toUpperCase()}`:'MARKET CALM  •  NO SHOCK THIS TURN';ctx.font='1000 15px system-ui';const bw=Math.min(760,ctx.measureText(label).width+56);ctx.fillStyle='rgba(18,44,52,.4)';ctx.beginPath();ctx.roundRect(640-bw/2,109,bw,27,14);ctx.fill();ctx.fillStyle=state.shock?'#c93b36':state.banner?'#94640c':'#1e7a4e';ctx.beginPath();ctx.roundRect(640-bw/2,106,bw,27,14);ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=2.5;ctx.stroke();ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label,640,120);ctx.textBaseline='alphabetic';ctx.textAlign='left';}
  ctx.textAlign='left';text(ctx,'OPPONENT',64,196,19,'#0c4234',1000);text(ctx,'HAND OF 5',64,222,15,'#0c4234',900);
  ctx.textAlign='right';text(ctx,'TELEGRAPH',1216,196,15,'#0c4234',900);text(ctx,`${foe?.ticker||'—'} / ${state.enemyIntent||boss.intent}`,1216,224,21,'#b02a26',1000);ctx.textAlign='left';
  cardRow(state.enemyHand,146,107,150,-1,foeIndex,357,14);
  panel(ctx,180,312,920,84);drawChart(ctx,425,320,430,58,state.hand[state.selected]||COINS[0],state.turn);
  ctx.textAlign='left';text(ctx,`STAGE ${state.stage+1}/8`,212,348,17,'#1c5948',1000);text(ctx,boss.name,212,374,14,'#477264',800);
  ctx.textAlign='right';text(ctx,'LONG beats pumps',1068,348,15,'#149154',1000);text(ctx,'SHORT beats dumps',1068,374,15,'#cf3c42',1000);ctx.textAlign='left';
  const opts=[['Q  LONG','#16834d'],['W  SHORT','#c83f46'],['E  HOLD / STAKE','#94640c'],[state.leverage?'L  3× ARMED':'L  3× LEVERAGE','#7549ad']];
  opts.forEach((o,i)=>{const x=28+i*310,active=i===3?state.leverage:state.stance===['LONG','SHORT','HOLD'][i];ctx.fillStyle='rgba(18,44,52,.4)';ctx.beginPath();ctx.roundRect(x,413,286,32,16);ctx.fill();ctx.fillStyle=active?o[1]:'#fffdf5';ctx.beginPath();ctx.roundRect(x,410,286,32,16);ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=2.5;ctx.stroke();ctx.textAlign='center';text(ctx,o[0],x+143,431,15,active?'#ffffff':o[1],1000);ctx.textAlign='left';});
  chevronPanel(ctx,28,450,1224,262);cardRow(state.hand,458,163,228,state.selected,state.shock?2:-1,185,24);ctx.textAlign='center';text(ctx,'YOUR HAND OF 5  •  SELECT A COIN, SET YOUR STANCE, THEN TRADE',640,704,14,'#0c4234',1000);ctx.textAlign='left';
  if(state.floatDamage){panel(ctx,520,262,240,54,'#fff8e9','#c9930a');ctx.textAlign='center';text(ctx,`DAMAGE  −${state.floatDamage}`,640,296,24,'#a43c39',1000);ctx.textAlign='left';state.floatDamage=0;}
}

window.__pump={state,validate:()=>({...validateCatalogue(),bosses:BOSSES.length,events:SHOCKS.length}),playTurn:(cardIndex,stance)=>{state.selected=cardIndex;state.stance=stance;action('play');return state;},startRun,startBattle};
function stageShot(){const shot=new URLSearchParams(location.search).get('shot');if(!shot)return;if(shot==='cover'){state.screen='title';}
else if(shot==='pack'){state.screen='pack';state.pack=makePack(state,5);state.pack[4].tier='Mythic';}
else if(shot==='draft'){state.screen='draft';state.stage=3;state.capital=64;state.pack=makePack(state,3);state.hand=makePack(state,5);}
else if(shot==='champion'){state.screen='champion';state.stats.cleared=8;state.stage=8;state.hp=0;state.capital=93;state.stats.biggestPump=24;}
else {state.screen='battle';state.stage=shot==='shock'?6:3;state.boss=BOSSES[state.stage];state.bossHp=shot==='shock'?81:61;state.hp=shot==='shock'?58:76;state.capital=shot==='shock'?71:46;state.hand=makePack(state,5);state.enemyHand=makePack(state,5);state.selected=2;state.turn=shot==='shock'?6:3;
  const moves=shot==='shock'?[-8,12,-34,6,17]:[9,-12,34,-7,16];state.hand.forEach((card,i)=>{card.change=moves[i];card.spark=[moves[i]*-.15,moves[i]*.2,moves[i]*.38,moves[i]*.55,moves[i]*.72,moves[i]*.86,moves[i]*.94,moves[i]];});
  state.enemyHand.forEach((card,i)=>{const values=[15,-9,24,-13,7];card.change=values[i];card.spark=[...values.slice(0,4),...values.slice(1,5)];});state.enemyIntent='SHORT';state.shock=shot==='shock'?'ETF Approval':'';state.banner='';state.floatDamage=shot==='shock'?36:0;state.leverage=shot==='shock';}
}
stageShot();requestAnimationFrame(render);
