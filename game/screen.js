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
function identity(f,top) {
  const p=kits[f.id],right=f.id>0,x=right?1205:75;
  mono(right?'BLUE CORNER  /  P2':'P1  /  RED CORNER',x,top,11,p.accent,right?'right':'left',1.8);
  type(p.name,x,top+48,51,cream,{weight:900,italic:true,squeeze:.84,align:right?'right':'left',space:-1.8});
  const dx=right?x-175:x+146;
  type(p.han,dx,top+44,23,p.accent,{align:right?'right':'left',font:'"Noto Sans CJK SC",sans-serif'});
  rect(right?x-95:x,top+59,95,2,p.accent);
  mono(f.id?'SPEED FIGHTER':'POWER FIGHTER',x,top+83,12,cream,right?'right':'left',1.3);
}
function titleScene() {
  // Center a dark printed bill over the gym sign without hiding either fighter.
  rect(17,59,1246,299,gradient(0,59,0,358,[[0,'#0c151a7c'],[.52,'#121a1bd4'],[1,'#141c1d00']]));
  rect(64,154,285,144,gradient(64,0,349,0,[[0,'#171d1eee'],[.67,'#171d1ece'],[1,'#171d1e00']]));
  rect(931,154,286,144,gradient(931,0,1217,0,[[0,'#171d1e00'],[.33,'#171d1ece'],[1,'#171d1eee']]));
  headerTag('M I D N I G H T   G Y M',640,114,'#e5cda8');
  line([501,110,528,110],'#e7ad73',2);line([752,110,779,110],'#e7ad73',2);
  wordmark('AFTERBELL',640,130,493,81,cream,'#bc5140',true);
  mono('F I G H T   C L U B',640,248,17,cream,'center',2.6);
  line([468,241,505,241],'#d08266',2);star(516,241,4,red);line([775,241,812,241],'#77a99c',2);star(764,241,4,teal);
  actionButton('ENTER RING','ENTER',540,281,200);
  identity(fighters[0],185);identity(fighters[1],185);
}
function hud(f) {
  const right=f.id===1,p=kits[f.id],left=right?710:44,width=526,x=right?1236:44;
  const align=right?'right':'left';
  rect(left-10,74,width+20,86,gradient(0,74,0,160,[[0,'#131d20de'],[.76,'#131d20af'],[1,'#131d2000']]));
  mono('P'+(f.id+1),x,96,12,p.accent,align);
  type(p.name,right?x-38:x+38,99,24,cream,{align,weight:900,italic:true});
  type(p.han,right?x-152:x+131,98,14,p.accent,{align,font:'"Noto Sans CJK SC",sans-serif'});
  mono(f.hp+' HP',right?left:left+width,97,13,cream,right?'left':'right');
  rect(left,109,width,21,'#1b2527');
  rect(left,109,width,1,'#a7ad97');rect(left,129,width,1,'#a7ad97');
  const fill=(width-6)*f.hp/100;
  rect(right?left+width-3-fill:left+3,112,fill,15,p.accent);
  if(fill>0)rect(right?left+width-3-fill:left+3,112,fill,4,right?'#aff2d9':'#ff9a71');
  for(let i=1;i<10;i++)rect(left+width*i/10,112,2,15,'#17222766');
  const ex=right?left+width-210:left, lit=f.energy===100;
  for(let i=0;i<10;i++){
    const dx=ex+(right?9-i:i)*21;
    rect(dx,138,18,5,'#29383a');rect(dx,138,18*clamp((f.energy-i*10)/10,0,1),5,lit?gold:p.accent);
  }
  mono(f.meterNotice?'NEED FULL ENERGY':lit?'SPECIAL READY':'ENERGY',right?ex-10:ex+219,145,10,lit||f.meterNotice?gold:'#d1d2bd',right?'right':'left',1);
}
function hudCenter() {
  poly([590,71,690,71,684,133,675,145,605,145,596,133],'#151d1f','#7d8374',2);
  mono('ROUND 01',640,89,9,'#d0cdb9','center',1.8);
  type(sudden?'SD':String(Math.ceil(clock)).padStart(2,'0'),640,131,48,clock<11?red:cream,{align:'center',weight:900,squeeze:.88});
}
function fireball(s) {
  ink.save();ink.translate(s.x,s.y);ink.scale(s.dir,1);
  const a=s.id?teal:red,b=s.id?'#d2ffe0':'#ffe19a',w=Math.sin(s.age*52)*7;
  glow(0,0,54,s.id?'#56ead247':'#ff684f66');
  poly([-82-w,1,-40,-7,-60,-19,-14,-12,-6,-22,13,-12,24,-2,19,11,-1,19,-35,10,-49,13,-37,5],a);
  poly([-53,-4,-16,-7,-26,-14,3,-9,12,-12,21,-2,13,7,0,12,-25,6,-12,2],b);
  oval(8,-1,11,7,'#fff4cc');ink.restore();
}
function burst(b) {
  const f=b.age/b.life, size=(1-f*.55)*(b.kind==='light'?.78:1),p=kits[b.id];
  ink.save();ink.translate(b.x,b.y);ink.scale(b.dir*size,size);
  if(b.blocked){
    line([-3,-35,12,-24,21,-2,12,24,-4,36],teal,5);
    mono('GUARD',0,-47,14,cream,'center');ink.restore();return;
  }
  glow(0,0,80,'#ffb25b77');
  const points=[];for(let i=0;i<24;i++){
    const angle=i*Math.PI/12+.10,r=i%2?11+i%3*2:27+(i*37%41);
    points.push(Math.cos(angle)*r,Math.sin(angle)*r*.71);
  }
  poly(points,'#ff9c4d');ink.scale(.71,.71);poly(points,'#ffe9a0');star(0,0,31,'#ffffe5');ink.scale(1/.71,1/.71);
  for(let i=0;i<16;i++) {
    const a=i*2.399+1,dist=29+(i*23%41)+f*85,dx=Math.cos(a),dy=Math.sin(a),x=dx*dist,y=dy*dist*.8;
    line([x,y,x+dx*(10+(i%4)*4),y+dy*12],i%3?gold:p.accent,i%3+2);
  }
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
    drawFighter(f,time,f.id?1.19:1.24);
  }
  for(const s of shots)fireball(s);for(const b of bursts)burst(b);
  ink=front;
}
function playScene() {
  for(const f of fighters)hud(f);hudCenter();
  for(const f of fighters) {
    if(f.combo<2)continue;
    const x=f.id?1114:153,y=235,col=kits[f.id].accent;
    rect(x-87,y-41,5,77,col);
    type(String(f.combo).padStart(2,'0'),x-69,y+6,60,cream,{weight:900,italic:true,squeeze:.88});
    mono('HIT COMBO',x-69,y+28,13,col);
  }
  if(intro>.32) {
    ink.save();ink.globalAlpha=Math.min(1,(intro-.32)/.2);headerTag('ROUND 01',640,313,cream);
    type('FIGHT!',640,379,67,gold,{align:'center',weight:900,italic:true});ink.restore();
  }
}
function endScene() {
  rect(449,163,382,141,'#182427ee');
  line([455,182,455,168,489,168],'#ac9a76',2);line([825,282,825,297,792,297],'#ac9a76',2);
  headerTag('★   '+finishReason+'   ★',640,190,gold);
  wordmark('WINNER',640,204,345,63,cream,kits[winner].gear,true);
  const p=kits[winner];
  mono('P'+(winner+1)+'   /   '+p.name+'   ·   '+p.han,640,300,17,p.accent,'center',2.2);
  actionButton('REMATCH','R',551,314,178);
}
function rail() {
  rect(17,547,1246,33,'#1a2224');
  const state=scene==='start'?'PRE-FIGHT':scene==='end'?'FINAL RESULT':paused?'PAUSED':sudden?'SUDDEN DEATH':'ROUND LIVE';
  rect(35,560,7,7,scene==='end'?gold:scene==='start'?red:teal);mono(state,53,568,11,cream);
  mono('MIDNIGHT GYM',640,568,11,'#b8c0b3','center',2.2);
  mono('1 ROUND   /   60 SEC',1246,568,11,'#b8c0b3','right');
}
function controlDeck() {
  mono('CORNER CONTROLS',24,611,13,cream,'left',2);
  line([206,606,1010,606],'#3d494a',1);
  mono('KEYBOARD  /  CLICK KEYS',1257,611,10,'#b8bcb0','right');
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
      mono(keyNames[k],cx,cy+37,10,k===6?p.accent:'#c7cabc','center',1.15);
    }
  }
  mono('LAND OR TAKE HITS TO CHARGE YOUR SPECIAL',640,750,10,'#b6bdaf','center',1.4);
}
function render() {
  ink=front;ink.setTransform(1,0,0,1,0,0);ink.imageSmoothingEnabled=false;masthead();
  ink.save();ink.beginPath();ink.rect(17,52,1246,528);ink.clip();
  const j=scene==='play'?shake:0; ink.translate(Math.sin(time*147)*j,Math.cos(time*123)*j*.55);
  ink.drawImage(backLayer,0,0,W,H);
  if(scene==='start')titleScene();
  drawActors();ink.drawImage(actorLayer,0,0,W,H);ink.restore();
  if(scene!=='start')playScene();if(scene==='end')endScene();
  if(paused){
    rect(17,52,1246,495,'#111a1cd9');type('PAUSED',640,283,61,cream,{align:'center',italic:true,weight:900});
    actionButton('RESUME','ESC',548,315,184);
  }
  rail();cornerFrames();controlDeck();
}
