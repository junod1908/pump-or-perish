// Pump or Perish boots the simulated market, deals a five-coin deck, resolves telegraphed boss turns,
// and draws the title, pack, battle, draft, pause, and run recap screens on one responsive canvas.
import { validateCatalogue } from './coins.js';
import { BOSSES, nextIntent, validateOpponents } from './opponents.js';
import { tickMarket, SHOCKS, validateMarket } from './market.js';
import { resolveTurn } from './battle.js';
import { makePack, takePackCard, heal, upgrade, sellCard } from './pack-draft.js';
import { drawCard } from './card-renderer.js';
import { drawCoinMascot } from './coin-mascots.js';
import { drawChart } from './chart.js';
import { text, bar } from './hud.js';
import { drawTitle, drawEnd, drawPackScale, panel, chevronPanel } from './screens.js';
import { tellFor } from './boss-tells.js';
import { chainSnapshot } from './combo-chain.js';
import { drawMoonshotChain } from './moonshot.js';
import { createAudio } from './audio.js';
import { juice, updateJuice } from './juice.js';
import { installInput } from './input.js';

const canvas=document.querySelector('#game'),ctx=canvas.getContext('2d'),status=document.querySelector('#status');
const playButton=document.querySelector('#play'),muteButton=document.querySelector('#mute'),restartButton=document.querySelector('#restart');
let seed=Number(new URLSearchParams(location.search).get('seed'))||17;
function random(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;}
function instance(c){return {...c,price:c.price,spark:[0,0,0,0,0,0,0,0],change:0,upgrade:0,shieldUsed:false};}
function newState(){const rng=random;return{rng,screen:'title',stage:0,turn:0,hand:[],enemyHand:[],pack:[],selected:0,hover:-1,stance:'LONG',leverage:false,hp:100,maxHp:100,bossHp:72,capital:25,boss:BOSSES[0],enemyIndex:0,shock:'',banner:'',lastDamage:0,floatDamage:0,floatLife:0,suitHistory:[],suitChain:0,bestSuitChain:0,moonshotReady:false,stats:{cleared:0,biggestPump:0,liquidations:0},combo:0,bestCombo:0,forecast:'PUMP',shake:0,particles:[],flash:'',paused:false};}
const state=newState(),audio=createAudio();
function startRun(){Object.assign(state,newState());state.screen='pack';state.pack=makePack(state,5);state.banner='YOUR FIRST FIVE';playButton.style.display='none';status.textContent='Opening pack. Click a card to add it to your deck.';audio.play('deal');juice(state,'deal');}
function startBattle(){state.hand=state.pack.splice(0,5);state.enemyHand=makePack(state,5);state.boss=BOSSES[state.stage];state.bossHp=state.boss.hp;state.screen='battle';state.turn=0;state.enemyIndex=0;state.enemyIntent=nextIntent(state.boss,0);state.banner='';state.shock='';state.intentNote='';juice(state,'deal');}
// Draft swap (keyboard or click) must start the NEXT boss fresh: full bossHp,
// new enemy hand, reset turn/intent — otherwise bossHp<=0 grants free stages.
function advanceAfterDraft(index){if(!takePackCard(state,index))return;state.enemyHand=makePack(state,5);state.boss=BOSSES[state.stage];state.bossHp=state.boss.hp;state.turn=0;state.enemyIndex=0;state.enemyIntent=nextIntent(state.boss,0);state.shock='';state.banner='';state.intentNote='';}
function action(type, value) {
  if (type === 'hover') {
    if (state.screen === 'pack') state.hover = value.y >= 307 && value.y <= 507 ? Math.max(0, Math.min(4, Math.floor((value.x - 284) / 196))) : -1;
    else if (state.screen === 'draft') state.hover = value.y >= 178 && value.y <= 472 ? Math.max(0, Math.min(2, Math.floor((value.x - 297) / 238))) : -1;
    else if (state.screen === 'battle' && value.y >= 438) state.hover = Math.max(0, Math.min(4, Math.floor((value.x - 134) / 205)));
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
    const next=Math.max(0,Math.min(4,value));if(next!==state.selected)juice(state,'flip');state.selected=next;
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
    juice(state, state.screen === 'champion' ? 'win' : state.screen === 'loss' ? 'loss' : 'slam');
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
    if (y >= 307 && y <= 507) { const index = Math.max(0, Math.min(4, Math.floor((x - 284) / 196))); if (state.pack[index]) {if(index!==state.selected)juice(state,'flip');state.selected = index;} }
    return;
  }
  if (state.screen === 'draft') {
    if (y >= 178 && y <= 472) { const index = Math.min(2, Math.max(0, Math.floor((x - 297) / 238))); advanceAfterDraft(index); }
    return;
  }
  if (state.screen === 'battle') {
    if (y >= 438) {
      const next=Math.max(0,Math.min(4,Math.floor((x-134)/205)));if(next!==state.selected)juice(state,'flip');state.selected=next;
      return;
    }
    if (y >= 334 && y <= 368) {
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
  const felt=ctx.createLinearGradient(0,0,0,720);felt.addColorStop(0,'#71c9ac');felt.addColorStop(.5,'#93dcc0');felt.addColorStop(1,'#63bd97');ctx.fillStyle=felt;ctx.fillRect(0,0,1280,720);
  ctx.globalAlpha=.18;ctx.strokeStyle='#2ec4b6';ctx.lineWidth=2;for(let y=110;y<720;y+=118){ctx.beginPath();ctx.moveTo(24,y);ctx.lineTo(1256,y);ctx.stroke();}ctx.globalAlpha=1;
  ctx.globalAlpha=.13;ctx.strokeStyle='#8bd3c7';for(let x=80;x<1280;x+=180){ctx.beginPath();ctx.moveTo(x,80);ctx.lineTo(x+80,720);ctx.stroke();}ctx.globalAlpha=1;
}
function cardRow(cards,y,w,h,selectedIndex=-1,telegraphIndex=-1,startX=null,gapOverride=null){const gap=gapOverride??(1190-cards.length*w)/(cards.length-1||1),left=startX??(1280-(cards.length*w+(cards.length-1)*gap))/2;cards.forEach((c,i)=>{const px=left+i*(w+gap);if(state.hover===i){ctx.save();ctx.translate(px+w/2,y+h/2-6);ctx.rotate(i%2?.012:-.012);drawCard(ctx,c,-w/2,-h/2,w,h,selectedIndex===i,1,telegraphIndex===i);ctx.restore();}else if(state.animationLife>0&&selectedIndex===i){ctx.save();const phase=state.animationLife/(state.animationKind==='deal'?24:18);ctx.translate(px+w/2,y+h/2-Math.sin(phase*Math.PI)*5);if(state.animationKind==='flip')ctx.scale(Math.max(.72,Math.abs(Math.cos((1-phase)*Math.PI))),1);drawCard(ctx,c,-w/2,-h/2,w,h,true);ctx.restore();}else drawCard(ctx,c,px,y,w,h,selectedIndex===i,1,telegraphIndex===i);});}
function render(){resize();ctx.save();const shake=state.shake,now=performance.now();ctx.translate(Math.sin(now*.043)*shake,Math.sin(now*.057)*shake*.6);background();if(state.screen==='title'){drawTitle(ctx,1280,720);playButton.style.display='block';restartButton.style.display='none';}
  else if(state.screen==='champion'||state.screen==='loss'){drawEnd(ctx,1280,720,state,state.screen==='champion');restartButton.style.display='block';playButton.style.display='none';}
else if(state.screen==='pack'){drawPackScale(ctx,state);playButton.textContent='Start Battle';playButton.style.display='block';restartButton.style.display='none';}
else if(state.screen==='draft'){panel(ctx,48,24,1184,104,'#fffdf5','#17313b');ctx.textAlign='center';text(ctx,`STAGE CLEARED  •  $${state.capital} CAPITAL`,640,66,26,'#92400e',1000);text(ctx,'Choose one market offer to swap into your hand of 5',640,100,16,'#1d5c4d',800);chevronPanel(ctx,75,144,1130,372,'#9fdcc0','#7fc7a8');cardRow(state.pack,178,210,294,-1,-1,297,28);text(ctx,'Click an offer to swap  •  H heal $12  •  U upgrade $10  •  S sell selected $8',640,550,16,'#173b35',900);text(ctx,'Space takes the first offer and returns to the market',640,582,15,'#1d5c4d',800);playButton.style.display='block';playButton.textContent='Take First Card';}
else if(state.screen==='pause'){text(ctx,'PAUSED',510,320,52,'#b45309');text(ctx,'Press P to return',540,370,20);}
else {playButton.style.display='none';restartButton.style.display='none';drawBattle();}
  for(const p of state.particles){ctx.globalAlpha=p.life/(p.maxLife||50);ctx.fillStyle=p.color;ctx.fillRect(p.x,p.y,5,5);}ctx.globalAlpha=1;ctx.restore();updateJuice(state);if(new URLSearchParams(location.search).has('shot'))window.__shotReady=true;requestAnimationFrame(render);}
function drawBattle(){
  ctx.textAlign='left'; const boss=state.boss; panel(ctx,18,10,1244,88,'#fffdf5','#17313b');
  text(ctx,boss.name,42,38,23,'#173b35',1000); text(ctx,`BOSS ${state.bossHp}/${boss.hp}`,42,72,16,'#1d5c4d',900); bar(ctx,190,49,250,18,state.bossHp,boss.hp,'#f05d66');
  drawCoinMascot(ctx, state.enemyHand[0]?.ticker || 'BTC', 500, 52, 33);
  text(ctx,`YOU ${state.hp}/${state.maxHp} HP`,930,38,22,'#15803d',1000); bar(ctx,930,50,270,18,state.hp,state.maxHp,'#35d58a'); text(ctx,`CAPITAL $${state.capital}`,930,82,16,'#b45309',900);
  text(ctx,`BRACKET ${state.stage+1}/24`,560,38,19,'#173b35',1000); text(ctx,'● '.repeat(Math.min(24,state.stage+1)),560,74,8,'#f4c95d',900);
  chevronPanel(ctx,28,106,1224,218,'#9fdcc0','#7fc7a8');
  const foeIndex=state.enemyIndex%Math.max(1,state.enemyHand.length), foe=state.enemyHand[foeIndex]||state.enemyHand[0];
  const tell=tellFor(boss,state.enemyIntent||boss.intent);
  ctx.textAlign='left'; text(ctx,'OPPONENT HAND',52,136,18,'#14532d',1000);
  panel(ctx,988,117,246,91,'#fff05a','#17313b',18);text(ctx,'BOSS TELL',1008,143,16,'#14532d',1000);
  ctx.fillStyle=tell.color;ctx.textAlign='left';text(ctx,`${tell.intent}  ${tell.shape} ${tell.suit}`,1008,181,25,'#b91c1c',1000);
  cardRow(state.enemyHand,174,132,140,-1,foeIndex,200,12);
  const label=state.shock?`SHOCK • ${state.shock.toUpperCase()}`:state.banner?`MARKET MOVE • ${state.banner.toUpperCase()}`:'MARKET CALM • READ THE CANDLE';
  ctx.textAlign='center';ctx.fillStyle=state.shock?'#b91c1c':'#92400e';ctx.font='1000 17px system-ui';ctx.fillText(label,640,138,480);
  const opts=[['Q  LONG','#27c77a'],['W  SHORT','#f06b72'],['E  HOLD','#b45309'],[state.leverage?'L  3× ARMED':'L  3× LEVERAGE','#b892ff']];
  opts.forEach((o,i)=>{const x=28+i*310,active=i===3?state.leverage:state.stance===['LONG','SHORT','HOLD'][i];ctx.fillStyle=active?o[1]:'#fffdf5';ctx.beginPath();ctx.roundRect(x,334,286,38,19);ctx.fill();ctx.strokeStyle='#17313b';ctx.lineWidth=2;ctx.stroke();ctx.textAlign='center';text(ctx,o[0],x+143,360,18,active?'#081a28':'#173b35',1000);});
  const weakness={DeFi:'L1 ◆',Meme:'DeFi ⬡',Gaming:'Meme ★',AI:'Gaming ●',L1:'AI ▲'}[boss.theme]||'—';
  const chips=[[`PUMP COMBO x${Math.max(state.combo||0,0)}`,'#ff8a3d'],[`WEAKNESS ${weakness} +40%`,'#ffd94d'],[`FORECAST ${state.forecast==='DUMP'?'▼ DUMP':'▲ PUMP'} +20%`,state.forecast==='DUMP'?'#f06b72':'#27c77a']];
  const chain=chainSnapshot(state);chips.push([`MOONSHOT x5  ${'◆'.repeat(Math.min(chain.length,3))}${'◇'.repeat(Math.max(0,3-chain.length))}`,'#fbbf24']);
  chips.forEach((c,i)=>{const x=28+i*310;ctx.fillStyle=c[1];ctx.beginPath();ctx.roundRect(x,380,286,31,15);ctx.fill();ctx.strokeStyle='#17313b';ctx.lineWidth=2;ctx.stroke();ctx.textAlign='center';text(ctx,c[0],x+143,401,16,'#081a28',1000);});
  chevronPanel(ctx,28,438,1224,274,'#fffdf5','#7fc7a8');cardRow(state.hand,450,190,240,state.selected,-1,134,15);ctx.textAlign='center';text(ctx,'YOUR HAND OF 5  •  SELECT, SET STANCE, THEN TRADE',640,704,14,'#173b35',1000);ctx.textAlign='left';
  if(state.floatDamage&&state.floatLife>0){ctx.save();ctx.globalAlpha=Math.min(1,state.floatLife/16);panel(ctx,510,245,260,58,'#ffe6a9','#e6ad36');ctx.textAlign='center';text(ctx,`IMPACT  −${state.floatDamage}`,640,281,25,'#9f3542',1000);ctx.textAlign='left';ctx.restore();}
}
window.__pump={state,validate:()=>{const c=validateCatalogue(),o=validateOpponents(),m=validateMarket();return {...c,...o,...m,uniqueNames:c.uniqueNames,uniqueBossNames:o.uniqueNames,uniqueShockNames:m.uniqueNames};},playTurn:(cardIndex,stance)=>{state.selected=cardIndex;state.stance=stance;action('play');return state;},forceWin:()=>{state.stage=BOSSES.length-1;state.boss=BOSSES[state.stage];state.bossHp=1;state.capital=999;state.stats.cleared=BOSSES.length-1;action('play');return state;},forceLoss:()=>{state.hp=1;state.capital=999;state.hand[0].change=-30;state.selected=0;state.stance='LONG';state.leverage=true;action('play');return state;},startRun,startBattle};
function stageShot(){const shot=new URLSearchParams(location.search).get('shot');if(!shot)return;if(shot==='cover'){state.screen='title';}
else if(shot==='pack'){state.screen='pack';for(let i=0;i<23;i++)state.rng();state.pack=makePack(state,5);state.pack[4].tier='Mythic';}
else if(shot==='draft'){state.screen='draft';state.stage=3;state.capital=64;state.pack=makePack(state,3);state.hand=makePack(state,5);}
else if(shot==='champion'){state.screen='champion';state.stats.cleared=BOSSES.length;state.stage=BOSSES.length;state.hp=58;state.capital=93;state.stats.biggestPump=24;state.stats.liquidations=1;}
else {state.screen='battle';state.stage=shot==='shock'?6:3;state.boss=BOSSES[state.stage];state.bossHp=shot==='shock'?81:61;state.hp=shot==='shock'?58:76;state.capital=shot==='shock'?71:46;state.hand=makePack(state,5);state.enemyHand=makePack(state,5);state.selected=2;state.enemyIntent=shot==='shock'?'SHORT':'LONG';state.intentNote='COUNTER INTENT TO HIT HARDER';state.turn=shot==='shock'?6:3;
  const moves=shot==='shock'?[-8,12,-34,6,17]:[9,-12,34,-7,16];state.hand.forEach((card,i)=>{card.change=moves[i];card.spark=[moves[i]*-.15,moves[i]*.2,moves[i]*.38,moves[i]*.55,moves[i]*.72,moves[i]*.86,moves[i]*.94,moves[i]];});
  state.enemyHand.forEach((card,i)=>{const values=[15,-9,24,-13,7];card.change=values[i];card.spark=[...values.slice(0,4),...values.slice(1,5)];});state.enemyIntent='SHORT';state.shock=shot==='shock'?'ETF Approval':'';state.banner='';state.floatDamage=shot==='shock'?36:0;state.floatLife=50;state.leverage=shot==='shock';state.combo=3;state.bestCombo=3;state.suitHistory=['L1','L1','L1'];state.suitChain=3;state.bestSuitChain=3;state.moonshotReady=true;state.forecast='PUMP';state.intentNote='MOONSHOT x5 • PUMP COMBO x3';}
}
stageShot();if(state.screen==='champion')juice(state,'win');requestAnimationFrame(render);
