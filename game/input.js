const controls=document.getElementById('controls');
const keyOwners=new Map();
for(const [id,map] of keymap.entries())for(const [kind,code] of Object.entries(map))keyOwners.set(code,{id,kind});
function hold(code) {
  const owner=keyOwners.get(code);
  if(!owner||scene!=='play'||paused)return;
  frozen=false;
  if(!keys.has(code)) {keys.add(code);action(owner.id,owner.kind);}
}
function pauseRound() {
  if(scene!=='play')return;
  paused=!paused;keys.clear();syncControls();announce(paused?'Paused. Escape to resume.':'Fight resumed.');
}
function toggleSound() {
  muted=!muted;if(!muted){unlockAudio();tone(330,440,.12,.04);}
  const button=document.getElementById('sound');button.setAttribute('aria-pressed',String(!muted));
}
function button(id,label,x,y,w,h) {
  const el=document.createElement('button');el.type='button';el.id=id;el.setAttribute('aria-label',label);el.title=label;
  el.style.left=x/W*100+'%';el.style.top=y/H*100+'%';el.style.width=w/W*100+'%';el.style.height=h/H*100+'%';
  el.addEventListener('pointerenter',()=>{hover=id;});el.addEventListener('pointerleave',()=>{if(hover===id)hover='';});
  controls.appendChild(el);return el;
}
function syncControls() {
  controls.replaceChildren();hover='';
  const sound=button('sound','Toggle sound',1123,6,131,38);sound.setAttribute('aria-pressed',String(!muted));sound.onclick=toggleSound;
  if(scene==='play')button('pause',paused?'Resume fight':'Pause fight',1015,6,87,38).onclick=pauseRound;
  if(scene==='start'||scene==='end'||paused) {
    const start=scene==='start',end=scene==='end';
    const main=button('primary',start?'Enter ring':end?'Rematch':'Resume',start?540:end?551:548,start?412:end?441:315,start?200:end?178:184,40);
    main.onclick=()=>{unlockAudio();if(paused)pauseRound();else begin();};
  }
  if(scene!=='play'||paused)return;
  for(const [id,map] of keymap.entries()){
    for(const [k,kind] of commands.entries()){
      const code=map[kind],cx=(id?648:18)+guideColumns[k];
      const el=button(code,kits[id].name+' '+keyNames[k]+' ('+keyLabels[id][k]+')',cx-33,657,66,67);
      el.addEventListener('pointerdown',e=>{
        if(e.button!==0)return; e.preventDefault();unlockAudio();el.setPointerCapture(e.pointerId);hold(code);
      });
      for(const event of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(event,()=>keys.delete(code));
      // Native keyboard or assistive-technology activation of a virtual key.
      el.onclick=e=>{if(e.detail===0){unlockAudio();hold(code);if(['left','right','block'].includes(kind))setTimeout(()=>keys.delete(code),180);else keys.delete(code);}};
    }
  }
}
window.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey)return;
  if(e.code==='Enter' && e.target instanceof HTMLButtonElement)return;
  if(e.code==='Enter'&&scene==='start'||e.code==='KeyR'&&scene==='end'){
    e.preventDefault();if(!e.repeat){unlockAudio();begin();}return;
  }
  if(e.code==='Escape'&&scene==='play'){e.preventDefault();if(!e.repeat)pauseRound();return;}
  if(keyOwners.has(e.code)){e.preventDefault();if(!e.repeat){unlockAudio();hold(e.code);}}
});
window.addEventListener('keyup',e=>keys.delete(e.code));
function leaveGame(){keys.clear();if(scene==='play'&&!paused&&!frozen)pauseRound();}
window.addEventListener('blur',leaveGame);
document.addEventListener('visibilitychange',()=>{if(document.hidden)leaveGame();});
paintArena(true);syncControls();stageShot(params.get('shot'));render();
let previous=null,remaining=0,animationRequest,fallbackTimer;
function frame(now) {
  cancelAnimationFrame(animationRequest);clearTimeout(fallbackTimer);
  if(previous!==null)remaining+=Math.min((now-previous)/1000,.12);
  previous=now;
  while(remaining>=1/120){tick(1/120);remaining-=1/120;}
  render();animationRequest=requestAnimationFrame(frame);
  // Keep a visible software-rendered page playable if its compositor stops issuing frames.
  fallbackTimer=setTimeout(()=>frame(performance.now()),80);
}
frame(performance.now());
