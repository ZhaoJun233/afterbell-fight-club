const keys = new Set();
const profiles = [
  {walk:211,jump:520,light:[.115,.32,12,117],heavy:[.23,.57,21,164],special:[.25,.55,29,0]},
  {walk:278,jump:575,light:[.075,.235,8,109],heavy:[.15,.41,14,153],special:[.15,.37,22,0]}
];
const keymap=[
  {left:'KeyA',right:'KeyD',jump:'KeyW',block:'KeyS',light:'KeyF',heavy:'KeyG',special:'KeyH'},
  {left:'ArrowLeft',right:'ArrowRight',jump:'ArrowUp',block:'ArrowDown',light:'KeyK',heavy:'KeyL',special:'Semicolon'}
];
function newFighter(id) {
  return {id,x:id?910:370,y:0,vy:0,vx:0,face:id?-1:1,hp:100,energy:0,stun:0,move:null,queued:null,
    moving:false,step:0,block:false,combo:0,window:0,pose:'',meterNotice:0,
    hitLight:0,trailHp:100};
}
let fighters=[newFighter(0),newFighter(1)];
let scene='start', frozen=false, paused=false, muted=false, clock=60, time=0, freezeTime=0, shake=0;
let sudden=false, winner=-1, finishReason='', shots=[], bursts=[], damageNumbers=[], intro=0;
let roundNumber=1, rounds=[], cardTime=0;
const winsFor=id=>rounds.filter(round=>round.id===id).length;
let viewZoom=1, viewCenter=640, resultAge=0, shakeDirection=1;
let audioCtx;
const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
function unlockAudio() {
  if(muted)return;
  if(!audioCtx && window.AudioContext)audioCtx=new AudioContext();
  if(audioCtx?.state==='suspended')audioCtx.resume().catch(()=>{});
}
function tone(freq,end,duration,gain,wave='sine',delay=0) {
  if(!audioCtx||muted||audioCtx.state!=='running')return;
  const start=audioCtx.currentTime+delay, osc=audioCtx.createOscillator(), level=audioCtx.createGain();
  osc.type=wave;osc.frequency.setValueAtTime(freq,start);osc.frequency.exponentialRampToValueAtTime(end,start+duration);
  level.gain.setValueAtTime(.0001,start); level.gain.exponentialRampToValueAtTime(gain,start+.008);
  level.gain.exponentialRampToValueAtTime(.0001,start+duration);
  osc.connect(level);level.connect(audioCtx.destination);osc.start(start);osc.stop(start+duration+.01);
}
function bell() {
  for(const [freq,gain] of [[754,.07],[1195,.045],[1934,.026]])tone(freq,freq*.98,.85,gain);
}
function announce(message){document.getElementById('status').textContent=message;}
function begin() {
  if(scene==='start')paintArena();
  rounds=[];
  startRound();
}
function startRound() {
  roundNumber=rounds.length+1;
  fighters=[newFighter(0),newFighter(1)];fighters[0].x=425;fighters[1].x=855;
  scene='play';frozen=false;paused=false;sudden=false;winner=-1;clock=60;intro=1;
  shots=[];bursts=[];damageNumbers=[];shake=0;freezeTime=0;time=0;keys.clear();
  viewZoom=1;viewCenter=640;resultAge=0;
  announce((roundNumber===3?'Final round':'Round '+roundNumber)+'. Fight!');bell();syncControls();
}
function finish(id,reason) {
  rounds.push({id,reason});
  winner=id;finishReason=reason;shots=[];bursts=[];damageNumbers=[];freezeTime=0;shake=0;paused=false;keys.clear();
  scene=winsFor(id)===2?'end':'between';
  cardTime=2.4;
  // Leave space between the winner and the fallen fighter, even for a corner KO.
  const win=fighters[id],lose=fighters[1-id],left=win.x<=lose.x;
  win.x=left?291:989;lose.x=left?869:411;win.face=left?1:-1;lose.face=-win.face;
  resultAge=0;
  for(const f of fighters){f.pose=f.id===id?'win':f.hp===0?'down':'';f.move=null;f.stun=0;f.block=false;f.y=0;f.moving=false;f.hitLight=0;f.trailHp=f.hp;}
  bell();
  announce(kits[id].name+' wins '+(scene==='end'?'the match':'round '+roundNumber)+' by '+reason+'. '+
    (scene==='end'?'Press R for a rematch.':(roundNumber===2?'Final round':'Round 2')+' up next.'));
  syncControls();
}
function makeMove(f,kind) {
  if(kind==='special' && f.energy<100){f.meterNotice=.8;return;}
  const [startup,total,damage,range]=profiles[f.id][kind];
  if(kind==='special')f.energy=0;
  f.move={kind,startup,total,damage,range,elapsed:0,spent:false}; f.block=false;f.moving=false;
  tone(kind==='heavy'?180:270,65,.09,.017,'triangle');
}
function action(id,kind) {
  if(scene!=='play'||paused||fighters.some(f=>f.hp===0))return;
  frozen=false;
  const f=fighters[id];
  if(kind==='jump') {
    if(f.y===0&&!f.stun&&!f.move){f.vy=profiles[id].jump;f.y=.01;f.block=false;tone(140,240,.09,.024,'triangle');}
  } else if(['light','heavy','special'].includes(kind)){
    if(!f.stun&&!f.move)makeMove(f,kind);
    else f.queued={kind,life:.13};
  }
}
function strike(a,b,kind,damage) {
  const blocked=b.block && b.y<1;
  const dealt=blocked?Math.max(1,Math.round(damage*.19)):damage;
  b.trailHp=Math.max(b.trailHp,b.hp);
  const lost=Math.min(b.hp,dealt);
  b.hp-=lost;
  b.hitLight=blocked?0:.12;
  const dir=Math.sign(b.x-a.x)||a.face;
  b.vx=dir*(blocked?85:kind==='light'?120:240);
  b.stun=blocked?.065:kind==='light'?.17:.28;
  b.move=null;b.moving=false;
  if(!blocked){a.combo=a.window>0?a.combo+1:1;a.window=.94;b.combo=0;b.window=0;}
  if(blocked){a.combo=0;a.window=0;}
  a.energy=clamp(a.energy+(blocked?8:kind==='heavy'?23:16),0,100);
  b.energy=clamp(b.energy+(blocked?6:kind==='heavy'?15:10),0,100);
  const height=kind==='special'?171:(kind==='heavy'?138:171)+clamp(a.y-b.y,-55,55);
  const y=ground-b.y-height;
  bursts.push({x:b.x-dir*12,y,age:0,life:blocked?.22:.34,dir,blocked,id:a.id,kind});
  if(lost){
    damageNumbers=damageNumbers.filter(n=>n.id!==a.id);
    damageNumbers.push({x:b.x+dir*101,y:y-32,lost,blocked,id:a.id,age:0,life:.68});
  }
  // A light jab holds for about three 60 Hz frames; a heavy clean hit holds longer.
  freezeTime=Math.max(freezeTime,blocked?.025:Math.min(.115,.031+dealt*.0031));
  shake=Math.max(shake,blocked?1:Math.min(9,dealt*.32));shakeDirection=dir;
  if(!blocked && kind!=='light')tone(82,36,.19,.10,'sine',.014);
  tone(blocked?328:135,blocked?120:39,blocked?.1:.16,.12,blocked?'triangle':'sine');
  tone(blocked?650:175,59,.075,.038,'sawtooth');
}
function updateFighter(f,enemy,dt) {
  f.stun=Math.max(0,f.stun-dt);f.window=Math.max(0,f.window-dt);f.meterNotice=Math.max(0,f.meterNotice-dt);
  f.hitLight=Math.max(0,f.hitLight-dt);
  if(!f.hitLight)f.trailHp=Math.max(f.hp,f.trailHp-68*dt);
  if(!f.window)f.combo=0;
  if(f.queued){f.queued.life-=dt;if(f.queued.life<=0)f.queued=null;}
  if(!f.move&&!f.stun) {
    f.face=enemy.x>=f.x?1:-1;
    if(f.queued){makeMove(f,f.queued.kind);f.queued=null;}
  }
  const map=keymap[f.id];
  const dir=Number(keys.has(map.right))-Number(keys.has(map.left));
  f.block=keys.has(map.block)&&!f.move&&f.y===0;
  f.moving=Boolean(dir&&!f.stun&&!f.move&&!f.block);
  if(f.moving){f.x+=dt*dir*profiles[f.id].walk*(f.y>0?.85:1);f.step+=dt*11;}
  f.x+=f.vx*dt;f.vx*=Math.exp(-9*dt);
  if(f.y>0||f.vy>0) {f.vy-=dt*1390;f.y=Math.max(0,f.y+f.vy*dt);if(!f.y)f.vy=0;}
  f.x=clamp(f.x,98,1182);
  if(f.move)f.move.elapsed+=dt;
}
function tick(dt) {
  if(frozen||paused)return;
  if(freezeTime>0){freezeTime-=dt;return;}
  time+=dt;
  if(scene==='end'){resultAge=Math.min(1,resultAge+dt);return;}
  if(scene==='between'){
    cardTime-=dt;
    if(cardTime<=0)startRound();
    return;
  }
  if(scene!=='play')return;
  // Hold the decisive contact pose for the same hit-stop as a live exchange.
  if(fighters[0].hp===0||fighters[1].hp===0){
    finish(fighters[0].hp>0?0:1,'KNOCKOUT');return;
  }
  intro=Math.max(0,intro-dt);shake=Math.max(0,shake-38*dt);
  for(const b of bursts)b.age+=dt;bursts=bursts.filter(b=>b.age<b.life);
  for(const n of damageNumbers)n.age+=dt;damageNumbers=damageNumbers.filter(n=>n.age<n.life);
  const [a,b]=fighters;
  updateFighter(a,b,dt);updateFighter(b,a,dt);
  const gap=b.x-a.x,overlap=75-Math.abs(gap);
  if(overlap>0 && Math.abs(a.y-b.y)<98) {
    const d=Math.sign(gap)||a.face;
    a.x=clamp(a.x-overlap*d*.5,98,1182);b.x=clamp(b.x+overlap*d*.5,98,1182);
  }
  // Collect both players' active hits before resolving either, permitting trades.
  const hits=[];
  for(const f of fighters) {
    const m=f.move,target=fighters[1-f.id];
    if(!m||m.spent||m.elapsed<m.startup)continue;
    if(m.kind==='special'){
      shots.push({x:f.x+f.face*74,y:ground-f.y-153,dir:f.face,id:f.id,damage:m.damage,age:0});
      tone(490,68,.28,.065,'sawtooth');m.spent=true;
    } else if(m.elapsed<m.startup+.09 && (target.x-f.x)*f.face>=0 && Math.abs(target.x-f.x)<=m.range && Math.abs(target.y-f.y)<84) {
      hits.push([f,target,m.kind,m.damage]);m.spent=true;
    }
  }
  for(const s of shots){
    s.x+=s.dir*(s.id?650:550)*dt;s.age+=dt;
    const target=fighters[1-s.id],feet=ground-target.y;
    if(Math.abs(s.x-target.x)<41 && s.y>feet-207 && s.y<feet-13){hits.push([fighters[s.id],target,'special',s.damage]);s.dead=true;}
  }
  shots=shots.filter(s=>!s.dead&&s.x>10&&s.x<1270);
  for(const hit of hits)strike(...hit);
  // Ease a ringside camera toward close exchanges while retaining both fighters.
  const close=clamp((610-Math.abs(a.x-b.x))/460,0,1);
  const follow=1-Math.exp(-5*dt);
  viewZoom+=(1+.60*close-viewZoom)*follow;
  const half=623/viewZoom, midpoint=(a.x+b.x)/2;
  viewCenter+=(clamp(midpoint,17+half,1263-half)-viewCenter)*follow;
  for(const f of fighters)if(f.move && f.move.elapsed>=f.move.total)f.move=null;
  clock=Math.max(0,clock-dt);
  if(a.hp===0&&b.hp===0){sudden=true;a.hp=b.hp=1;announce('Double knockdown. Next clean lead wins.');}
  else if(a.hp===0||b.hp===0)return;
  else if((clock===0||sudden) && a.hp!==b.hp)finish(a.hp>b.hp?0:1,sudden?'SUDDEN DEATH':'DECISION');
  else if(clock===0&&!sudden){sudden=true;bell();announce('Health tied. Sudden death. Next lead wins.');}
}
function stageShot(which) {
  if(!['start','play','end'].includes(which))return;
  if(which==='start'){time=26.25;frozen=true;return;}
  // Replay ordinary inputs on the same 120 Hz clock as the live match.
  const advance=frames=>{for(let i=0;i<frames;i++)tick(1/120);};
  function walk(frames,...codes){
    for(const code of codes)keys.add(code);
    advance(frames);
    for(const code of codes)keys.delete(code);
  }
  function attack(id,kind,frames){action(id,kind);advance(frames);}
  function redFinish(){
    keys.add(keymap[0].right);
    for(let i=0;i<5;i++)attack(0,'heavy',98);
    keys.clear();
  }
  begin();
  walk(100,keymap[0].right,keymap[1].left);
  redFinish();advance(296);
  walk(100,keymap[0].right,keymap[1].left);
  advance(18*120);
  // Ji-Feng closes in. A-Yan answers with two jabs and a kick.
  for(let i=0;i<3;i++){
    if(i)walk(14,keymap[1].left);
    attack(1,i===2?'light':'heavy',82);
  }
  walk(14,keymap[0].right);
  attack(0,'light',53);attack(0,'light',53);
  walk(19,keymap[0].left);
  attack(0,'heavy',46);
  if(which==='end'){
    advance(78);walk(33,keymap[1].left);attack(1,'heavy',82);
    advance(Math.ceil(clock*120)+320);
    walk(100,keymap[0].right,keymap[1].left);
    attack(1,'heavy',75);walk(16,keymap[1].left);attack(1,'heavy',75);
    walk(42,keymap[0].right);
    redFinish();
    advance(120);
  }
  frozen=true;
}
