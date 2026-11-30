const guideColumns=[42,130,220,311,408,491,573];
const commands=['left','right','jump','block','light','heavy','special'];
const keyLabels=[['A','D','W','S','F','G','H'],['←','→','↑','↓','K','L',';']];
const keyNames=['LEFT','RIGHT','JUMP','GUARD','JAB','KICK','SPECIAL'];
let hover='';
function iconSound(x,y) {
  poly([x,y-3,x+4,y-3,x+9,y-8,x+9,y+8,x+4,y+3,x,y+3],cream);
  if(muted){line([x+13,y-4,x+20,y+4],red,2);line([x+20,y-4,x+13,y+4],red,2);}
  else {line([x+12,y-4,x+15,y,x+12,y+4],cream,1.6);line([x+16,y-8,x+21,y,x+16,y+8],cream,1.6);}
}
function masthead() {
  rect(0,0,1280,760,'#151a1c');stripes(22,16,.98,red);
  type('AFTERBELL',60,31,20,cream,{weight:900,italic:true,space:-.8});
  rect(185,17,1,15,'#58615c');mono('FIGHT CLUB',201,30,11,'#b3bab1');
  rect(550,22,6,6,teal);mono('LOCAL VERSUS',567,30,11,cream);
  if(scene==='play'){mono(paused?'RESUME':'PAUSE',1034,30,11,hover==='pause'?cream:'#b9bdb2');rect(1106,17,1,15,'#424d4c');}
  iconSound(1130,25);mono(muted?'SOUND OFF':'SOUND ON',1162,30,11,hover==='sound'?teal:cream);
}
function cornerFrames() {
  for(const [x,y,dx,dy] of [[17,52,1,1],[1263,52,-1,1],[17,580,1,-1],[1263,580,-1,-1]]) {
    line([x,y+dy*16,x,y,x+dx*21,y],'#c2c4af',2);
  }
}
function actionButton(label,hint,x,y,w) {
  const fill=hover==='primary'?'#fff0d4':'#ebdfbb';
  poly([x+6,y,x+w,y,x+w,y+34,x+w-6,y+40,x,y+40,x,y+6],fill,'#242c2a',2);
  poly([x+15,y+11,x+25,y+20,x+15,y+29],'#323632');
  type(label,x+36,y+26,17,'#242d2d',{weight:900,space:.15});
  const hintW=hint.length>1?49:23;
  rect(x+w-hintW-10,y+9,hintW,22,'#c8bf9f');mono(hint,x+w-hintW/2-10,y+24,10,'#303831','center',.6);
}
function headerTag(text,x,y,col) {
  mono(text,x,y,12,col,'center',2.1);
}
function cornerPoster(id) {
  const p=kits[id], near=id?1230:50, sign=id?-1:1, align=id?'right':'left';
  ink.save();ink.translate(near,0);ink.scale(sign,1);
  poly([-33,52,287,52,267,172,-33,221],p.gear);
  poly([-33,61,280,61,259,166,-33,213],'#121d27');
  poly([-33,183,196,163,259,147,255,169,-33,213],p.accent);
  poly([-33,414,195,390,184,525,-33,547],'#101921f5');
  poly([-33,414,195,390,194,394,-33,418],p.accent);
  ink.restore();
  mono(id?'P2  /  BLUE CORNER':'P1  /  RED CORNER',near,87,15,p.accent,align,1.6);
  type(p.name,near,150,id?59:64,cream,{weight:900,italic:true,squeeze:.88,align,space:-2});
  type(p.han,id?1024:232,146,28,p.accent,{align,font:'"Noto Sans CJK SC",sans-serif'});
  const stats=id?[3,5,4]:[5,3,5], labels=['POWER','SPEED','RANGE'];
  const x=id?1060:44;
  for(let row=0;row<3;row++){
    const y=437+row*22;
    mono(labels[row],x,y,14,cream,'left',.7);
    for(let k=0;k<5;k++){
      const dx=x+63+k*22;
      poly([dx+3,y-10,dx+21,y-10,dx+18,y,dx,y],k<stats[row]?p.accent:'#39464c');
    }
  }
  mono(id?'K JAB  /  ; FIREBALL':'G KICK  /  H FIREBALL',x,514,13,p.accent,'left',.3);
}
function titleScene() {
  rect(17,52,1246,495,gradient(17,52,1263,510,[[0,'#aa342e59'],[.43,'#0d18221a'],[.58,'#0d18221a'],[1,'#14676577']]));
  poly([362,60,955,60,918,221,324,221],'#101923f5');
  poly([362,60,538,60,531,65,361,65],red);
  poly([747,216,919,216,918,221,740,221],teal);
  mono('MIDNIGHT GYM',640,87,14,gold,'center',3);
  wordmark('AFTERBELL',640,96,553,89,cream,'#b74238',true);
  mono('FIGHT CLUB',640,209,19,cream,'center',4.2);
  line([471,201,546,201],'#d08266',2);line([734,201,809,201],'#77bfae',2);
  cornerPoster(0);cornerPoster(1);
  poly([628,244,710,244,655,353,573,353],'#151c22eb');
  poly([623,250,632,250,583,348,574,348],red);
  poly([700,250,709,250,660,348,651,348],teal);
  type('VS',640,324,76,cream,{align:'center',weight:900,italic:true,squeeze:.88,space:-4});
  poly([526,372,760,372,753,400,519,400],'#121c26f5');
  mono('FIRST TO 2 ROUNDS',640,392,17,gold,'center',1.3);
  actionButton('ENTER RING','ENTER',540,412,200);
}
function hud(f) {
  const right=f.id===1,p=kits[f.id],left=right?710:44,width=526,x=right?1236:44;
  const align=right?'right':'left';
  rect(left-12,65,width+24,93,'#101922ed');
  rect(right?left+width+9:left-12,65,3,91,p.accent);
  mono('P'+(f.id+1),x,94,15,p.accent,align);
  type(p.name,right?x-39:x+39,99,32,cream,{align,weight:900,italic:true});
  type(p.han,right?x-190:x+153,97,17,p.accent,{align,font:'"Noto Sans CJK SC",sans-serif'});
  const wins=winsFor(f.id),pipX=right?x-253:x+217;
  for(let i=0;i<2;i++){
    const dx=pipX+(right?-1:1)*i*24;
    poly([dx,80,dx+17,80,dx+13,95,dx-4,95],i<wins?p.accent:'#26313d',i<wins?cream:'#879497',1.5);
  }
  mono(f.hp+' HP',right?left:left+width,96,16,cream,right?'left':'right',.8);
  rect(left,105,width,25,'#687a7c');rect(left+1,106,width-2,23,'#25313b');
  for(let dx=6;dx<width-8;dx+=13)line([left+dx,127,left+dx+6,108],'#37444d',2);
  const fill=(width-6)*f.hp/100;
  const trail=(width-6)*f.trailHp/100;
  rect(right?left+width-3-trail:left+3,108,trail,19,'#e9bb73');
  const barX=right?left+width-3-fill:left+3;
  rect(barX,108,fill,19,gradient(0,108,0,127,[[0,right?'#94ffe3':'#ffbe88'],[.25,p.accent],[1,p.gear]]));
  for(let i=1;i<10;i++)rect(left+width*i/10,108,2,19,'#17222777');
  if(fill>0)rect(right?barX:barX+fill-2,108,2,19,cream);
  const ex=right?left+width-210:left, lit=f.energy===100;
  for(let i=0;i<10;i++){
    const dx=ex+(right?9-i:i)*21;
    const charge=18*clamp((f.energy-i*10)/10,0,1);
    rect(dx,139,18,8,'#45515b');rect(right?dx+18-charge:dx,139,charge,8,lit?gold:p.accent);
  }
  mono(f.meterNotice?'NEED FULL ENERGY':lit?'SPECIAL READY':'ENERGY',right?ex-10:ex+219,148,12,lit||f.meterNotice?gold:cream,right?'right':'left',.7);
  if(wins===1&&scene==='play'){
    const tx=right?left:left+width-118;
    poly([tx+5,134,tx+118,134,tx+113,153,tx,153],gold);
    mono('MATCH POINT',tx+59,148,13,'#202029','center',.6);
  }
}
function hudCenter() {
  poly([588,65,692,65,687,141,677,154,603,154,593,141],'#121b25','#87918b',2);
  rect(606,67,68,3,gold);mono(roundNumber===3?'FINAL RD':'ROUND '+roundNumber,640,88,12,cream,'center',1);
  type(sudden?'SD':String(Math.ceil(clock)).padStart(2,'0'),640,141,57,clock<11?red:cream,{align:'center',weight:900,squeeze:.9});
}
function fireball(s) {
  ink.save();ink.translate(s.x,s.y);ink.scale(s.dir,1);
  const a=s.id?teal:red,b=s.id?'#d2ffe0':'#ffe19a',w=Math.sin(s.age*52)*7;
  glow(0,0,58,s.id?'#56ead26c':'#ff684f88');
  poly([-114,-3,-68,-8,-83,-14,-39,-13,-19,0,-77,7,-64,2],a+'b3');
  line([-99,15,-73,12,-56,13],b,2);
  line([-71,-24,-43,-21,-26,-18],a,3);
  poly([-82-w,1,-40,-7,-60,-19,-14,-12,-6,-22,13,-12,24,-2,19,11,-1,19,-35,10,-49,13,-37,5],a);
  poly([-53,-4,-16,-7,-26,-14,3,-9,12,-12,21,-2,13,7,0,12,-25,6,-12,2],b);
  oval(8,-1,11,7,'#fff4cc');ink.restore();
}
function burst(b) {
  const f=b.age/b.life,size=(1-f*.38)*(b.kind==='light'?.75:1),p=kits[b.id];
  ink.save();ink.translate(b.x,b.y);ink.scale(b.dir*size,size);
  ink.globalAlpha=1-f*f;
  if(b.blocked){
    line([-3,-35,12,-24,21,-2,12,24,-4,36],teal,5);
    ink.scale(b.dir,1);mono('GUARD',0,-47,14,cream,'center');ink.restore();return;
  }
  const ember=b.id?'#7ef2d7':'#ff9460';
  glow(0,0,83,ember+'8c');
  if(b.kind==='heavy'){
    const pop=reducedMotion.matches?0:(1-clamp(b.age/.16,0,1))**2;
    const radius=56-12*pop;
    ink.strokeStyle=ember;ink.lineWidth=3+2*pop;
    for(const [start,end] of [[-1.27,-.39],[.23,1.28],[2.18,2.79]]){
      ink.beginPath();ink.arc(0,0,radius,start,end);ink.stroke();
    }
    poly([-108,21,-57,7,-66,14,-35,9,-63,20],gold);
    poly([-82,-22,-37,-10,-51,-11,-66,-15],cream);
    ink.scale(1.12+.13*pop,1.12+.13*pop);
  }
  for(let i=0;i<12;i++){
    const a=i*2.399+.41,dx=Math.cos(a),dy=Math.sin(a);
    const dist=22+(i*23%36)+f*(reducedMotion.matches?8:104);
    const x=dx*dist+f*16,y=dy*dist*.82+f*f*38,len=7+i%5*4;
    poly([x,y,x+dx*len-dy*2,y+dy*len+dx*2,x+dx*(len+6),y+dy*(len+6)],i%4===0?cream:i%3?gold:p.accent);
  }
  const flare=[-52,10,-13,-3,-32,-21,-9,-12,-13,-43,1,-13,25,-30,13,-8,52,-9,17,2,34,16,9,9,12,38,-1,15,-23,31,-12,8];
  poly(flare,ember);ink.scale(.7,.7);poly(flare,'#fff0bd');star(0,0,20,'#ffffec');
  ink.restore();
}
function drawActors() {
  ink=actorLayer.getContext('2d');ink.setTransform(.5,0,0,.5,0,0);ink.clearRect(0,0,W,H);
  for(const f of fighters){
    const w=f.pose==='down'?104:69;
    oval(f.x,ground+2,w*(1-Math.min(f.y,150)/550),9,'#111c2382');
    oval(f.x,ground+2,w*.74,5,'#111c235c');
  }
  for(const f of fighters) {
    if(f.move?.kind==='heavy' && f.move.elapsed>=f.move.startup-.07 && f.move.elapsed<f.move.total*.79) {
      ink.save();ink.translate(f.x,ground-f.y);ink.scale(f.face,1);
      const color=f.id?'#a3ebc7a1':'#ffbc7fbb';
      poly([34,-32,60,-49,86,-78,105,-114,105,-95,90,-65,64,-43],color);
      line([62,-35,84,-54,100,-77],f.id?teal:red,3);ink.restore();
    }
    const portrait=scene==='start'?1.40:scene==='end'&&f.pose==='win'?1.18:1;
    drawFighter(f,time,(f.id?1.19:1.24)*portrait);
  }
  for(const s of shots)fireball(s);for(const b of bursts)burst(b);
  ink=front;
}
function drawDamage() {
  const matrix=ink.getTransform();
  for(const n of damageNumbers){
    const t=n.age/n.life, pop=(1-clamp(n.age/.16,0,1))**2;
    const point=matrix.transformPoint({x:n.x,y:n.y});
    ink.save();ink.setTransform(1,0,0,1,0,0);
    ink.translate(clamp(point.x,64,1216),clamp(point.y-(reducedMotion.matches?0:24*t),191,527));
    const scale=reducedMotion.matches?1:1+.14*pop;ink.scale(scale,scale);
    ink.globalAlpha=Math.min(1,(1-t)*4);
    poly([-35,-27,45,-27,34,14,-46,14],'#121a24');
    poly([-46,14,34,14,30,19,-47,19],kits[n.id].accent);
    type('−'+n.lost,-1,8,n.blocked?28:39,cream,{align:'center',weight:900,italic:true});
    ink.restore();
  }
}
function playScene() {
  for(const f of fighters)hud(f);hudCenter();
  if(scene!=='play')return;
  for(const f of fighters) {
    if(f.combo<2)continue;
    const pop=clamp((f.window-.79)/.15,0,1),col=kits[f.id].accent;
    ink.save();ink.translate(f.id?1120:125,232);
    const scale=reducedMotion.matches?1:1+.14*pop*pop;ink.scale(scale,scale);
    poly([-57,-42,115,-42,91,34,-80,34],'#131a24f5');
    poly([-57,-42,-44,-42,-67,34,-80,34],col);
    type(String(f.combo),-18,24,76,cream,{align:'center',weight:900,italic:true});
    mono('HIT',25,-6,17,col);mono('COMBO',23,17,19,cream);ink.restore();
  }
  if(intro>.32) {
    ink.save();ink.globalAlpha=Math.min(1,(intro-.32)/.2);headerTag(roundNumber===3?'FINAL ROUND':'ROUND 0'+roundNumber,640,313,cream);
    type('FIGHT!',640,379,67,gold,{align:'center',weight:900,italic:true});ink.restore();
  }
}
function betweenScene() {
  const col=kits[winner].accent, next=roundNumber===2?'FINAL ROUND':'ROUND 2';
  poly([421,210,897,210,859,368,383,368],'#111a24f5');
  rect(486,211,308,3,col);
  mono('R'+roundNumber+'  /  '+kits[winner].name+' WINS BY '+finishReason,640,247,16,col,'center',.7);
  type(next,640,316,62,cream,{align:'center',weight:900,italic:true,space:-1.5});
  mono('A-YAN   '+winsFor(0)+'  –  '+winsFor(1)+'   JI-FENG',640,351,17,gold,'center',1);
  rect(440,380,400,4,'#25313b');rect(440,380,400*clamp(cardTime/2.4,0,1),4,col);
}
function endScene() {
  const p=kits[winner],settle=(1-clamp(resultAge/.25,0,1))**3;
  ink.save();ink.translate(0,reducedMotion.matches?0:-10*settle);
  poly([443,164,920,164,855,305,375,305],'#111a24f5');
  poly([438,164,653,164,647,169,435,169],p.accent);
  mono('MATCH RESULT   /   '+finishReason,647,188,15,gold,'center',1.7);
  wordmark('WINNER',640,198,432,71,cream,p.gear,true);
  rect(434,281,412,71,'#121c27');
  for(let id=0;id<2;id++){
    const x=id?758:522,col=kits[id].accent;
    mono(id?'BLUE CORNER':'RED CORNER',x,307,12,col,'center',1);
    type(kits[id].name,x,336,27,cream,{align:'center',weight:900,italic:true});
  }
  type(winsFor(0)+'–'+winsFor(1),640,337,48,gold,{align:'center',weight:900,space:-1});
  ink.restore();
  const w=125, x=640-rounds.length*w/2;
  rounds.forEach((round,i)=>{
    const dx=x+i*w,col=kits[round.id].accent;
    rect(dx+1,366,w-2,53,'#111a24f2');rect(dx+1,366,w-2,3,col);
    mono('R0'+(i+1)+'  /  '+({KNOCKOUT:'KO',DECISION:'DEC','SUDDEN DEATH':'SD'}[round.reason]),dx+w/2,388,12,col,'center',.8);
    type(kits[round.id].name,dx+w/2,410,18,cream,{align:'center',weight:900,italic:true});
  });
  actionButton('REMATCH','R',551,441,178);
}
function victoryLights() {
  const f=fighters[winner],x=f.x,c=kits[winner].accent;
  rect(17,52,1246,495,'#07121dc7');
  for(let i=0;i<5;i++){
    const spread=145-i*9;
    poly([x-97+i*4,52,x-32-i*4,52,x+spread,539,x-spread,539],
      gradient(x-64,52,x,539,[[0,'#ffdca42b'],[.64,'#ffdc9a13'],[1,c+'04']]));
  }
  glow(x,337,182,c+'48');
  ink.save();ink.translate(x,ground);ink.scale(1,.14);
  glow(0,0,148,'#ffe1aeaf');ink.restore();
  glow(fighters[1-winner].x,ground-34,118,'#79a9b026');
  const flecks=rng(seed+837);
  for(let i=0;i<40;i++){
    const dx=flecks()*209-104,y=187+flecks()*325;
    if(Math.abs(dx)<(y-130)*.32)rect(x+dx,y,2,2,i%3?'#ffe5b189':cream);
  }
}
function rail() {
  rect(17,547,1246,33,'#1a2224');
  const state=scene==='start'?'PRE-FIGHT':scene==='end'?'FINAL RESULT':scene==='between'?'BETWEEN ROUNDS':paused?'PAUSED':sudden?'SUDDEN DEATH':'ROUND LIVE';
  rect(35,560,7,7,scene==='end'?gold:scene==='start'?red:teal);mono(state,53,568,11,cream);
  mono('MIDNIGHT GYM',640,568,11,'#b8c0b3','center',2.2);
  mono('BEST OF 3   /   60 SEC',1246,568,11,'#b8c0b3','right');
}
function controlDeck() {
  mono('CORNER CONTROLS',24,611,13,cream,'left',2);
  line([206,606,1010,606],'#3d494a',1);
  mono('USE YOUR KEYBOARD OR CLICK A KEY',1257,611,12,'#c7cbc1','right',.8);
  for(const f of fighters){
    const id=f.id,p=kits[id],x=id?648:18,w=614,y=625;
    rect(x,y,w,107,'#202729');rect(x,y,4,107,p.accent);rect(x+4,y,w-4,1,'#485352');
    rect(x+17,y+12,30,18,p.accent);type('P'+(id+1),x+32,y+25,11,'#142426',{weight:900,align:'center'});
    type(p.name,x+58,y+26,17,cream,{weight:900,italic:true});
    mono(id?'SPEED':'POWER',x+w-15,y+25,10,p.accent,'right');
    for(let k=0;k<7;k++){
      const key=keymap[id][commands[k]],pressed=keys.has(key)||hover===key;
      const cx=x+guideColumns[k],cy=y+55;
      rect(cx-19,cy-13,38,27,pressed?p.accent:'#526061');
      rect(cx-18,cy-12,36,24,pressed?p.accent:'#303a3c');
      type(keyLabels[id][k],cx,cy+6,17,pressed?'#182324':cream,{align:'center',weight:700});
      mono(keyNames[k],cx,cy+37,12,k===6?p.accent:'#d0d4c9','center',.45);
    }
  }
  mono('LAND OR TAKE HITS TO CHARGE YOUR SPECIAL',640,750,10,'#b6bdaf','center',1.4);
}
function render() {
  ink=front;ink.setTransform(1,0,0,1,0,0);ink.imageSmoothingEnabled=false;masthead();
  ink.save();ink.beginPath();ink.rect(17,52,1246,528);ink.clip();
  const follow=scene==='play'&&!reducedMotion.matches;
  const j=follow?shake*shakeDirection:0;
  const shakeX=Math.cos(time*133)*j,shakeY=Math.sin(time*147)*j*.27;
  // The rear wall moves less than the fighters. Keep the apron filled even
  // when a camera impulse briefly shifts the painted ring.
  ink.drawImage(backLayer,0,0,W,H);
  if(follow){
    const farZoom=1+(viewZoom-1)*.12;
    ink.save();ink.translate(640+shakeX*.24,ground+shakeY*.24);
    ink.scale(farZoom,farZoom);ink.translate(-640-(viewCenter-640)*.12,-ground);
    ink.drawImage(backLayer,0,0,W,H);ink.restore();
    // Let the fighters keep their corner colours as the ring falls into shadow on contact.
    const contact=bursts.find(b=>b.kind==='heavy'&&!b.blocked&&b.age<.18);
    if(contact){
      ink.save();ink.globalAlpha=.46*(1-contact.age/.18)**2;
      rect(17,52,1246,495,'#101622');ink.restore();
    }
    const highest=Math.max(...fighters.map(f=>f.y+(f.id?238:249)));
    const zoom=Math.min(viewZoom,(ground-162)/highest);
    const half=623/zoom,center=clamp(viewCenter,17+half,1263-half);
    ink.translate(640+shakeX,ground+shakeY);ink.scale(zoom,zoom);ink.translate(-center,-ground);
  }
  if(scene==='start')titleScene();
  if(scene==='end'||scene==='between')victoryLights();
  drawActors();ink.drawImage(actorLayer,0,0,W,H);drawDamage();ink.restore();
  if(scene!=='start')playScene();if(scene==='end')endScene();
  if(scene==='between')betweenScene();
  if(paused){
    rect(17,52,1246,495,'#111a1cd9');type('PAUSED',640,283,61,cream,{align:'center',italic:true,weight:900});
    actionButton('RESUME','ESC',548,315,184);
  }
  rail();cornerFrames();controlDeck();
}
