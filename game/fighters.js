// Articulated cut-paper sprites. The limbs use local coordinates along each bone.
const kits = [
  {name:'A-YAN', han:'阿焰', style:'Power fighter', accent:red, skin:'#bc644b', light:'#ef9a6c', hi:'#ffbd88', shade:'#88433c', deep:'#603638', hair:'#302528', hairLight:'#72423b', gear:'#cd4938', gearLight:'#ff7950', gearDark:'#8c3634', trim:'#ffd385', pants:'#353336', cloth:'#53423e', sole:'#251e24'},
  {name:'JI-FENG', han:'疾风', style:'Speed fighter', accent:teal, skin:'#bc865f', light:'#e2ad7d', hi:'#ffcf95', shade:'#94654e', deep:'#584545', hair:'#1d3238', hairLight:'#38545a', gear:'#269e95', gearLight:'#6ee0c5', gearDark:'#206359', trim:'#f2e6b8', pants:'#235952', cloth:'#368273', sole:'#192e32'}
];
const border='#24242a';
// A brief, local hit flash preserves the outline and the corner identity.
const litKits=kits.map(p=>({...p,skin:'#fbd1a5',light:'#fff1c9',hi:'#fffce8',
  shade:'#c98a71',deep:'#8b625b',gear:p.gearLight,gearLight:p.trim,cloth:p.gear}));
function segment(a,b,draw) {
  ink.save(); ink.translate(...a); ink.rotate(Math.atan2(b[1]-a[1],b[0]-a[0])); draw(Math.hypot(b[0]-a[0],b[1]-a[1])); ink.restore();
}
function leg(hip,knee,foot,p,back,heavy) {
  const skin=back?p.shade:p.skin,lit=back?p.skin:p.light;
  segment(hip,knee,len=>{
    poly([-4,-11,len*.60,-12,len+4,-6,len+5,3,len-3,10,len*.4,13,-6,14],skin,border,2.4);
    poly([3,-8,len*.6,-10,len-1,-5,len-4,0,len*.45,-2],lit);
    poly([len*.48,8,len-2,4,len,7,len-5,11],p.deep);
  });
  segment(knee,foot,len=>{
    poly([-2,-8,len*.43,-10,len-2,-5,len+3,5,len*.5,8,5,11,-4,6],skin,border,2.2);
    poly([2,-5,len*.43,-8,len*.64,-4,len*.3,1],lit);
    // Ribbed boxing socks and ankle panels.
    poly([len*.38,-8,len*.44,-10,len-1,-6,len+2,6,len*.44,8],back?'#a89b82':'#e1d5b5',border,1.3);
    line([len*.5,-8,len*.5,7],p.gearDark,3);line([len*.61,-7,len*.61,7],p.gear,2);
  });
  ink.save(); ink.translate(...foot);
  poly([-10,-13,0,-15,7,-10,9,-5,18,-3,22,1,21,5,-11,5,-13,2],back?p.gearDark:p.gear,border,2.3);
  poly([-11,1,6,2,20,0,21,4,15,6,-12,5],back?'#968c79':p.trim,border,1.2);
  poly([-6,-12,0,-13,7,-6,0,-5],back?p.gear:p.gearLight);
  line([-3,-10,4,-10,0,-7,7,-7],p.trim,1.7);
  if(!heavy)line([-9,-5,-5,-1,3,-5],p.trim,2);
  ink.restore();
}
function glove(x,y,angle,p,back,heavy) {
  ink.save(); ink.translate(x,y); ink.rotate(angle); const s=heavy?1.07:.91; ink.scale(s,s);
  poly([-15,-7,-7,-10,-5,-15,4,-18,14,-16,20,-9,20,0,15,5,8,7,2,11,-8,9,-13,5],back?p.gearDark:p.gear,border,2.7);
  poly([-6,-12,3,-16,13,-14,17,-9,8,-9,3,-11,-5,-7],back?p.gear:p.gearLight);
  if(!back)line([-5,-13,4,-16,11,-15],p.trim,1.7);
  poly([3,8,6,3,14,0,18,-5,18,0,13,5,7,8],p.gearDark);
  line([-7,3,-2,-2,4,-3,8,0],p.deep,2);
  poly([-16,-7,-9,-10,-5,6,-12,9,-17,4],back?'#ad9d82':p.trim,border,1.5);
  line([-13,-6,-10,5],p.gearDark,2); ink.restore();
}
function arm(shoulder,elbow,hand,p,back,heavy) {
  const skin=back?p.shade:p.skin, lit=back?p.skin:p.light;
  segment(shoulder,elbow,len=>{
    const k=heavy?1.12:.91;
    ink.scale(1,k);
    poly([-8,-6,-3,-13,7,-15,len*.58,-12,len+5,-8,len+8,-2,len+5,7,len-2,11,len*.54,9,5,13,-5,10],skin,border,2.3);
    poly([-4,-6,1,-11,8,-12,len*.54,-9,len*.72,-5,len*.5,-4,8,-5,2,0],lit);
    poly([8,8,len*.48,3,len*.67,4,len*.5,8,12,12],p.shade);
    line([3,-9,8,-8,12,-5],back?p.light:p.hi,1.4);
  });
  segment(elbow,hand,len=>{
    poly([-4,-8,5,-10,len*.5,-11,len-2,-6,len+2,5,len*.45,8,1,10,-6,6],skin,border,2.4);
    poly([-2,-5,4,-8,len*.52,-8,len*.72,-4,len*.27,-2],lit);
    poly([len*.52,-10,len-2,-8,len+2,7,len*.57,9],back?'#a19079':'#eddaa9',border,1.3);
    for(let f=.62;f<.99;f+=.12)line([len*f,-7,len*f+3,7],back?'#7d776a':'#b49b7c',1.5);
  });
  glove(hand[0],hand[1],Math.atan2(hand[1]-elbow[1],hand[0]-elbow[0]),p,back,heavy);
}
function head(x,y,p,heavy,t) {
  ink.save(); ink.translate(x,y);
  if(!heavy) {
    // Two wind-torn tails on Ji-Feng's cloth headband.
    poly([-15,-10,-31,-5,-42,-8,-49,-5,-39,-1,-26,0,-15,-5],p.gearDark,border,1.5);
    poly([-16,-8,-25,0,-38,2,-43,10,-30,6,-24,7,-15,-1],p.gear,border,1.5);
  }
  poly([-17,-14,-8,-22,6,-21,17,-14,18,-6,23,0,20,3,20,10,14,17,3,19,-10,13,-14,6,-18,4,-20,-3],p.skin,border,2.5);
  poly([2,-15,14,-12,14,-6,19,0,15,3,17,9,11,13,4,11,1,5,3,0,-1,-6],p.light);
  poly([-12,-9,-3,-12,2,-5,-2,1,-3,10,4,16,-1,18,-10,13,-14,5],p.shade);
  poly([-13,-1,-8,-4,-5,-2,-7,5,-12,6,-15,2],p.light,border,1.3);
  line([-12,1,-9,-1,-10,3],p.shade,1.5);
  if(heavy){
    poly([-18,-2,-24,-10,-20,-13,-23,-18,-17,-19,-18,-25,-12,-24,-7,-30,-2,-26,4,-32,8,-27,16,-29,18,-24,23,-25,19,-16,12,-11,3,-12,-2,-7,-9,-9,-12,-2],p.hair,border,2);
    poly([-17,-19,-9,-22,-5,-25,0,-23,6,-27,13,-24,4,-19,-4,-18,-9,-15],p.hairLight);
    poly([-18,-11,-7,-15,7,-16,16,-18,15,-13,6,-11,-7,-10,-15,-6],p.gear,border,1.2);
    poly([-18,-10,-27,-10,-32,-6,-24,-6,-31,-2,-21,-4,-15,-8],p.gearDark,border,1.3);
    // Cropped beard on the jaw, an old brow scar.
    poly([-4,5,1,10,6,11,11,14,17,10,15,16,6,20,-3,17,-8,10],p.hairLight);
    line([11,-9,8,-3],p.hi,1.7);
  } else {
    poly([-15,3,-23,-5,-17,-6,-27,-12,-20,-15,-28,-21,-17,-20,-22,-28,-8,-24,-12,-31,1,-26,7,-29,22,-23,26,-20,22,-16,15,-13,12,-8,7,-13,1,-6,-1,-11,-7,-4,-9,-9],p.hair,border,2);
    poly([-21,-20,-9,-19,-12,-23,4,-20,11,-21,19,-18,7,-17,-1,-15,-11,-17],p.hairLight);
    poly([-18,-10,-7,-13,6,-14,18,-16,16,-10,4,-9,-8,-8,-15,-5],p.gear,border,1.3);
    line([-14,-10,8,-13],p.gearLight,1.7);
  }
  line([4,-6,10,-3,17,-4],border,2.6); poly([8,-2,15,-2,13,0,9,0],cream);rect(13,-2,2,3,border);
  line([18,2,15,4,12,3],p.shade,1.3); line([10,9,14,8,18,8],border,1.6);
  ink.restore();
}
function body(p,heavy) {
  const b=heavy?1:.88;
  ink.save(); ink.scale(b,1);
  poly([-30,-147,-17,-155,-7,-155,0,-149,15,-150,27,-143,30,-132,24,-115,18,-98,15,-85,-17,-83,-23,-97,-29,-111,-38,-125,-39,-137],p.skin,border,3);
  poly([-34,-138,-27,-147,-17,-149,-12,-145,-16,-137,-28,-130,-32,-121,-37,-128],p.light);
  poly([-16,-142,-5,-147,4,-143,20,-145,25,-137,21,-128,11,-124,-3,-127,-10,-133,-20,-129],p.light);
  poly([-22,-123,-13,-129,-7,-127,1,-122,10,-121,18,-124,15,-117,2,-116,-7,-120,-15,-118,-19,-109],p.shade);
  poly([-27,-116,-22,-108,-16,-101,-12,-92,-17,-87,-22,-94,-27,-105],p.deep);
  poly([-6,-115,4,-113,12,-115,11,-110,2,-107,-5,-109],p.light);
  poly([-5,-104,2,-105,9,-107,9,-101,3,-98,-4,-100],p.light);
  line([0,-119,-2,-112,0,-108,-1,-103],p.shade,1.5);
  line([-18,-144,-12,-147,-6,-145],p.hi,2);
  poly([-12,-154,-10,-167,6,-170,10,-153,16,-147,9,-141,-1,-140,-10,-145,-17,-147],p.skin,border,1.8);
  poly([-11,-156,-7,-166,1,-160,9,-154,5,-149,-3,-149],p.shade);
  if(!heavy){
    // Sleeveless turquoise corner vest has a cream chevron and dark piping.
    poly([-32,-144,-19,-153,-10,-152,-15,-141,-12,-129,-1,-118,0,-96,-17,-90,-25,-105,-31,-121,-26,-134],p.gearDark,border,2);
    poly([-14,-152,-10,-152,-13,-140,-9,-130,1,-119,0,-112,-15,-128,-18,-140],p.trim);
    poly([21,-146,26,-143,26,-130,20,-117,13,-94,6,-94,13,-121,19,-135],p.gear,border,1.8);
    line([-24,-114,-18,-107,-9,-109],p.gearLight,2.5);
  }
  poly([-23,-94,-10,-97,17,-94,24,-79,32,-61,8,-55,0,-62,-6,-54,-35,-59,-31,-76],p.pants,border,3);
  poly([-27,-78,-20,-87,-13,-86,-20,-60,-32,-62],p.cloth);
  poly([-12,-91,-7,-90,-15,-62,-21,-63],p.gear);
  poly([4,-89,15,-90,22,-77,27,-64,18,-63,13,-74],p.cloth);
  poly([13,-89,18,-88,30,-63,26,-61],p.gearLight);
  poly([-35,-61,-8,-57,-7,-53,-35,-57],p.trim);poly([5,-60,31,-66,33,-61,8,-54],p.trim);
  poly([-24,-94,-17,-99,14,-98,19,-94,18,-87,-24,-87],p.gear,border,2);
  rect(-19,-96,33,2,p.gearLight);rect(-6,-96,11,7,p.trim);rect(-3,-94,5,3,p.gearDark);
  ink.restore();
}
function mixPoint(a,b,t){return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];}
function attackExtension(move) {
  // Chamber, snap to extension exactly on the active frame, settle back to guard.
  const wind=move.startup*.53,hold=move.startup+.045,t=move.elapsed;
  if(t<wind)return -.13*Math.sin(t/wind*Math.PI/2);
  const u=clamp((t-wind)/(move.startup-wind),0,1);
  if(t<hold)return -.13+1.13*u*u*(3-2*u);
  const v=clamp((t-hold)/(move.total-hold),0,1);
  return 1-v*v*(3-2*v);
}
function drawFighter(f,time,scale=1) {
  const p=f.hitLight>.055&&!reducedMotion.matches?litKits[f.id]:kits[f.id],heavy=f.id===0;
  const breath=reducedMotion.matches?0:Math.sin(time*(heavy?3.5:5.1)+f.id);
  let bob=breath*(heavy?1.5:2.6);
  let rearK=[-35,-40],rearF=[-49,-4],frontK=[28,-45],frontF=[39,-4];
  let rearE=[-23,-113],rearH=[28,-141],nearE=[-17,-105],nearH=[15,-132];
  let lean=0,lower=0,headTilt=0;
  const phase=f.move?attackExtension(f.move):0;
  if(heavy){rearF[0]-=5;nearE[0]-=4;nearH[1]+=2;rearH[0]+=3;}
  else {frontK[0]+=5;frontF[0]+=5;rearH=[35+breath*2,-146];nearH=[8,-143+breath];}
  if(f.moving && !f.move) {
    const stride=Math.sin(f.step);
    rearK[0]+=stride*13;rearF[0]+=stride*21;frontK[0]-=stride*12;frontF[0]-=stride*21;
    frontF[1]-=Math.max(0,stride)*7;rearF[1]-=Math.max(0,-stride)*7; bob-=Math.abs(stride)*3;
  }
  if(f.y>1) {rearK=[-27,-55];rearF=[-48,-35];frontK=[37,-71];frontF=[45,-38];lean=.09;}
  if(f.block) {rearE=[21,-116];rearH=[28,-158];nearE=[1,-112];nearH=[12,-154];lower=11;lean=.055;}
  if(f.move) {
    const m=f.move.kind;
    if(m==='light'||m==='special') {
      nearE=mixPoint(nearE,[32,-140],phase); nearH=mixPoint(nearH,[m==='light'?83:71,-145],phase);
      rearH=[21,-152];lean=.12*phase;
    } else {
      frontK=mixPoint(frontK,[46,-109],phase); frontF=mixPoint(frontF,[107,-117],phase);
      rearE=mixPoint(rearE,[-25,-130],phase);nearE=mixPoint(nearE,[-42,-119],phase);nearH=mixPoint(nearH,[-56,-140],phase);
      lean=-.26*phase;
    }
  }
  if(f.stun>0&&!f.block){
    const recoil=Math.min(1,f.stun/.13);
    lean=-.31*recoil;headTilt=-.23*recoil;nearE=mixPoint(nearE,[-26,-104],recoil);
    nearH=mixPoint(nearH,[-32,-134],recoil);rearH=mixPoint(rearH,[32,-119],recoil);
  }
  if(f.pose==='win'){nearE=[-42,-174];nearH=[-32,-216];rearE=[39,-158];rearH=[57,-196];frontF=[49,-4];lean=-.07;headTilt=-.12;bob=0;}
  if(f.pose==='down'){nearE=[-28,-111];nearH=[-23,-78];rearE=[29,-137];rearH=[36,-161];frontK=[10,-42];frontF=[7,-5];rearK=[-21,-36];rearF=[-24,-5];bob=0;}
  ink.save(); ink.translate(f.x,ground-f.y); ink.scale(f.face*scale,scale);
  if(f.pose==='down'){ink.translate(85,-15);ink.scale(.96,.65);ink.rotate(-Math.PI*.5);}
  leg([-14,-72],rearK,rearF,p,true,heavy);leg([8,-72],frontK,frontF,p,false,heavy);
  ink.translate(0,bob+lower); ink.translate(0,-85);ink.rotate(lean);ink.translate(0,85);
  arm([14,-141],rearE,rearH,p,true,heavy);
  body(p,heavy);
  ink.save();ink.translate(0,-165);ink.rotate(headTilt);head(0,0,p,heavy,time);ink.restore();
  arm([-24,-137],nearE,nearH,p,false,heavy);
  ink.restore();
}
