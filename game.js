'use strict';
const chapters = [
  {name:'Cybersecurity',title:'Night breach',tone:'#66f4ff',item:'Relay',goal:'Relays',quota:6,
   story:'Robots, viruses and worms have cut the city’s data links. Run through the three glowing relays and clear six threats to reconnect the network.',
   result:'The city is back online. A distress signal is coming from the industrial district.'},
  {name:'Industrial security',title:'The last grid',tone:'#ffbf66',item:'Control',goal:'Controls',quota:8,
   story:'The factories are losing power. Restore three plant controls and stop eight attackers before they drain the grid. Use your pulse near the central generator.',
   result:'The grid is stable. With power restored, you can bring a new ally online.'},
  {name:'Agentic AI',title:'Build a companion',tone:'#c3a1ff',item:'Module',goal:'Modules',quota:10,
   story:'Recover the sensor, reasoning core and flight unit. Assemble NOVA, a hovering robot that finds its own targets and helps you defeat ten threats.',
   result:'NOVA is flying. Your new partner has traced an emergency beacon to a biomedical lab.'},
  {name:'Biomedical AI',title:'A signal of hope',tone:'#74ffba',item:'Care pod',goal:'Pods',quota:12,
   story:'Reach three care pods, clear twelve disease swarms and defeat their giant core. NOVA can rescue you once with an emergency shield recharge.',
   result:'The pods glow green again. Families can return to the clinic, and the lab can keep working on better treatments.'}
];
const $ = id => document.getElementById(id);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const keys=new Set();
let state='brief', chapter=0, hero, nodes, enemies, effects, pointer, ally;
let kills, grid, wave, clock, spawnIn, cooldown, hurt, fireIn, droneIn, boss, notice, audio;
let bolts, novaHits, rescueReady;
let time=0, previous=performance.now();
const completions=new Set();
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const core=()=>({x:W/2,y:(H+242)/2});
function beep(hz,end,seconds=.12) {
  if(!audio || $('sound').getAttribute('aria-pressed')!=='true') return;
  const osc=audio.createOscillator(), volume=audio.createGain();
  osc.type='triangle'; osc.frequency.value=hz;
  osc.frequency.exponentialRampToValueAtTime(end,audio.currentTime+seconds);
  volume.gain.value=.07;
  volume.gain.exponentialRampToValueAtTime(.001,audio.currentTime+seconds);
  osc.connect(volume).connect(audio.destination); osc.start(); osc.stop(audio.currentTime+seconds);
}
$('sound').onclick=()=>{
  audio ??= new AudioContext();
  audio.resume();
  const on=$('sound').getAttribute('aria-pressed')!=='true';
  $('sound').setAttribute('aria-pressed',String(on));
  $('sound').textContent=on?'Sound on':'Sound off'; beep(480,960);
};
function status() {
  const current=chapters[chapter];
  $('health').value=hero.hp;
  const extra=chapter===1?' · Grid '+grid+'%':
    chapter===2 && ally?' · NOVA '+Math.min(novaHits,3)+'/3':
    chapter===3 && boss?' · Core '+Math.max(0,boss.hp):'';
  const msg=current.goal+' '+nodes.filter(n=>n.on).length+'/3 · '+Math.min(kills,current.quota)+'/'+current.quota+' cleared'+extra;
  if($('task').textContent!==msg) $('task').textContent=msg;
  $('pulse').disabled=cooldown>0;
  const label=cooldown>0?'Pulse '+cooldown.toFixed(1)+'s':'Pulse ready';
  if($('pulse').textContent!==label) $('pulse').textContent=label;
}
function notify(message) {
  $('toast').textContent=message;
  notice=2;
}
function screen(next) {
  state=next;
  keys.clear(); pointer=null;
  const current=chapters[chapter];
  const playing=state==='play', paused=state==='pause', cleared=state==='won';
  $('brief').hidden=playing;
  $('deck').hidden=playing || paused;
  $('tools').hidden=!playing;
  $('pause').hidden=!playing;
  $('reset').hidden=!paused;
  $('toast').textContent='';
  if(!playing) {
    $('label').textContent=paused?'Mission paused':cleared?'Mission complete':state==='lost'?'Signal lost':'Mission 0'+(chapter+1)+' / 04';
    $('title').textContent=cleared && chapter===3?'Lab restored':current.title;
    $('story').textContent=cleared?current.result:state==='lost'?(grid<=0?'The grid ran out of power. Stay near the generator between control visits.':'Your shield ran out. Keep moving, collect objectives to recharge, and pulse when surrounded.'):current.story;
    $('start').textContent=paused?'Resume':cleared?(chapter===3?'Play again':'Next mission →'):state==='lost'?'Retry mission':'Start mission →';
    if(state!=='brief') $('start').focus({preventScroll:true});
  }
  [...$('deck').children].forEach((button,i)=>{
    button.setAttribute('aria-pressed',String(i===chapter));
    button.firstChild.textContent=(completions.has(i)?'✓ ':'')+'0'+(i+1);
  });
  status();
}
function reset(i,play=false) {
  lastScreen=null;
  chapter=i;
  const current=chapters[i];
  document.documentElement.style.setProperty('--tone',current.tone);
  buildScene(i,current.tone);
  hero={...core(),hp:100,dir:1,walk:false};
  nodes=[[.15,.33],[.83,.27],[.62,.82]].map(([x,y],j)=>({
    x:W*x,y:242+(H-242)*y,on:false,
    label:i===2?['Sensor','AI core','Flight'][j]:current.item+' '+(j+1)
  }));
  enemies=[]; effects=[]; bolts=[]; novaHits=0; boss=null; ally=i===3; rescueReady=i===3;
  kills=wave=clock=cooldown=hurt=fireIn=droneIn=notice=0;
  grid=100; spawnIn=.4;
  $('zone').textContent='0'+(i+1)+' / '+current.name;
  screen(play?'play':'brief');
  if(play) {
    beep(330,880,.32); notify('Move through the glowing markers');
    document.querySelector('.console').scrollIntoView({block:'nearest'});
  }
}
chapters.forEach((c,i)=>{
  const button=document.createElement('button');
  button.append(document.createElement('small'),c.name);
  button.onclick=()=>reset(i);
  $('deck').append(button);
});
$('start').onclick=()=>{
  if(state==='pause') screen('play');
  else reset(state==='won'?(chapter+1)%4:chapter,true);
};
$('pause').onclick=()=>screen('pause');
$('reset').onclick=()=>reset(chapter,true);
function pause() { if(state==='play') screen('pause'); }
window.addEventListener('blur',pause);
document.addEventListener('visibilitychange',()=>{ if(document.hidden) pause(); });
function pulse() {
  if(state!=='play'||cooldown>0) return;
  cooldown=4;
  bolts=bolts.filter(b=>distance(hero,b)>220);
  effects.push({type:'ring',x:hero.x,y:hero.y-20,life:.45,color:tone});
  for(const e of enemies) if(distance(hero,e)<205) {
    e.hp-=5; e.hit=.15;
  }
  beep(420,52,.36);
}
$('pulse').onclick=pulse;
window.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey) return;
  if(e.key==='Escape'||e.key.toLowerCase()==='p') {
    if(e.repeat) return;
    if(state==='pause') screen('play'); else pause();
  }
  if(state!=='play') return;
  const k=e.key.toLowerCase();
  if(k===' ' && !e.target.matches('button,a')) { e.preventDefault(); if(!e.repeat) pulse(); }
  if(['arrowup','arrowdown','arrowleft','arrowright','w','a','s','d'].includes(k)) {
    e.preventDefault(); keys.add(k);
  }
});
window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
function aim(e) {
  const box=canvas.getBoundingClientRect();
  pointer={id:e.pointerId,x:(e.clientX-box.left)*W/box.width,y:(e.clientY-box.top)*H/box.height};
}
canvas.onpointerdown=e=>{
  if(state!=='play') return;
  canvas.setPointerCapture(e.pointerId); aim(e);
};
canvas.onpointermove=e=>{ if(pointer?.id===e.pointerId) aim(e); };
canvas.onlostpointercapture=e=>{ if(pointer?.id===e.pointerId) pointer=null; };
function addEnemy(giant=false) {
  const n=wave++;
  const edge=n%4;
  const kind=giant?'virus':['bot','worm','virus'][(n+chapter)%3];
  const e={kind,x:edge===0?0:edge===2?W:W*(.1+Math.random()*.8),
    y:edge===1?260:edge===3?H-16:290+Math.random()*(H-320),
    hp:giant?30:kind==='bot'?5:3, size:giant?2.05:1, hit:0, vx:0,
    shot:giant ? 0.7 : 0.95,
    speed:giant?46:62+chapter*8+(kind==='worm'?24:0), siege:chapter===1&&n%2===0};
  enemies.push(e);
  if(giant) { boss=e; notify('Disease core detected'); }
}
function burst(x,y,color) {
  for(let i=0;i<10;i++) effects.push({type:'spark',x,y,color,life:.35,dx:Math.cos(i*2.4)*115,dy:Math.sin(i*2.4)*115});
}
function shoot(source,robot) {
  let best=null, range=robot?440:320;
  for(const e of enemies) {
    const d=distance(source,e);
    if(e.hp>0 && d<range) { best=e; range=d; }
  }
  if(!best) return false;
  best.hp--; best.hit=.10;
  if(robot) novaHits++;
  if(!robot) hero.dir=best.x>hero.x?1:-1;
  effects.push({type:'beam',x:source.x+(robot?0:hero.dir*27),y:source.y-(robot?0:38),
    u:best.x,v:best.y-26*best.size,color:robot?'#f5baff':tone,life:.12});
  beep(robot?890:620,190,.08);
  return true;
}
function companion() {
  return {x:clamp(hero.x-hero.dir*60,26,W-26),y:hero.y-103};
}
function damage(amount) {
  if(hurt>0) return;
  hero.hp=Math.max(0,hero.hp-amount);
  hurt=.85; beep(135,45,.25);
  if(rescueReady && hero.hp<=20) {
    rescueReady=false;
    hero.hp+=40;
    hurt=1.7;
    burst(hero.x,hero.y-46,tone);
    notify('NOVA · emergency shield +40');
    beep(490,980,.3);
  }
}
function volley(e) {
  const angle=Math.atan2(hero.y-e.y,hero.x-e.x);
  for(const offset of e===boss?[-.47,-.23,0,.23,.47]:[0]) {
    bolts.push({x:e.x,y:e.y,dx:Math.cos(angle+offset)*192,dy:Math.sin(angle+offset)*192});
  }
  e.shot=e===boss?1.55:2.4;
}
function update(dt) {
  clock+=dt; hurt-=dt; fireIn-=dt; droneIn-=dt; spawnIn-=dt; notice-=dt;
  cooldown=Math.max(0,cooldown-dt);
  if(notice<=0 && $('toast').textContent) $('toast').textContent='';
  const held=(a,b)=>Number(keys.has(a)||keys.has(b));
  let dx=held('d','arrowright')-held('a','arrowleft');
  let dy=held('s','arrowdown')-held('w','arrowup');
  if(pointer) { dx=pointer.x-hero.x; dy=pointer.y-hero.y; }
  const length=Math.hypot(dx,dy);
  hero.walk=length>(pointer?5:0);
  if(hero.walk) {
    const speed=dt*300/length;
    hero.x=clamp(hero.x+dx*speed,28,W-28);
    hero.y=clamp(hero.y+dy*speed,256,H-21);
    if(dx) hero.dir=Math.sign(dx);
  }
  for(const n of nodes) if(!n.on && distance(n,hero)<46) {
    n.on=true; hero.hp=Math.min(100,hero.hp+18);
    burst(n.x,n.y-30,tone); beep(520,1250,.24);
    notify(n.label+(chapter===2?' collected':' restored'));
  }
  const ready=nodes.every(n=>n.on);
  if(ready && chapter===2 && !ally) { ally=true; notify('NOVA online · land 3 support hits'); }
  if(spawnIn<=0 && enemies.length<10) {
    addEnemy(); spawnIn=Math.max(.73,1.28-chapter*.13-clock*.006);
  }
  if(chapter===3 && kills>=8 && !boss) addEnemy(true);
  if(fireIn<=0 && shoot(hero,false)) fireIn=.235;
  if(ally && droneIn<=0 && shoot(companion(),true)) droneIn=.33;
  for(const e of enemies) {
    if(e.hp<=0) { kills++; burst(e.x,e.y-25,red); continue; }
    e.hit-=dt;
    const target=e.siege?core():hero;
    const d=distance(e,target)||1;
    if((e.kind==='bot'||e===boss) && (e.shot-=dt)<=0) volley(e);
    e.vx=(target.x-e.x)/d;
    e.x+=e.vx*e.speed*dt;
    e.y+=(target.y-e.y)/d*e.speed*dt;
    if(d<29*e.size+10) {
      if(e.siege) { grid-=20; e.hp=0; burst(e.x,e.y,red); notify('Generator hit'); }
      else if(hurt<=0) {
        damage(16);
        const side=e.x>hero.x?1:-1;
        e.x=clamp(e.x+side*95,0,W);
        e.y=clamp(e.y+(e.y>hero.y?60:-60),255,H-10);
      }
    }
  }
  enemies=enemies.filter(e=>e.hp>0);
  bolts=bolts.filter(b=>{
    b.x+=b.dx*dt; b.y+=b.dy*dt;
    if(distance(hero,b)<26) { damage(12); return false; }
    return b.x>0 && b.x<W && b.y>220 && b.y<H;
  });
  effects=effects.filter(f=>(f.life-=dt)>0);
  status();
  if(hero.hp<=0||grid<=0) screen('lost');
  else if(ready && kills>=chapters[chapter].quota && (chapter!==2 || novaHits>=3) && (chapter!==3 || boss?.hp<=0)) {
    completions.add(chapter); beep(420,1420,.6); screen('won');
  }
}
function render(t) {
  g.drawImage(backdrop,0,0,W,H);
  if(!reduced.matches) for(let i=0;i<52;i++) {
    rect((i*97+t*12)%W,238-(i*67+t*(i%7+5))%238,2,2,tone+'89');
  }
  if(state!=='play' && state!=='pause') {
    const x=narrow?W*.56:W*.745, y=narrow?H*.49:H*.83;
    const s=narrow?Math.min(2.4,W/170):2.85;
    glow(x,y-75*s,155*s,tone+'36');
    defender(x,y,s,t,false,-1);
    if(chapter>=2) {
      place(Math.min(W-21*s,x+52*s),y-84*s,s*.72);
      drone(0,0,t);
      g.restore();
    }
    else foe({x:x+52*s,y:y-9*s,size:s*.59,kind:chapter?'bot':'worm',vx:-1},t);
    return;
  }
  if(chapter===1) {
    const p=core();
    oval(p.x,p.y,49,17,'#192737',tone);
    rect(p.x-24,p.y-61,48,58,'#172637');
    for(let i=0;i<5;i++) rect(p.x-20,p.y-56+i*10,40,6,i<grid/20?tone:red);
    text('GRID',p.x,p.y+25,tone);
  }
  for(const n of nodes) {
    place(n.x,n.y);
    const c=n.on?'#65ffa6':tone;
    oval(0,0,37,14,c+'22',c);
    if(!n.on) {
      glow(0,-29,53,c+'65');
      g.translate(0,reduced.matches?0:Math.sin(t*3)*4);
      shape('M0-54 17-35 0-16-17-35Z',ink,c,3);
      rect(-9,-37,18,4,c); rect(-2,-44,4,18,c);
    }
    text(n.on?'✓':n.label,0,n.on?-5:23,c,17);
    g.restore();
  }
  if(pointer) oval(pointer.x,pointer.y,12,12,null,'#ffffffaa');
  for(const e of [...enemies,hero].sort((a,b)=>a.y-b.y)) {
    if(e===hero) {
      if(hurt>0) oval(e.x,e.y-57,47,66,'#ff34512a',red);
      defender(e.x,e.y,.88,t,e.walk,e.dir);
      if(ally) { const p=companion(); drone(p.x,p.y,t); }
    } else {
      foe(e,t);
      if((e.kind==='bot'||e===boss) && e.shot<.4) {
        line(e.x,e.y-25,hero.x,hero.y-25,red+'99',1.5);
      }
      if(e===boss) {
        rect(e.x-38,e.y-120,76,7,ink);
        rect(e.x-38,e.y-120,76*e.hp/30,7,red);
      }
    }
  }
  for(const b of bolts) {
    line(b.x-b.dx*.07,b.y-28-b.dy*.07,b.x,b.y-28,red,6);
    oval(b.x,b.y-28,5,5,'#fff4c3',red);
  }
  for(const f of effects) {
    g.globalAlpha=Math.min(1,f.life*7);
    if(f.type==='beam') { line(f.x,f.y,f.u,f.v,f.color,5); line(f.x,f.y,f.u,f.v,'white',1.5); }
    if(f.type==='spark') rect(f.x+f.dx*(.35-f.life),f.y+f.dy*(.35-f.life),5,5,f.color);
    if(f.type==='ring') { const r=205*(1-f.life/.45); oval(f.x,f.y,r,r*.78,tone+'18',tone); }
    g.globalAlpha=1;
  }
}
function animate(now) {
  const dt=Math.min((now-previous)/1000,.05);
  previous=now;
  if(state==='play') update(dt);
  if(state==='play'||(!reduced.matches && state!=='pause')) time+=dt;
  if(state==='play'||state!==lastScreen||(!reduced.matches && state!=='pause')) render(time);
  lastScreen=state;
  requestAnimationFrame(animate);
}
window.addEventListener('resize',()=>{
  lastScreen=null;
  const oldW=W, oldH=H;
  buildScene(chapter,chapters[chapter].tone);
  for(const item of [hero,...nodes,...enemies,...bolts]) {
    item.x*=W/oldW;
    item.y=242+(item.y-242)*(H-242)/(oldH-242);
  }
  pointer=null;
});
let lastScreen;
reset(0);
requestAnimationFrame(animate);
