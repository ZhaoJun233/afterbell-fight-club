// The ring is painted in half-resolution pixels. Interface lettering stays crisp.
const W = 1280, H = 760, ground = 531;
const canvas = document.getElementById('screen');
const front = canvas.getContext('2d', { alpha: false });
let ink = front;
const cream = '#f6ead0', red = '#ff684f', teal = '#5be0ce', gold = '#f5bb69';
const params = new URLSearchParams(location.search);
const seed = Number(params.get('seed') || 1) >>> 0;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
function rng(seedValue) {
  let state = seedValue >>> 0;
  return () => ((state = (Math.imul(state,1664525) + 1013904223) >>> 0) / 4294967296);
}
function rect(x,y,w,h,color) { ink.fillStyle=color; ink.fillRect(x,y,w,h); }
function poly(points,color,edge,width=2) {
  ink.beginPath(); ink.moveTo(points[0],points[1]);
  for(let i=2;i<points.length;i+=2) ink.lineTo(points[i],points[i+1]);
  ink.closePath(); ink.fillStyle=color; ink.fill();
  if(edge) { ink.strokeStyle=edge; ink.lineWidth=width; ink.lineJoin='round'; ink.stroke(); }
}
function line(points,color,width=1) {
  ink.beginPath(); ink.moveTo(points[0],points[1]);
  for(let i=2;i<points.length;i+=2) ink.lineTo(points[i],points[i+1]);
  ink.strokeStyle=color; ink.lineWidth=width; ink.lineJoin='round'; ink.stroke();
}
function oval(x,y,rx,ry,color) {
  ink.beginPath(); ink.ellipse(x,y,rx,ry,0,0,Math.PI*2); ink.fillStyle=color; ink.fill();
}
function gradient(x,y,x2,y2,stops) {
  const g=ink.createLinearGradient(x,y,x2,y2);
  stops.forEach(([t,c])=>g.addColorStop(t,c)); return g;
}
function glow(x,y,r,color) {
  const g=ink.createRadialGradient(x,y,1,x,y,r); g.addColorStop(0,color); g.addColorStop(1,'transparent');
  rect(x-r,y-r,2*r,2*r,g);
}
function type(str,x,y,size,color,opts={}) {
  ink.save(); ink.translate(x,y); ink.scale(opts.squeeze||1,1);
  ink.font=(opts.italic?'italic ':'')+(opts.weight||700)+' '+size+'px '+(opts.font||'Arial, sans-serif');
  ink.textAlign=opts.align||'left'; ink.textBaseline='alphabetic';
  if(opts.space) ink.letterSpacing=opts.space+'px';
  ink.fillStyle=color; ink.fillText(str,0,0); ink.restore();
}
function mono(str,x,y,size,color,align='left',space=1.4) {
  type(str,x,y,size,color,{font:'"Liberation Mono",monospace',align,space,weight:600});
}
// Original condensed athletic lettering. Each counter is cut out of its glyph.
const letters = {
 A:['0,44 7,0 24,0 28,44 18,44 17,34 11,34 9,44','12,25 17,25 16,10 14,10'],
 F:['1,0 26,0 26,9 11,9 11,18 23,18 23,27 11,27 11,44 1,44'],
 T:['0,0 28,0 28,10 19,10 19,44 9,44 9,10 0,10'],
 E:['1,0 26,0 26,9 11,9 11,17 23,17 23,26 11,26 11,35 26,35 26,44 1,44'],
 R:['1,0 22,0 28,6 28,22 22,27 29,44 18,44 13,29 11,29 11,44 1,44','11,9 11,20 16,20 18,18 18,11 16,9'],
 B:['1,0 21,0 27,6 27,17 23,21 28,25 28,37 21,44 1,44','11,8 11,17 16,17 18,15 18,10 16,8','11,26 11,36 16,36 18,34 18,28 16,26'],
 L:['1,0 11,0 11,34 26,34 26,44 1,44'],
 W:['0,0 9,0 10,29 13,16 18,16 21,29 22,0 31,0 27,44 19,44 16,32 13,44 4,44'],
 I:['2,0 13,0 13,44 2,44'],
 N:['1,0 11,0 20,23 20,0 29,0 29,44 19,44 10,22 10,44 1,44'],
 K:['1,0 11,0 11,17 19,0 30,0 20,21 30,44 19,44 13,29 11,33 11,44 1,44'],
 O:['7,0 22,0 29,7 29,37 22,44 7,44 0,37 0,7','11,9 10,11 10,33 12,35 17,35 19,33 19,11 17,9']
};
function letterWidth(c){ return c==='I'?16:c==='W'?33:31; }
function wordmark(str,x,y,w,h,fill,extrude,distress=false) {
  const width=[...str].reduce((n,c)=>n+letterWidth(c),-3);
  ink.save(); ink.translate(x-w/2,y); ink.scale(w/width,h/44); ink.transform(1,0,-0.105,1,4.5,0);
  const path=new Path2D(); let left=0;
  for(const c of str) {
    for(const contour of letters[c]) {
      contour.split(' ').forEach((pt,i)=>{const [a,b]=pt.split(',').map(Number); if(!i)path.moveTo(a+left,b);else path.lineTo(a+left,b);}); path.closePath();
    } left+=letterWidth(c);
  }
  if(extrude) {
    ink.save(); ink.translate(0,3.3); ink.lineWidth=1.9; ink.strokeStyle='#271a1c'; ink.stroke(path); ink.fillStyle=extrude; ink.fill(path,'evenodd'); ink.restore();
    ink.lineWidth=1.3; ink.strokeStyle='#342725'; ink.stroke(path);
  }
  ink.fillStyle=fill; ink.fill(path,'evenodd');
  if(distress) {
    ink.clip(path,'evenodd'); const noise=rng(185);
    for(let i=0;i<650;i++) rect(noise()*width,noise()*44,.3+noise()*1.9,.25+noise()*.6,'rgba(73,55,44,.30)');
  }
  ink.restore();
}
function stripes(x,y,s,col) {
  ink.save(); ink.translate(x,y); ink.scale(s,s);
  for(let n=0;n<3;n++)poly([n*9+5,0,n*9+11,0,n*9+6,17,n*9,17],col);
  ink.restore();
}
function star(x,y,r,col) {
  poly([x,y-r,x+r*.25,y-r*.24,x+r,y,x+r*.25,y+r*.22,x,y+r,x-r*.25,y+r*.22,x-r,y,x-r*.25,y-r*.24],col);
}
function makeLayer() {
  const c=document.createElement('canvas'); c.width=W/2; c.height=H/2; return c;
}
const backLayer=makeLayer(), actorLayer=makeLayer();
function paintWindow(x,y,w,h,rand) {
  rect(x-6,y-5,w+12,h+13,'#101b21'); rect(x,y,w,h,gradient(x,y,x+w,y+h,[[0,'#1b3b48'],[.58,'#3b5a5d'],[1,'#c17762']]));
  ink.save(); ink.beginPath(); ink.rect(x,y,w,h); ink.clip();
  for(let i=0;i<21;i++) {
    const bx=x+rand()*w, by=y+h*(.23+rand()*.72), bw=8+rand()*23;
    rect(bx,by,bw,h,'#23393f'); rect(bx+2,by-4,4,4,'#263b42');
    for(let row=by+4;row<y+h;row+=8) for(let k=bx+3;k<bx+bw-1;k+=6) if(rand()>.58)rect(k,row,2,3,rand()>.4?'#cf9d6b':'#759f9b');
  }
  for(let a=0;a<4;a++)poly([x+w*.21+a*28,y,x+w*.32+a*28,y,x+w*.1+a*28,y+h,x-w*.01+a*28,y+h],'rgba(177,214,203,.035)');
  for(let i=1;i<5;i++)rect(x+w*i/5-2,y,5,h,'#142527');
  rect(x,y+h*.5,w,5,'#122429'); ink.restore();
  rect(x-7,y+h,w+14,5,'#546262');
}
function hangingBag(x,y,s,side) {
  ink.save(); ink.translate(x,y); ink.scale(s,s);
  for(let i=0;i<12;i++) { line([0,i*6-65,(i%2?2:-2),i*6-62,0,i*6-59],'#85817b',2); }
  line([-12,22,0,2,12,22],'#828481',2);
  poly([-14,20,12,20,18,26,19,91,14,98,-14,98,-19,91,-19,28],side?'#264846':'#713a36','#121d20',3);
  poly([-14,24,-8,27,-9,92,-14,89],side?'#59827a':'#98544b');
  rect(-17,35,34,9,'#242c2e'); rect(-16,37,31,2,'#868876');
  stripes(-9,53,.62,side?'#668b80':'#ac7661'); ink.restore();
}
function gymPoster(x,y,s,alt) {
  ink.save(); ink.translate(x,y); ink.rotate(alt?.035:-.035); ink.scale(s,s);
  rect(-3,-3,64,86,'#192225'); rect(0,0,58,80,alt?'#7d9a88':'#b09b7c');
  rect(3,4,52,9,'#343b38'); mono('FIGHT NIGHT',29,11,6,'#c6b390','center',.7);
  poly([4,46,23,18,51,18,35,49],alt?'#346764':'#a85343'); stripes(15,22,1.1,'#283a38');
  type(alt?'OPEN':'BOUT',29,62,16,'#303636',{align:'center',weight:900});
  for(let i=0;i<3;i++)rect(6,66+i*3,45-i*6,1,'#686e5f'); ink.restore();
}
function ringsideSpectators(rand) {
  // Two rows behind the far ropes. All the faces and pinpricks of light are
  // painted once with the building, leaving the silhouette of a moving boxer crisp.
  for(let row=0;row<2;row++){
    for(let x=24;x<1268;x+=23+rand()*14){
      const y=329+row*22+rand()*15, size=7+row+rand()*3;
      const lit=x<640?'#ae686058':'#62b9b459', dark=row?'#15242b':'#2b353b';
      poly([x-size*2.2,y+28,x-size*1.8,y+15,x-4,y+8,x+4,y+8,x+size*1.8,y+16,x+size*2.2,y+28],dark);
      oval(x,y,size,size*1.18,dark);
      line([x-size,y,x-size*.74,y-size*.72,x-1,y-size*1.12],lit,1.6);
      if(rand()>.8){glow(x+13,y+9,8,'#a1decd62');rect(x+12,y+8,3,2,'#cce8c8');}
    }
  }
}
function overheadLamp(x,target,color) {
  const y=118, floor=535;
  poly([x-20,y,x+20,y,target+123,floor,target-123,floor],
    gradient(x,y,target,floor,[[0,color+'59'],[.48,color+'1f'],[1,color+'04']]));
  poly([x-8,y,x+8,y,target+49,floor,target-45,floor],
    gradient(x,y,target,floor,[[0,color+'30'],[1,color+'00']]));
  ink.save();ink.translate(target,floor-9);ink.scale(1,.145);glow(0,0,172,color+'76');ink.restore();
  line([x,78,x,y-12],'#75827f',3);
  poly([x-17,y-16,x+12,y-16,x+26,y-4,x+24,y+2,x-26,y+2,x-28,y-3],'#17222b','#51616a',2);
  glow(x,y,39,color+'89');line([x-21,y,x+22,y],color,6);
  line([x-17,y,x+17,y],'#fff5db',2);
}
function paintArena(title=false) {
  ink=backLayer.getContext('2d'); ink.setTransform(.5,0,0,.5,0,0);
  const rand=rng(seed+49);
  rect(16,52,1248,531,'#232b2c');
  // Individual bricks, pitted paint and patched mortar.
  const brick=['#26313a','#2c3640','#2c3541','#323942','#23333b','#303c42','#2a3741'];
  for(let row=0;row<24;row++) {
    const y=52+row*16;
    for(let col=-1;col<28;col++) {
      const x=17+col*52+(row%2)*26;
      rect(x+1,y+1,50,14,brick[Math.floor(rand()*brick.length)]);
      rect(x+2,y+1,46,1,'#3d4951');
      if(rand()>.8)line([x+3,y+8,x+11,y+7,x+13,y+10,x+21,y+9],'#293536',1);
    }
  }
  for(let i=0;i<2500;i++)rect(18+rand()*1244,55+rand()*375,1+rand()*4,2,rand()<.5?'#ffffff06':'#050e100b');
  glow(198,271,332,'#ea4c4d6a'); glow(1065,270,326,'#13beb877');
  paintWindow(57,152,244,145,rand); paintWindow(979,152,244,145,rand);
  gymPoster(334,208,.86,false); gymPoster(892,202,.88,true);
  gymPoster(386,242,.57,true); gymPoster(859,246,.53,false);
  // Structural piers, exposed metal truss and high electrical conduit.
  for(const x of [34,307,960,1236]) {
    rect(x,62,13,335,'#1e292c'); rect(x+2,65,3,327,'#57605a');
    for(let y=122;y<380;y+=58)rect(x-3,y,20,4,'#1c282a');
  }
  for(const y of [103,115]) {rect(20,y,1240,6,'#101c20');rect(20,y,1240,2,'#5b635b');}
  for(let x=20;x<1260;x+=88) {
    line([x,135,x+43,103,x+86,135],'#182427',7); line([x+3,131,x+42,104],'#454c47',2);
  }
  rect(18,132,1244,7,'#172224');rect(18,132,1244,2,'#585b51');
  // Wall padding, gym equipment at the far end and hanging fluorescent tubes.
  rect(18,349,1244,59,'#293234');
  for(let x=21;x<1260;x+=51) {
    rect(x,352,48,52,'#333c3c'); rect(x+2,353,43,2,'#48514c');
    rect(x+45,355,2,47,'#283236');
  }
  hangingBag(115,208,1,0); hangingBag(1154,200,1.05,1);
  for(const [x,c] of [[166,'#ff8663'],[1114,'#80e9dd']]) {
    line([x-47,132,x-47,147,x+50,147,x+50,132],'#192629',3);
    rect(x-62,147,126,10,'#162123'); ink.save(); ink.shadowColor=c; ink.shadowBlur=10;
    rect(x-58,152,118,3,c); ink.restore();
    poly([x-60,156,x+56,156,x+126,351,x-135,351],gradient(0,155,0,350,[[0,x<600?'#ffb27820':'#65dbcf21'],[1,'#ffffff00']]));
  }
  // Enamel championship sign bolted to the rear wall.
  const x=454,y=175,w=372,h=123;
  glow(640,236,202,'#58c6b73d');
  poly([x+9,y,x+w-9,y,x+w,y+9,x+w,y+h-9,x+w-9,y+h,x+9,y+h,x,y+h-9,x,y+9],'#192a2c','#65716b',3);
  line([x+9,y+27,x+9,y+12,x+43,y+12],'#a28665',2);
  line([x+w-9,y+h-27,x+w-9,y+h-12,x+w-43,y+h-12],'#678f85',2);
  for(const dx of [8,w-8])for(const dy of [7,h-7])rect(x+dx,y+dy,2,2,'#888875');
  if(!title){
    mono('★   M I D N I G H T   ★',640,201,12,'#9da497','center',.9);
    wordmark('AFTERBELL',641,214,272,42,'#b9cab2','#405250',true);
    mono('B O X I N G    C L U B',640,280,12,'#a38e73','center');
  }
  ringsideSpectators(rng(seed+210));
  // Canvas ring apron, planks beneath the mat and a worn perspective stencil.
  poly([16,411,1264,411,1264,581,16,581],gradient(0,408,0,581,[[0,'#444d49'],[.3,'#58605a'],[1,'#394348']]));
  poly([86,414,1190,414,1334,568,-55,568],gradient(0,410,0,570,[[0,'#38484c'],[.52,'#68716d'],[1,'#36484e']]));
  for(let i=-6;i<=6;i++) {
    const bx=640+i*165; line([640+i*91,412,bx,573],'#34443e70',1.5);
    line([642+i*91,412,bx+2,573],'#a3a88b32',1);
  }
  for(const fy of [426,456,497,555])line([16,fy,1264,fy],'#35474061',2);
  ink.save(); ink.translate(640,492); ink.transform(1,0,-.32,.38,0,0);
  oval(0,0,155,85,'#d3c5a51a'); oval(0,0,147,78,'#58625a');
  stripes(-82,-37,4.4,'#b3b29a56'); ink.restore();
  for(let i=0;i<3100;i++){
    const fx=20+rand()*1240,fy=416+rand()*150;
    rect(fx,fy,1+rand()*9,.6+rand(),rand()>.5?'#182e2d23':'#e5d6a71a');
  }
  for(let i=0;i<25;i++){const fx=45+rand()*1180,fy=433+rand()*123;line([fx,fy,fx+7,fy-2,fx+11,fy-2],'#394b4590',1);}
  overheadLamp(190,389,'#ff996d');overheadLamp(1090,891,'#64e7dc');
  // Back and side ropes. Their sheathed highlights carry each corner's color.
  for(let j=0;j<3;j++) {
    const ry=325+j*34, edge=385+j*62;
    const rope=gradient(21,0,1258,0,[[0,'#bc5e52'],[.28,'#ac8271'],[.5,'#a7a58b'],[.73,'#7b9a8d'],[1,'#4ba398']]);
    line([11,edge,134,ry,412,ry+3,831,ry+3,1145,ry,1269,edge],'#202b2c',7);
    line([11,edge-2,134,ry-2,412,ry+1,831,ry+1,1145,ry-2,1269,edge-2],rope,4);
    for(const rx of [335,932])rect(rx,ry-1,10,4,'#5d6a61');
  }
  for(const [px,c,d] of [[128,'#ad4e42',1],[1149,'#39766d',-1]]) {
    rect(px-5,311,12,109,'#293b39');rect(px-3,308,8,6,'#849588');
    for(let j=0;j<3;j++) {
      ink.save(); ink.translate(px,323+j*34); ink.scale(d,1);
      poly([-6,-5,4,-9,32,-6,43,-2,37,4,4,7,-6,4],c,'#283433',2);
      line([2,-5,17,-4,28,-2],'#d5ca9c80',2); ink.restore();
    }
  }
  const shade=gradient(0,0,1280,0,[[0,'#340e2780'],[.24,'#e6504315'],[.5,'#00000000'],[.77,'#3cccd51a'],[1,'#05263c84']]);
  rect(16,65,1248,512,shade);
  // Colored neon corner rails with a bright glass core and reflected spill.
  for(const [side,c] of [[0,'#ff7753'],[1,'#60e5db']]){
    ink.save();if(side){ink.translate(1280,0);ink.scale(-1,1);}
    const pts=[35,270,35,169,48,156,143,156];
    line(pts,c+'18',21);line(pts,c+'35',11);line(pts,c,4);line(pts,side?'#c0fff0':'#ffd4ab',1.5);
    for(let i=0;i<3;i++)line([49+i*9,165,45+i*9,173],c,2);
    glow(69,250,130,c+'31');ink.restore();
  }
  ink=front;
}
