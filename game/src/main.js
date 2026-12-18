// Pump or Perish boots the simulated market, deals a five-coin deck, resolves telegraphed boss turns,
// and draws the title, pack, battle, draft, pause, and run recap screens on one responsive canvas.
import { COINS, SUITS, validateCatalogue } from './coins.js';
import { BOSSES, nextIntent } from './opponents.js';
import { tickMarket, SHOCKS } from './market.js';
import { resolveTurn } from './battle.js';
import { makePack, takePackCard, heal, upgrade, sellCard } from './pack-draft.js';
import { drawCard } from './card-renderer.js';
import { drawChart } from './chart.js';
import { text, bar } from './hud.js';
import { drawTitle, drawEnd } from './screens.js';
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
    if (state.screen === 'pack') state.hover = value.y >= 183 && value.y <= 470 ? Math.max(0, Math.min(4, Math.floor((value.x - 76) / 229))) : -1;
    else if (state.screen === 'draft') state.hover = value.y >= 174 && value.y <= 493 ? Math.max(0, Math.min(2, Math.floor((value.x - 282) / 260))) : -1;
    else if (state.screen === 'battle' && value.y >= 464) state.hover = Math.max(0, Math.min(4, Math.floor((value.x - 102) / 218)));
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
    if (y >= 183 && y <= 470) { const index = Math.max(0, Math.min(4, Math.floor((x - 76) / 229))); if (state.pack[index]) state.selected = index; }
    return;
  }
  if (state.screen === 'draft') {
    if (y >= 174 && y <= 493) { const index = Math.min(2, Math.max(0, Math.floor((x - 282) / 260))); takePackCard(state, index); }
    return;
  }
  if (state.screen === 'battle') {
    if (y >= 464) {
      state.selected = Math.max(0, Math.min(4, Math.floor((x - 102) / 218)));
      return;
    }
    if (y >= 424 && y <= 458) {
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
  panel(ctx,56,28,1168,105,'#f7fff8','#469d7e');ctx.textAlign='center';text(ctx,'FIRST FIVE  •  PICK A COIN FOR YOUR DECK',640,69,28,'#1c5948',1000);text(ctx,'60 COINS  •  5 TIERS  •  A NEW MARKET RUN',640,105,16,'#477264',800);
  panel(ctx,48,151,1184,365,'#4bb494','#258a70');cardRow(state.pack,183,205,287,state.selected,-1,76,24);
  ctx.textAlign='center';text(ctx,'SELECT A CARD  •  SPACE OR START BATTLE',640,557,19,'#154d3f',950);text(ctx,'Leverage magnifies every pump and every rug pull.',640,589,16,'#285f4e',800);playButton.textContent='Start Battle';playButton.style.display='block';restartButton.style.display='none';}
else if(state.screen==='draft'){panel(ctx,48,28,1184,104,'#f7fff8','#469d7e');ctx.textAlign='center';text(ctx,`STAGE CLEARED  •  $${state.capital} CAPITAL`,640,70,26,'#1c5948',1000);text(ctx,'Choose one market offer to swap into your hand of 5',640,105,16,'#477264',800);panel(ctx,75,150,1130,366,'#4bb494','#258a70');cardRow(state.pack,174,228,319,-1,-1,282,32);text(ctx,'Click an offer to swap  •  H heal $12  •  U upgrade $10  •  S sell selected $8',640,550,16,'#154d3f',900);text(ctx,'Space takes the first offer and returns to the market',640,582,15,'#285f4e',800);playButton.style.display='block';playButton.textContent='Take First Card';}
else if(state.screen==='pause'){text(ctx,'PAUSED',510,320,52,'#ffd166');text(ctx,'Press P to return',540,370,20);}
else {playButton.style.display='none';restartButton.style.display='none';drawBattle();}
for(const p of state.particles){ctx.globalAlpha=p.life/34;ctx.fillStyle=p.color;ctx.fillRect(p.x,p.y,5,5);}ctx.globalAlpha=1;ctx.restore();updateJuice(state);if(new URLSearchParams(location.search).has('shot'))window.__shotReady=true;requestAnimationFrame(render);}
function panel(ctx,x,y,w,h,fill='#f8fff8',stroke='#469d7e'){ctx.fillStyle=fill;ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(x,y,w,h,16);ctx.fill();ctx.stroke();}
function drawBattle(){
  ctx.textAlign='left';const boss=state.boss;panel(ctx,18,10,1244,82,'#f8fff8','#469d7e');
  text(ctx,boss.name,40,37,21,'#275b49',1000);text(ctx,`BOSS  ${state.bossHp}/${boss.hp}`,40,70,15,'#526d61',900);bar(ctx,202,37,206,18,state.bossHp,boss.hp,'#dc5b54');
  text(ctx,`YOU  ${state.hp}/${state.maxHp} HP`,956,37,19,'#16834d',1000);bar(ctx,956,48,250,16,state.hp,state.maxHp,'#36ad69');text(ctx,`CAPITAL  $${state.capital}`,956,79,15,'#94640c',900);
  text(ctx,`BRACKET ${state.stage+1}/8`,540,37,17,'#275b49',950);BOSSES.forEach((b,i)=>{ctx.fillStyle=i<state.stage?'#16834d':i===state.stage?'#e5a925':'#bed1c8';ctx.beginPath();ctx.arc(563+i*22,66,6,0,Math.PI*2);ctx.fill();});
  const foeIndex=state.enemyIndex%state.enemyHand.length,foe=state.enemyHand[foeIndex]||state.enemyHand[0];
  panel(ctx,28,100,1224,230,'#4bb494','#258a70');
  // Shock banner gets its own pill row; the opponent label sits below it,
  // clear of the banner and clear of the cards. Nothing overlaps.
  {const label=state.shock?`MARKET SHOCK  •  ${state.shock.toUpperCase()}  •  AFFECTED CARDS`:state.banner?`MARKET MOVE  •  ${state.banner.toUpperCase()}`:'MARKET CALM  •  NO SHOCK THIS TURN';ctx.font='1000 15px system-ui';const bw=Math.min(760,ctx.measureText(label).width+56);ctx.fillStyle=state.shock?'#b64342':state.banner?'#94640c':'#2e7d63';ctx.beginPath();ctx.roundRect(640-bw/2,108,bw,27,14);ctx.fill();ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label,640,122);ctx.textBaseline='alphabetic';ctx.textAlign='left';}
  ctx.textAlign='center';text(ctx,`OPPONENT HAND  •  TELEGRAPH ${foe?.ticker||'—'} / ${state.enemyIntent||boss.intent}`,640,154,16,'#0f4a3a',950);cardRow(state.enemyHand,162,130,162,-1,foeIndex,283,16);
  panel(ctx,260,336,760,84,'#f8fff8','#469d7e');drawChart(ctx,425,343,430,54,state.hand[state.selected]||COINS[0],state.turn);
  ctx.textAlign='center';text(ctx,`Stage ${state.stage+1}: ${boss.name}  •  Long beats pumps  •  Short beats dumps`,640,414,14,'#285f4e',900);
  const opts=[['Q  LONG','#16834d'],['W  SHORT','#c83f46'],['E  HOLD / STAKE','#94640c'],[state.leverage?'L  3× ARMED':'L  3× LEVERAGE','#7549ad']];
  opts.forEach((o,i)=>{const x=28+i*310,active=i===3?state.leverage:state.stance===['LONG','SHORT','HOLD'][i];ctx.fillStyle=active?'#f0fff1':'#f8fff8';ctx.strokeStyle=active?o[1]:'#9dbdb0';ctx.lineWidth=active?3:1.5;ctx.beginPath();ctx.roundRect(x,426,286,31,10);ctx.fill();ctx.stroke();ctx.textAlign='center';text(ctx,o[0],x+143,446,15,o[1],1000);ctx.textAlign='left';});
  panel(ctx,28,464,1224,248,'#4bb494','#258a70');cardRow(state.hand,472,186,206,state.selected,state.shock?2:-1,119,28);ctx.textAlign='center';text(ctx,'YOUR HAND OF 5  •  SELECT A COIN, SET YOUR STANCE, THEN TRADE',640,700,14,'#0f4a3a',950);ctx.textAlign='left';
  if(state.floatDamage){panel(ctx,520,285,240,54,'#fff8e9','#d99b17');text(ctx,`DAMAGE  −${state.floatDamage}`,640,319,24,'#a43c39',1000);state.floatDamage=0;}
}

window.__pump={state,validate:()=>({...validateCatalogue(),bosses:BOSSES.length,events:SHOCKS.length}),playTurn:(cardIndex,stance)=>{state.selected=cardIndex;state.stance=stance;action('play');return state;},startRun,startBattle};
function stageShot(){const shot=new URLSearchParams(location.search).get('shot');if(!shot)return;if(shot==='cover'){state.screen='title';}
else if(shot==='pack'){state.screen='pack';state.pack=makePack(state,5);state.pack[4].tier='Mythic';}
else if(shot==='champion'){state.screen='champion';state.stats.cleared=8;state.stage=8;state.hp=0;state.capital=93;state.stats.biggestPump=24;}
else {state.screen='battle';state.stage=shot==='shock'?6:3;state.boss=BOSSES[state.stage];state.bossHp=shot==='shock'?81:61;state.hp=shot==='shock'?58:76;state.capital=shot==='shock'?71:46;state.hand=makePack(state,5);state.enemyHand=makePack(state,5);state.selected=2;state.turn=shot==='shock'?6:3;
  const moves=shot==='shock'?[-8,12,-34,6,17]:[9,-12,34,-7,16];state.hand.forEach((card,i)=>{card.change=moves[i];card.spark=[moves[i]*-.15,moves[i]*.2,moves[i]*.38,moves[i]*.55,moves[i]*.72,moves[i]*.86,moves[i]*.94,moves[i]];});
  state.enemyHand.forEach((card,i)=>{const values=[15,-9,24,-13,7];card.change=values[i];card.spark=[...values.slice(0,4),...values.slice(1,5)];});state.enemyIntent='SHORT';state.shock=shot==='shock'?'ETF Approval':'';state.banner='';state.floatDamage=shot==='shock'?36:0;state.leverage=shot==='shock';}
}
stageShot();requestAnimationFrame(render);
