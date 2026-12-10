(() => {
'use strict';
const one = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)];
const canvas=one('#orbit'), ctx=canvas.getContext('2d');
const views=[
  ['Identity / The access boundary','Verify identity and role before allowing access.','#e9ff66','#ab87ff'],
  ['Cloud / Layers of protection','Control public access, configure encryption and keep object versions.','#77fbd5','#a9acff'],
  ['Signals / From event to review','Log decisions and give analysts context to investigate.','#ff9bcd','#edacff']
];
let scene=0;
all('[data-scope]').forEach(b=>b.addEventListener('click',()=>{
  scene=Number(b.dataset.scope);
  one('#scope-title').textContent=views[scene][0];one('#scope-copy').textContent=views[scene][1];
  all('[data-scope]').forEach(k=>k.setAttribute('aria-pressed',String(k===b)));
  paint();
}));
const preference=matchMedia('(prefers-reduced-motion: reduce)'), pause=one('#pause');
let paused=false, phase=.45, last=0, ticket=0, cssW=1, cssH=1, scale=1, drag=null;
function syncPause(){pause.setAttribute('aria-pressed',String(paused));pause.textContent=paused?'Play motion':'Pause motion';}
function frame(t){
  ticket=0;
  if(last) phase+=Math.min(36,t-last)*(preference.matches ? .00018 : .00043);
  last=t;paint();schedule();
}
function schedule(){
  if(!ctx||paused||document.hidden||ticket||drag)return;
  ticket=requestAnimationFrame(frame);
}
function stop(){if(ticket)cancelAnimationFrame(ticket);ticket=0;last=0;}
pause.addEventListener('click',()=>{paused=!paused;syncPause();paused?stop():schedule();});
syncPause();
function resize(){
  if(!ctx)return;
  const bounds=canvas.getBoundingClientRect();cssW=Math.max(1,bounds.width);cssH=Math.max(1,bounds.height);
  scale=Math.min(devicePixelRatio||1,2);
  canvas.width=Math.round(cssW*scale);canvas.height=Math.round(cssH*scale);paint();
}
function paint(){
  if(!ctx)return;
  ctx.setTransform(scale,0,0,scale,0,0);ctx.clearRect(0,0,cssW,cssH);
  const w=cssW,h=cssH,R=Math.min(w,h)*.34, cx=w/2,cy=h*.49, [,,key,wire]=views[scene];
  const co=Math.cos(phase),si=Math.sin(phase);
  function proj([x,y,z]){
    const X=x*co+z*si, Z=-x*si+z*co, Y=y*.94-Z*.342, depth=y*.342+Z*.94;
    const f=3.7/(3.7-depth);
    return [cx+X*R*f,cy+Y*R*f,depth];
  }
  function stroke(pts,col,alpha,width=1){ctx.beginPath();pts.map(proj).forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.globalAlpha=alpha;ctx.strokeStyle=col;ctx.lineWidth=width;ctx.stroke();ctx.globalAlpha=1;}
  function loop(f,n=72){return Array.from({length:n+1},(_,i)=>f(i*2*Math.PI/n));}
  function dot(p,col,s){const [x,y]=proj(p);ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,s,0,Math.PI*2);ctx.fill();}
  ctx.beginPath();ctx.ellipse(cx,cy,R*1.16,R*1.16,0,0,Math.PI*2);ctx.strokeStyle='#e7ccff55';ctx.setLineDash([2,7]);ctx.stroke();ctx.setLineDash([]);
  ctx.beginPath();ctx.moveTo(cx,14);ctx.lineTo(cx,h-16);ctx.moveTo(15,cy);ctx.lineTo(w-15,cy);ctx.strokeStyle='#e7ccff39';ctx.stroke();
  if(scene===0){
    for(let j=0;j<12;j++){const k=j*Math.PI/6;stroke(loop(a=>[Math.cos(a)*Math.cos(k),Math.sin(a),Math.cos(a)*Math.sin(k)]),wire,.64);}
    for(let j=-4;j<=4;j++){const y=j/5,r=Math.sqrt(1-y*y);stroke(loop(a=>[r*Math.cos(a),y,r*Math.sin(a)]),wire,.65);}
    stroke(loop(a=>[1.29*Math.cos(a),.22*Math.sin(a),1.29*Math.sin(a)]),key,.85,1.4);
    for(let i=0;i<3;i++){const a=phase*1.3+i*2.094;dot([1.29*Math.cos(a),.22*Math.sin(a),1.29*Math.sin(a)],key,4);}
  } else if(scene===1){
    for(let j=0;j<5;j++){
      const y=(j-2)*.36, rad=1.04-j*.075;
      const square=loop(a=>[rad*Math.cos(a+Math.PI/4),y,rad*Math.sin(a+Math.PI/4)],4);
      stroke(square,j===2?key:wire,.9,j===2?2:1);
      square.slice(0,4).forEach(p=>dot(p,j===2?key:wire,j===2?3.7:2));
    }
    for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4;stroke([[1.04*Math.cos(a),-.72,1.04*Math.sin(a)],[.74*Math.cos(a),.72,.74*Math.sin(a)]],wire,.6);}
    stroke(loop(a=>[1.25*Math.cos(a),.08,1.25*Math.sin(a)]),key,.58);
  } else {
    for(let j=0;j<8;j++){
      const y=(j-3.5)*.19;
      stroke(loop(a=>{const r=.79+.15*Math.cos(5*a+j*.55+phase);return [r*Math.cos(a),y+.09*Math.sin(3*a+j*.4),r*Math.sin(a)];}),j===3||j===4?key:wire,.8,j===4?2:1);
    }
    stroke(loop(a=>[1.23*Math.cos(a),.12*Math.sin(a),1.23*Math.sin(a)]),wire,.6);
    for(let i=0;i<4;i++){const a=phase*1.5+i*Math.PI/2;dot([1.23*Math.cos(a),.12*Math.sin(a),1.23*Math.sin(a)],key,3.4);}
  }
  ctx.font='10px monospace';ctx.fillStyle='#eee2fd';ctx.fillText(['ID / 01','S3 / 02','LOG / 03'][scene],12,h-17);
}
canvas.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0)return;
  drag={id:e.pointerId,x:e.clientX};canvas.setPointerCapture(e.pointerId);stop();
});
canvas.addEventListener('pointermove',e=>{
  if(!drag||drag.id!==e.pointerId)return;
  phase+=(e.clientX-drag.x)*.013;drag.x=e.clientX;paint();
});
function endDrag(e){if(drag&&drag.id===e.pointerId){drag=null;schedule();}}
['pointerup','pointercancel','lostpointercapture'].forEach(name=>canvas.addEventListener(name,endDrag));
canvas.addEventListener('keydown',e=>{
  if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
  e.preventDefault();phase+=e.key==='ArrowLeft'?-.16:.16;paint();
});
if(ctx){
  if('ResizeObserver' in window)new ResizeObserver(resize).observe(canvas);
  else addEventListener('resize',resize);
  document.addEventListener('visibilitychange',()=>document.hidden?stop():schedule());
  resize();schedule();
}else{pause.disabled=true;}
})();

(() => {
'use strict';
const $ = id => document.getElementById(id);
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const orbit=$('orbit'), scanner=$('motion-scan'), field=$('motion-ink'), ctx=field.getContext('2d'), hint=$('scope-hint');
let f=0, last=0, target=null, point=null, pressure=0, sparks=[], down=null;
function queue(){if(!f&&!motion.matches)f=requestAnimationFrame(draw);}
function draw(time){
  f=0;
  const dt=last?Math.min(34,time-last):16;last=time;
  const bounds=orbit.getBoundingClientRect(), {width:w,height:h}=bounds;
  if(w<1||h<1)return;
  pressure+=((target?1:0)-pressure)*Math.min(1,dt/80);
  if(target){
    if(!point)point=[...target];
    else{point[0]+=(target[0]-point[0])*Math.min(1,dt/40);point[1]+=(target[1]-point[1])*Math.min(1,dt/40);}
  }
  if(point&&pressure>.018){
    scanner.hidden=false;
    const radius=Math.min(106,w*.24)*pressure;
    const stretch=target?Math.min(31,Math.hypot(target[0]-point[0],target[1]-point[1])*.45):0;
    const angle=target?Math.atan2(target[1]-point[1],target[0]-point[0]):0;
    const shape=Array.from({length:28},(_,i)=>{
      const a=i*Math.PI/14,r=radius*(1+.11*Math.sin(a*4+time/150)+.075*Math.cos(a*3-time/110))+stretch*Math.cos(a-angle);
      return (point[0]+Math.cos(a)*r).toFixed(1)+'px '+(point[1]+Math.sin(a)*r).toFixed(1)+'px';
    });
    scanner.style.clipPath='polygon('+shape.join(',')+')';
  }else{scanner.hidden=true;if(!target)point=null;}
  if(ctx&&sparks.length){
    field.hidden=false;const d=Math.min(window.devicePixelRatio||1,1.5), W=Math.round(w*d), H=Math.round(h*d);
    if(field.width!==W||field.height!==H){field.width=W;field.height=H;}
    ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,w,h);
    sparks=sparks.filter(p=>p.life>0);
    for(const p of sparks){
      p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=Math.pow(.96,dt/16);p.vy+=dt*.00017;p.life-=dt;
      ctx.globalAlpha=Math.max(0,p.life/760);ctx.fillStyle=p.c;ctx.fillRect(p.x,p.y,p.s,p.s);
    }
    ctx.globalAlpha=1;
    sparks=sparks.filter(p=>p.life>0);field.hidden=!sparks.length;
  }else field.hidden=true;
  if(target||pressure>.018||sparks.length)queue();else last=0;
}
orbit.addEventListener('pointermove',e=>{
  if(e.pointerType==='mouse'&&!motion.matches){
    const box=orbit.getBoundingClientRect();target=[e.clientX-box.left,e.clientY-box.top];queue();
  }
});
orbit.addEventListener('pointerleave',()=>{target=null;queue();});
orbit.addEventListener('lostpointercapture',()=>{
  if(!orbit.matches(':hover')){target=null;queue();}
});
orbit.addEventListener('pointerdown',e=>{if(e.isPrimary&&e.button===0)down=[e.clientX,e.clientY,e.pointerId];});
orbit.addEventListener('pointercancel',()=>{down=null;});
orbit.addEventListener('pointerup',e=>{
  if(!down||down[2]!==e.pointerId)return;
  const move=Math.hypot(e.clientX-down[0],e.clientY-down[1]);down=null;
  if(move>8||!ctx||motion.matches)return;
  const box=orbit.getBoundingClientRect(), x=e.clientX-box.left,y=e.clientY-box.top;
  for(let i=0;i<65;i++){
    const a=Math.random()*Math.PI*2,v=.05+Math.pow(Math.random(),.6)*.41;
    sparks.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:380+Math.random()*380,s:1+Math.random()*3,c:['#efff75','#a68fff','#fff'][i%3]});
  }
  if(sparks.length>180)sparks=sparks.slice(-180);queue();
});
function resetEffects(){
  hint.textContent=motion.matches?'DRAG ↔ ROTATE':'MOVE TO REVEAL / CLICK TO BURST';
  if(motion.matches){
    if(f)cancelAnimationFrame(f);f=0;last=0;target=null;point=null;pressure=0;sparks=[];scanner.hidden=true;field.hidden=true;
  }
}
motion.addEventListener('change',resetEffects);resetEffects();
const launch=$('launch'), tunnel=$('tunnel'), screen=$('tunnel-canvas'), tctx=screen.getContext('2d');
let flight=0, begin=null;
function land(){
  if(flight)cancelAnimationFrame(flight);flight=0;begin=null;
  if(tunnel.open)tunnel.close();
  const project=$('projects');
  if(location.hash!=='#projects')location.hash='projects';
  project.scrollIntoView({behavior:'instant',block:'start'});
  project.tabIndex=-1;project.focus({preventScroll:true});
}
function fly(t){
  flight=0;if(!tunnel.open)return;
  if(begin===null)begin=t;
  const progress=Math.min(1,(t-begin)/990), w=screen.width,h=screen.height,cx=w/2,cy=h/2;
  tctx.fillStyle='#151230';tctx.fillRect(0,0,w,h);
  const vanishing=Math.min(w,h)*.22,corners=8;
  for(let j=0;j<21;j++){
    const d=1-(j/21+progress*1.5)%1, radius=vanishing/(.13+d*3.1), twist=progress*.4+d*.75;
    tctx.beginPath();
    for(let i=0;i<=corners;i++){
      const angle=twist+i*Math.PI*2/corners,x=cx+radius*Math.cos(angle)*1.52,y=cy+radius*Math.sin(angle);
      if(i===0)tctx.moveTo(x,y);else tctx.lineTo(x,y);
    }
    tctx.strokeStyle=j%4===0?'#eaff70':'#8f78fb';tctx.globalAlpha=(1-d*.7)*.7;tctx.lineWidth=j%4===0?2:1;tctx.stroke();
  }
  tctx.globalAlpha=1;
  if(progress<1)flight=requestAnimationFrame(fly);else land();
}
if(tctx&&typeof tunnel.showModal==='function'){
  launch.hidden=false;
  launch.addEventListener('click',()=>{
    if(tunnel.open)return;
    if(motion.matches){land();return;}
    tunnel.showModal();$('tunnel-skip').focus();
    const d=Math.min(window.devicePixelRatio||1,1.5);
    screen.width=Math.round(innerWidth*d);screen.height=Math.round(innerHeight*d);
    flight=requestAnimationFrame(fly);
  });
  $('tunnel-skip').addEventListener('click',land);
  tunnel.addEventListener('cancel',e=>{e.preventDefault();land();});
  motion.addEventListener('change',e=>{if(e.matches&&tunnel.open)land();});
}
})();
