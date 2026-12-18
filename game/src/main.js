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
function newState(){const rng=random;return{rng,screen:'title',stage:0,turn:0,hand:[],enemyHand:[],pack:[],selected:0,stance:'LONG',leverage:false,hp:100,maxHp:100,bossHp:72,capital:25,boss:BOSSES[0],enemyIndex:0,shock:'',banner:'',lastDamage:0,floatDamage:0,stats:{cleared:0,biggestPump:0,liquidations:0},shake:0,particles:[],flash:'',paused:false};}
const state=newState(),audio=createAudio();
function startRun(){Object.assign(state,newState());state.screen='pack';state.pack=makePack(state,5);state.banner='YOUR FIRST FIVE';playButton.style.display='none';status.textContent='Opening pack. Click a card to add it to your deck.';audio.play('deal');}
function startBattle(){state.hand=state.pack.splice(0,5);state.enemyHand=makePack(state,5);state.boss=BOSSES[state.stage];state.bossHp=state.boss.hp;state.screen='battle';state.turn=0;state.enemyIndex=0;state.banner='';state.shock='';}
function action(type, value) {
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
      return startBattle();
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
    if (y > 280) {
      const index = Math.max(0, Math.min(4, Math.floor((x - 125) / 205)));
      if (state.pack[index]) state.selected = index;
      if (x > 1110 && y > 630) startBattle();
    }
    return;
  }
  if (state.screen === 'draft') {
    if (y > 400) {
      const index = Math.min(2, Math.max(0, Math.floor((x - 180) / 320)));
      takePackCard(state, index);
      startBattle();
    }
    return;
  }
  if (state.screen === 'battle') {
    if (y > 480) {
      state.selected = Math.max(0, Math.min(4, Math.floor((x - 35) / 242)));
      return;
    }
    if (y > 410) {
      if (x < 350) state.stance = 'LONG';
      else if (x < 670) state.stance = 'SHORT';
      else if (x < 940) state.stance = 'HOLD';
      else state.leverage = !state.leverage;
      return;
    }
    if (x > 1050 && y < 320) action('play');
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
  ctx.fillStyle='#071321';ctx.fillRect(0,0,1280,720);
  const spot=ctx.createRadialGradient(640,320,25,640,340,760);spot.addColorStop(0,'rgba(49,102,127,.32)');spot.addColorStop(1,'rgba(3,9,17,.15)');ctx.fillStyle=spot;ctx.fillRect(0,0,1280,720);
  ctx.strokeStyle='rgba(34,68,87,.34)';ctx.lineWidth=1;for(let x=0;x<1280;x+=50){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,720);ctx.stroke();}for(let y=0;y<720;y+=50){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(1280,y);ctx.stroke();}
  ctx.save();ctx.globalAlpha=.055;ctx.strokeStyle='#79d8ee';ctx.lineWidth=18;ctx.beginPath();ctx.arc(640,355,275,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.arc(640,355,235,0,Math.PI*2);ctx.stroke();ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='1000 190px system-ui';ctx.fillStyle='#79d8ee';ctx.fillText('₿',640,355);ctx.restore();
}
function cardRow(cards,y,w=205,h=142,selectedIndex=-1,telegraphIndex=-1){const gap=(1190-cards.length*w)/(cards.length-1||1);cards.forEach((c,i)=>drawCard(ctx,c,45+i*(w+gap),y,w,h,selectedIndex===i,1,telegraphIndex===i));}
function render(){resize();ctx.save();const shake=state.shake;ctx.translate((random()-.5)*shake,(random()-.5)*shake);background();if(state.screen==='title'){drawTitle(ctx,1280,720);cardRow(COINS.slice(0,5),390,180,150);playButton.style.display='block';restartButton.style.display='none';}
else if(state.screen==='champion'||state.screen==='loss'){drawEnd(ctx,1280,720,state,state.screen==='champion');restartButton.style.display='block';playButton.style.display='none';}
else if(state.screen==='pack'){
  const grad=ctx.createRadialGradient(640,390,20,640,390,520);grad.addColorStop(0,'rgba(62,124,152,.22)');grad.addColorStop(1,'rgba(5,13,22,0)');ctx.fillStyle=grad;ctx.fillRect(0,0,1280,720);
  text(ctx,'PUMP OR PERISH',640,74,66,'#f7fbff',1000);text(ctx,'60 / 8 / 12  •  60 COINS  •  8 BOSSES  •  12 SHOCKS',640,116,20,'#9dec69',900);text(ctx,'YOUR FIRST FIVE • PICK A COIN FOR YOUR DECK',640,150,17,'#d9e4eb',800);
  ctx.save();ctx.translate(640,398);ctx.rotate(-.06);const wrap=ctx.createLinearGradient(-360,-180,360,180);wrap.addColorStop(0,'#294e69');wrap.addColorStop(.45,'#9d6b30');wrap.addColorStop(.7,'#3a5268');wrap.addColorStop(1,'#182c40');ctx.fillStyle=wrap;ctx.strokeStyle='#e9c36b';ctx.lineWidth=3;ctx.beginPath();ctx.roundRect(-355,-158,710,316,28);ctx.fill();ctx.stroke();ctx.globalAlpha=.23;ctx.strokeStyle='#fff0b8';ctx.lineWidth=2;for(let k=-340;k<360;k+=18){ctx.beginPath();ctx.moveTo(k,-150);ctx.lineTo(k+210,150);ctx.stroke();}ctx.restore();
  const startX=132,cardW=192,cardH=282,gap=17;state.pack.forEach((c,i)=>{const px=startX+i*(cardW+gap),angle=(i-2)*.055;ctx.save();ctx.translate(px+cardW/2,370+(Math.abs(i-2)*5));ctx.rotate(angle);drawCard(ctx,c,-cardW/2,-cardH/2,cardW,cardH,state.selected===i);ctx.restore();});
  ctx.save();ctx.textAlign='center';text(ctx,'CLICK A CARD - SPACE TO ENTER THE MARKET',640,574,18,'#a9ec62',900);text(ctx,'LEVERAGE  •  RUG PULLS  •  PACK OPENINGS',640,612,16,'#c4d3de',800);ctx.restore();playButton.textContent='Start Battle';playButton.style.display='block';restartButton.style.display='none';}
else if(state.screen==='draft'){text(ctx,`STAGE CLEARED  •  $${state.capital} CAPITAL`,44,75,28,'#ffd166');text(ctx,'Choose a pack card to swap into your 5',44,112,18);cardRow(state.pack,250,260,190);text(ctx,'CLICK OFFER TO SWAP   •   H HEAL $12   •   U UPGRADE $10   •   S SELL SELECTED $8',40,530,15,'#b9c9d5');text(ctx,'Press Space to take first card and continue',440,600,20,'#9dec69');playButton.style.display='block';playButton.textContent='Take First Card';}
else if(state.screen==='pause'){text(ctx,'PAUSED',510,320,52,'#ffd166');text(ctx,'Press P to return',540,370,20);}
else {playButton.style.display='none';restartButton.style.display='none';drawBattle();}
for(const p of state.particles){ctx.globalAlpha=p.life/34;ctx.fillStyle=p.color;ctx.fillRect(p.x,p.y,5,5);}ctx.globalAlpha=1;ctx.restore();updateJuice(state);if(new URLSearchParams(location.search).has('shot'))window.__shotReady=true;requestAnimationFrame(render);}
function drawBattle(){
  const boss=state.boss;ctx.fillStyle='rgba(10,26,39,.88)';ctx.beginPath();ctx.roundRect(16,10,1248,92,16);ctx.fill();ctx.strokeStyle='rgba(95,137,160,.5)';ctx.stroke();
  ctx.fillStyle='#182b3a';ctx.beginPath();ctx.arc(45,41,25,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#ffd166';ctx.lineWidth=2;ctx.stroke();ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#ffd166';ctx.font='900 10px system-ui';ctx.fillText(boss.portrait,45,41);ctx.textAlign='left';ctx.textBaseline='alphabetic';
  text(ctx,boss.name,80,35,21,'#ffd166');text(ctx,`BOSS HP ${state.bossHp}/${boss.hp}`,80,68,16);bar(ctx,225,44,245,18,state.bossHp,boss.hp,'#ff6472');
  text(ctx,`YOU  ${state.hp}/${state.maxHp} HP`,970,35,20,'#8be28b');bar(ctx,970,45,270,17,state.hp,state.maxHp,'#83df69');text(ctx,`CAPITAL  $${state.capital}`,970,82,17,'#ffd166');
  text(ctx,`BRACKET  ${state.stage+1}/8`,535,29,16,'#fff');BOSSES.forEach((b,i)=>{ctx.fillStyle=i<state.stage?'#556d63':i===state.stage?'#ffd166':'#314555';ctx.beginPath();ctx.arc(555+i*24,56,7,0,Math.PI*2);ctx.fill();});
  if(state.shock)text(ctx,state.shock.toUpperCase()+'!',470,125,24,'#ff6472',950);else if(state.banner)text(ctx,state.banner,470,125,23,'#ffd166',950);
  const foeIndex=state.enemyIndex%state.enemyHand.length;const foe=state.enemyHand[foeIndex]||state.enemyHand[0];
  text(ctx,`TELEGRAPH  ${foe?.ticker||'—'}  /  ${state.enemyIntent||boss.intent}`,470,148,17,'#f7fbff');cardRow(state.enemyHand,157,220,150,-1,foeIndex);
  drawChart(ctx,430,315,420,136,state.hand[state.selected]||COINS[0],state.turn);
  text(ctx,'LONG: green pumps hit harder  •  SHORT: red dumps hit harder',640,470,15,'#c7d5df');
  const opts=[['Q  LONG','#74df83'],['W  SHORT','#ff7b80'],['E  HOLD / STAKE','#ffd166'],[state.leverage?'L  3x ARMED':'L  3x LEVERAGE','#d39bff']];
  opts.forEach((o,i)=>{const x=28+i*310,active=i===3?state.leverage:state.stance===['LONG','SHORT','HOLD'][i];ctx.fillStyle=active?'#284b45':'#14283a';ctx.strokeStyle=active?o[1]:'#435b6d';ctx.lineWidth=active?2:1;ctx.beginPath();ctx.roundRect(x,480,286,32,9);ctx.fill();ctx.stroke();text(ctx,o[0],x+12,502,15,o[1]);});
  cardRow(state.hand,518,220,148,state.selected,-1);text(ctx,'CLICK COIN  •  SPACE TO TRADE',30,704,15,'#d0dce5');
  if(state.floatDamage){text(ctx,`−${state.floatDamage}`,640,300,32,'#fff',1000);state.floatDamage=0;}
}

window.__pump={state,validate:()=>({...validateCatalogue(),bosses:BOSSES.length,events:SHOCKS.length}),playTurn:(cardIndex,stance)=>{state.selected=cardIndex;state.stance=stance;action('play');return state;},startRun,startBattle};
function stageShot(){const shot=new URLSearchParams(location.search).get('shot');if(!shot)return;if(shot==='pack'){state.screen='pack';state.pack=makePack(state,5);state.pack[4].tier='Mythic';}
else if(shot==='champion'){state.screen='champion';state.stats.cleared=8;state.stage=8;state.hp=0;state.capital=93;state.stats.biggestPump=24;}
else {state.screen='battle';state.stage=shot==='shock'?6:3;state.boss=BOSSES[state.stage];state.bossHp=shot==='shock'?81:61;state.hp=shot==='shock'?58:76;state.capital=shot==='shock'?71:46;state.hand=makePack(state,5);state.enemyHand=makePack(state,5);state.selected=2;state.turn=shot==='shock'?6:3;
  const moves=shot==='shock'?[-8,12,-34,6,17]:[9,-12,34,-7,16];state.hand.forEach((card,i)=>{card.change=moves[i];card.spark=[moves[i]*-.15,moves[i]*.2,moves[i]*.38,moves[i]*.55,moves[i]*.72,moves[i]*.86,moves[i]*.94,moves[i]];});
  state.enemyHand.forEach((card,i)=>{const values=[15,-9,24,-13,7];card.change=values[i];card.spark=[...values.slice(0,4),...values.slice(1,5)];});state.enemyIntent='SHORT';state.shock=shot==='shock'?'ETF Approval':'Short Squeeze';state.banner=shot==='shock'?'RUG WARNING • 2/3':'MARKET SURGE';state.floatDamage=shot==='shock'?36:0;state.leverage=shot==='shock';}
}
stageShot();requestAnimationFrame(render);
