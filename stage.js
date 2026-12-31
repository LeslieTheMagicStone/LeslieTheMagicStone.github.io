'use strict';
const $=id=>document.getElementById(id);
const en=()=>document.documentElement.lang==='en';
const choose=(zh,english)=>en()?english:zh;
const clamp=(x,min=0,max=1)=>Math.max(min,Math.min(max,x));
const lobby=$('lobby'),work=$('work'),film=$('film');
const articles=[$('case'),$('case-puc')];
const paper='#f6f6f3';
const bands=['conga','cowbell','clap','star_collect'];
const samples={};
let unfolding=false;
let muted=false,activeCall=false,lingerTimer;
for(const key of [...bands,'ring','voice']){
 const clip=samples[key]=new Audio();
 clip.preload='none';clip.src='media/'+key+'.wav';
 clip.volume=({ring:.18,voice:.86,conga:.52,cowbell:.4,clap:.42,star_collect:.54})[key];
}
function primeBands(except){
 for(const key of bands){
  if(key===except)continue;
  const clip=samples[key];
  if(clip.preload==='auto')continue;
  clip.preload='auto';
  if(!clip.readyState&&clip.networkState!==HTMLMediaElement.NETWORK_LOADING)clip.load()
 }
}
function sound(key,enteringLobby=false){
 if(muted||document.hidden||(lobby.hidden&&!enteringLobby))return;
 pauseFilms();pausePreviews();
 const clip=samples[key];
 clip.preload='auto';
 clip.muted=false;
 clip.currentTime=0;
 clip.play().catch(error=>{if(key==='voice'&&error.name!=='AbortError')endCall()})
}
// WebKit can grant playback per element. Start the selected sample in the
// gesture and prime the other pads silently before the first touch move.
let primed=false;
function startFader(band){
 sound(bands[band]);
 if(muted||primed)return;
 primed=true;
 for(const key of bands){
  const pad=samples[key];
  if(key===bands[band]||!pad.paused)continue;
  pad.preload='auto';
  pad.muted=true;
  pad.play().then(()=>{
   if(pad.muted){pad.pause();pad.currentTime=0;pad.muted=muted}
  }).catch(()=>{pad.muted=muted;primed=false})
 }
}
function stageText(){
 const label=activeCall?choose('挂断','Hang up'):choose('接听','Pick up');
 $('call-line').hidden=!activeCall;
 const canvas=$('stage-phone');
 canvas.setAttribute('aria-pressed',String(activeCall));
 canvas.setAttribute('aria-label',activeCall?label:en()?canvas.dataset.en:canvas.dataset.zh)
}
function endCall(){
 clearTimeout(lingerTimer);activeCall=false;
 samples.voice.pause();samples.ring.pause();
 stageText();phone.request()
}
function stopSounds(keepTails=false,keepRing=false){
 if(activeCall)endCall();
 for(const [key,clip] of Object.entries(samples)){
  if((keepTails&&bands.includes(key))||(keepRing&&key==='ring'))continue;
  clip.pause()
 }
}
function pickup(){
 if(activeCall){endCall();return}
 stopSounds();
 if(muted)setSound(false);
 activeCall=true;sound('voice');stageText();phone.request()
}
samples.voice.onended=()=>{
 if(activeCall&&samples.voice.ended)lingerTimer=setTimeout(endCall,1300)
};

// Build reusable lines of outlines. Each control point is projected into the quadrilateral.
const typeCache=new Map();
function outline(text){
 if(typeCache.has(text))return typeCache.get(text);
 let x=0,letters=[];
 for(const c of text){
  if(c===' '){x+=205;continue}
  const [left,top,width,height,shape]=glyphs[c];
  letters.push([c,x,left,top,height,shape]);x+=width+(c.charCodeAt(0)>255?6:33)
 }
 const line={letters,advance:x-(text.charCodeAt(0)>255?6:33)};typeCache.set(text,line);return line;
}

// Geometry, input and animation clocks belong to one canvas, even when both are visible.
function createStage(canvas,isPhone){
 const toy=canvas.parentElement,ctx=canvas.getContext('2d');
 const image=new Image();
 function loadImage(){
  if(!image.src)image.src=isPhone?'media/phone.webp':'media/scanner.webp'
 }
 image.onload=image.onerror=()=>{
  request();
  if(!isPhone)warmLobby()
 };
 const handle=toy.querySelector('.handle');
 let w,h,dpr,portrait,s,center,scan,handsetBox,drag=null;
 // Mouth of the glass at the left contour, measured on the 1280 × 1151 matte.
 const nozzleU=9/1280,nozzleV=280/1151;
 let hovering=false,overBars=false,hoverK=0;
 let interacted=false,cueAt=0,cueActive=false,hitK=0,glintK=0;
 let aim=.54,pos=.54,liftK=0,last=0,introStart=null,frame=0;
 let visible=false,needsIntro=!isPhone,ringStart=0,wakeup=0;

 function layout(){
  w=canvas.clientWidth;h=canvas.clientHeight;
  if(!w||!h)return;
  dpr=Math.min(2,devicePixelRatio||1);
  if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){
   canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)
  }
  portrait=w/h<.93;
  const foot=toy.nextElementSibling.offsetTop;
  const rail=lobby.querySelector('.lobby-head').offsetHeight;
  const bottom=foot-(isPhone&&w<=1200?46:14);
  const top=rail+12;
  // Fit both extremes of the scanner travel, or the whole ringing phone
  // and type group, into the space between the two HTML control bands.
  const span=isPhone?(portrait?(en()?1200:1070):660):(portrait?816:754);
  s=Math.max(.1,Math.min(w/(portrait?748:1530),(bottom-top)/span,isPhone?1.45:1.12));
  center=(top+bottom)/2-(isPhone||portrait?0:50*s);
  scan=portrait?{x:-337,y:en()?-246:-223,a:350,b:en()?158:166}:
    {x:-643,y:-181,a:en()?680:617,b:en()?222:209};
  if(isPhone){
   const size=portrait?472:476;
   handsetBox={size,high:size*1005/1400,left:portrait?-267:-719,top:portrait?(en()?-568:-503):-158}
  }else{
   scan.lens=portrait?43:(en()?194:118);
   scan.drawW=portrait?326:568;scan.drawH=scan.drawW*1151/1280;
   handle.style.left=(w/2+(portrait?144:387)*s)+'px';
   handle.style.top=(center+(portrait?-119:-31)*s)+'px';
   handle.style.width=(portrait?166:271)*s+'px';
   handle.style.height=(portrait?209:240)*s+'px'
  }
  request()
 }

 function row(text,ax,ay,bx,by,cx,cy,dx,dy){
  const {letters,advance}=outline(text);
  for(const [c,start,left,top,height,shape] of letters){
   ctx.fillStyle=paper;ctx.beginPath();
   for(const cmd of shape){
    if(cmd[0]==='Z'){ctx.closePath();continue}
    const pts=[];
    for(let i=1;i<cmd.length;i+=2){
     let u=(start+cmd[i]-left)/advance,v=(cmd[i+1]-top)/height;
     pts.push((ax+(bx-ax)*u)*(1-v)+(dx+(cx-dx)*u)*v,
              (ay+(by-ay)*u)*(1-v)+(dy+(cy-dy)*u)*v);
    }
    switch(cmd[0]){case'M':ctx.moveTo(...pts);break;case'L':ctx.lineTo(...pts);break;
     case'Q':ctx.quadraticCurveTo(...pts);break;case'C':ctx.bezierCurveTo(...pts);break}
   }ctx.fill()
  }
 }
 function straight(text,x,y,a,b){row(text,x,y,x+a,y,x+a,y+b,x,y+b)}

 function glow(x,y,radius,power){
  const light=ctx.createRadialGradient(x,y,0,x,y,radius);
  light.addColorStop(0,'rgba(255,154,72,'+power+')');
  light.addColorStop(.32,'rgba(255,45,5,'+power*.68+')');
  light.addColorStop(1,'rgba(255,27,0,0)');
  ctx.fillStyle=light;ctx.fillRect(x-radius,y-radius,radius*2,radius*2)
 }

 function scanner(p,pulse){
  const {x,y,a,b,drawW,drawH}=scan;
  const beam=y+b*p;
  if(en()){
   if(portrait){
    straight('WHAT IF A',x,-381,374,109);
    straight('SCANNER',x,-66,351,93);
    straight('WERE AN',x,51,359,96);
    straight('INSTRUMENT?',x,175,675,138)
   }else{
    straight('WHAT IF A',x,-280,425,82);
    straight('SCANNER WERE',x,57,734,87);
    straight('AN INSTRUMENT?',x,158,808,91)
   }
  }else if(portrait){
   straight('如果把',x-3,-377,366,129);
   straight('当成',x-2,-30,292,145);
   straight('乐器？',x-2,144,510,170)
  }else{
   straight('如果把',x-6,-305,332,115);
   straight('当成乐器？',x-3,51,719,149)
  }
  straight(en()?'BARCODE':'扫码枪',x,y,a,b);
  // The cut line and the reader's lens are locked to the same coordinate.
  ctx.save();ctx.beginPath();ctx.rect(x-1,beam,a+2,Math.max(0,y+b-beam));ctx.clip();
  ctx.globalCompositeOperation='destination-out';
  const unit=a/241;
  for(let ix=1,n=0;ix<241;n++){
   const gap=1+((n*17+5)%11<3?1:0);
   ctx.fillRect(x+ix*unit,y-1,gap*unit,b+2);ix+=gap+1+(n*3+Math.floor(n/5))%4
  }
  ctx.restore();
  const kick=3.2*hitK;
  const beamX=scan.lens+kick;
  pulse+=1.65*hitK+glintK;
  const pixel=1/(s*dpr),line=Math.max(1,Math.round(dpr))*pixel;
  // Draw the beam underneath the scanner so its right end tucks cleanly behind the lens contour.
  const beamW=beamX-x+18;
  const radius=14+5*pulse;
  const laser=ctx.createLinearGradient(0,beam-radius,0,beam+radius);
  laser.addColorStop(0,'rgba(255,14,0,0)');
  laser.addColorStop(.38,'rgba(255,14,0,'+(.18+.12*pulse)+')');
  laser.addColorStop(.5,'#ff1a06');
  laser.addColorStop(.62,'rgba(255,14,0,'+(.18+.12*pulse)+')');
  laser.addColorStop(1,'rgba(255,14,0,0)');
  ctx.fillStyle=laser;
  ctx.fillRect(x,beam-radius,beamW,radius*2);
  const outer=Math.max(2*line,3.4+pulse*.8),inner=Math.max(line,1.1+pulse*.5);
  ctx.fillStyle='#ff1a06';ctx.fillRect(x,beam-outer/2,beamW,outer);
  ctx.fillStyle='#fff2da';ctx.fillRect(x,beam-inner/2,beamW,inner);
  glow(beamX,beam,11+5*pulse,.52+.12*pulse);
  if(image.naturalWidth)ctx.drawImage(image,beamX-nozzleU*drawW,beam-nozzleV*drawH,drawW,drawH);
  if(hitK)glow(beamX,beam,8+15*hitK,.86*hitK)
 }

 function handset(p,k,time,ring,speak){
  const {size,high,left,top}=handsetBox;
  const shake=ring*2.5;
  // The base, earpiece and lamp share a single local coordinate system.
  ctx.save();
  ctx.translate(left+size/2+shake*Math.sin(time*.073),top+high/2-6*k-3.5*hoverK/s+shake*Math.cos(time*.095));
  ctx.rotate(-.018*k-.012*hoverK);ctx.scale(1+.03*k,1+.03*k);
  ctx.translate(-size/2,-high/2);
  if(image.naturalWidth){
   ctx.drawImage(image,0,0,size,high);
   const ledU=608.28/1400,ledV=226.8/1005;
   const light=Math.min(1,ring*.98);
   if(light>0){
    glow(ledU*size,ledV*high,13+5*light,light);
    glow(ledU*size,ledV*high,28+16*light,light*.92)
   }
  }
  ctx.translate(size*.987,high*.213);
  ctx.fillStyle=paper;
  for(let i=-1;i<=1;i++){
   const z=63+ring*(22+6*Math.abs(i))+(8+15*speak)*k;
   ctx.globalAlpha=.49+Math.min(1,ring+k)*.51;
   ctx.beginPath();ctx.moveTo(15,i*13-2.5);ctx.lineTo(z,i*41-8);ctx.lineTo(z,i*41+8);ctx.lineTo(15,i*13+2.5);ctx.fill()
  }
  ctx.restore();
  const d=(p-.54)*20,e=-d;
  ctx.save();
  if(portrait)ctx.translate(en()?0:-54,en()?171:212);
  else{ctx.translate(147,0);ctx.scale(.78,.9)}
  if(!en()){
   if(portrait){
    row('如果',-86,-162+d,232,-310+e,223,-143+e,-112,-54+d);
    row('游戏给你',-142,-33+d,304,-123+e,300,40-e,-165,86+d);
    row('打来电话？',-205,99+d,342,68-e,329,277-e,-226,238+d)
   }else{
    row('如果',-236,-195+d,108,-285+e,103,-145+e,-254,-88+d);
    row('游戏给你',-286,-68+d,533,-217+e,533,34-e,-321,69+d);
    row('打来电话？',-356,86+d,692,70-e,695,341-e,-421,225+d)
   }
  }else if(portrait){
   row('WHAT IF',-104,-170+d,275,-322+e,248,-168+e,-130,-71+d);
   row('THE',-125,-52+d,209,-138+e,191,10,-160,39+d);
   row('GAME',-166,63+d,277,26,268,201-e,-192,158+d);
   row('CALLED YOU?',-249,236+d,292,236-e,284,396-e,-290,337+d)
  }else{
   row('WHAT IF',-249,-189+d,182,-318+e*.8,181,-181+e*.59,-277,-86+d);
   row('THE GAME',-273,-64+d,598,-239+e,614,42-e,-330,39+d);
   row('CALLED YOU?',-347,57+d,657,66-e,649,341-e,-415,179+d)
  }
  ctx.restore()
 }

 function restartRing(){
  loadImage();
  clearTimeout(wakeup);wakeup=0;ringStart=performance.now();request()
 }
 function request(){
  if(!unfolding&&!frame&&visible&&!document.hidden&&!lobby.hidden&&!$('about').open)frame=requestAnimationFrame(draw)
 }
 function resetCue(){
  if(cueActive)aim=pos;
  cueActive=false;cueAt=performance.now()+4600;request()
 }
 function intro(){
  needsIntro=false;cueActive=false;pos=aim=.95;introStart=null;request()
 }
 function trigger(){
  if(isPhone){pickup();return}
  openProject('bopshop',true)
 }
 function draw(t,immediate=false){
  frame=0;
  if(unfolding||!visible||document.hidden||lobby.hidden||!s||$('about').open)return;
  if(needsIntro)intro();
  // Only the slow breathing glow moves at rest. Track the fader at full rate.
  const hoverTarget=hovering&&(!isPhone||!activeCall)?1:0;
  const idle=!isPhone&&introStart===false&&!interacted&&!drag&&!hovering&&!overBars;
  cueActive=idle&&t>=cueAt;
  if(!immediate&&!isPhone&&introStart===false&&!drag&&!hitK&&!glintK&&!cueActive&&
     pos===aim&&hoverK===hoverTarget&&t-last<40){request();return}
  const dt=Math.min(55,t-last||16);last=t;
  const previousBand=Math.floor(pos*bands.length);
  hoverK+=(hoverTarget-hoverK)*(1-Math.exp(-dt/80));
  if(Math.abs(hoverK-hoverTarget)<.002)hoverK=hoverTarget;
  if(!isPhone&&introStart!==false&&image.naturalWidth){
   introStart??=t;
   const elapsed=t-introStart;
   if(elapsed<110)pos=.95;
   else if(elapsed<560){
    const u=(elapsed-110)/450,k=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;
    pos=.95-.9*k
   }else if(elapsed<660)pos=.05;
   else if(elapsed<980)pos=.05+.49*(1-Math.pow(1-(elapsed-660)/320,3));
   else{pos=aim=.54;introStart=false;resetCue()}
  }else if(cueActive){
   const u=clamp((t-cueAt)/1350);
   pos=aim+(aim<.5?.34:-.34)*Math.sin(Math.PI*u)**2;
   if(u===1){pos=aim;cueActive=false;cueAt=t+3250}
  }else{
   pos+=(aim-pos)*(1-Math.exp(-dt/52));
   if(Math.abs(pos-aim)<.001)pos=aim
  }
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
  ctx.translate(w*.5,center);ctx.scale(s,s);
  if(isPhone){
   const targetK=activeCall?1:0;
   liftK+=(targetK-liftK)*(1-Math.exp(-dt/75));
   if(Math.abs(liftK-targetK)<.002)liftK=targetK;
   const phase=Math.max(0,t-ringStart)%3400;
   const burst=phase<380?phase:phase>=570&&phase<950?phase-570:-1;
   const ring=!activeCall&&burst>=0?Math.sin(burst*Math.PI/380):0;
   const speak=activeCall&&!samples.voice.paused ? .45+.55*Math.sin(t*.014)**2 : 0;
   handset(pos,liftK,t,ring,speak);
   if(phase<950||activeCall||liftK!==targetK||hoverK!==hoverTarget||pos!==aim)request();
   else if(!wakeup)wakeup=setTimeout(()=>{wakeup=0;request()},3400-phase)
  }else{
   if((cueActive||overBars&&!drag)&&Math.floor(pos*bands.length)!==previousBand)glintK=.55;
   scanner(pos,.3+.17*Math.sin(t*.0024)+hoverK*.44);
   hitK*=Math.exp(-dt/85);glintK*=Math.exp(-dt/65);
   if(hitK<.002)hitK=0;
   if(glintK<.002)glintK=0;
   request()
  }
 }

 // Snapshot the current pose before a view transition captures the lobby.
 function drawNow(){
  if(!visible||unfolding)return;
  loadImage();
  cancelAnimationFrame(frame);
  if(needsIntro){needsIntro=false;introStart=false}
  draw(performance.now(),true)
 }
 function setVisible(on){
  if(visible===on)return;
  visible=on;
  if(on){
   loadImage();
   if(isPhone)restartRing();else{resetCue();warmLobby()}
  }else{
   clearTimeout(wakeup);wakeup=0;
   cancelAnimationFrame(frame);frame=0;
   if(isPhone)endCall();
   drag=null;introStart=false;pos=aim=.54;hovering=overBars=cueActive=false;
   hoverK=hitK=glintK=0;canvas.style.cursor=''
  }
 }
 function syncVisibility(){
  if(unfolding)return;
  const rect=canvas.getBoundingClientRect();
  setVisible(!lobby.hidden&&rect.bottom>0&&rect.top<innerHeight)
 }
 const observer=new IntersectionObserver(syncVisibility,{threshold:[0,.001]});
 observer.observe(canvas);

 function strike(band,first=false){
  interacted=true;hitK=1;
  if(first)startFader(band);else sound(bands[band])
 }
 function nudge(direction){
  if(isPhone)aim=clamp(aim+direction*.15,.04,.96);
  else{
   resetCue();introStart=false;needsIntro=false;
   const index=clamp(Math.floor(aim*bands.length)+direction,0,bands.length-1);
   aim=(index+.5)/bands.length;strike(index);primeBands(bands[index])
  }
  request()
 }
 function point(e){
  const rect=canvas.getBoundingClientRect();
  return {x:(e.clientX-rect.left-w/2)/s,y:(e.clientY-rect.top-center)/s}
 }
 function hitScanner(x,y){
  const left=scan.lens+3.2*hitK-nozzleU*scan.drawW;
  const top=scan.y+pos*scan.b-nozzleV*scan.drawH;
  return x>=left&&x<=left+scan.drawW&&y>=top&&y<=top+scan.drawH
 }
 function hitBars(x,y){
  return x>=scan.x&&x<=scan.x+scan.a&&y>=scan.y&&y<=scan.y+scan.b
 }
 function move(e,{x,y}=point(e)){
  if(e.pointerType!=='mouse'&&!drag||drag&&drag.pointer!==e.pointerId)return;
  if(drag&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>8)drag.moved=true;
  if(isPhone){
   const {left,top,size,high}=handsetBox;
   hovering=e.pointerType==='mouse'&&x>=left&&x<=left+size&&y>=top&&y<=top+high;
   canvas.style.cursor=hovering?'pointer':'';
   aim=clamp(.54+y/(portrait?660:540),.08,.95)
  }else{
   const wasOver=hovering||overBars;
   hovering=e.pointerType==='mouse'&&hitScanner(x,y);
   overBars=e.pointerType==='mouse'&&hitBars(x,y);
   if(wasOver!==(hovering||overBars))resetCue();
   const moving=drag&&(drag.fader||drag.moved);
   canvas.style.cursor=moving?'grabbing':hovering||overBars?'ns-resize':'';
   if(moving||(!drag&&overBars)){
    needsIntro=false;introStart=false;
    aim=clamp(drag?.grip?drag.origin+(e.clientY-drag.y)/(s*scan.b):(y-scan.y)/scan.b,.02,.98);
    if(drag){
     pos=aim;
     const band=Math.floor(aim*bands.length);
     if(band!==drag.band)strike(band,drag.band===null);
     drag.band=band
    }
   }
  }
  request()
 }
 let suppressClick=false;
 if(!isPhone)toy.addEventListener('pointerenter',()=>primeBands(),{once:true});
 toy.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return;
  suppressClick=false;
  e.target.setPointerCapture(e.pointerId);
  const {x,y}=point(e),fader=e.target===handle;
  if(!isPhone){
   resetCue();needsIntro=false;introStart=false;aim=pos;
   overBars=hitBars(x,y)
  }
  drag={pointer:e.pointerId,x:e.clientX,y:e.clientY,moved:false,band:null,fader,
   grip:fader||!overBars,origin:pos};
  move(e,{x,y})
 };
 toy.onpointermove=move;
 toy.onpointerup=e=>{
  if(!drag||drag.pointer!==e.pointerId)return;
  suppressClick=drag.fader||drag.moved;drag=null;
  canvas.style.cursor=isPhone?(hovering?'pointer':''):(hovering||overBars?'ns-resize':'')
 };
 toy.onpointercancel=()=>{
  suppressClick=true;drag=null;hovering=overBars=false;canvas.style.cursor='';
  if(isPhone)request();else resetCue()
 };
 toy.onpointerleave=()=>{
  hovering=overBars=false;canvas.style.cursor='';
  if(isPhone){if(!drag)aim=.54;request()}
  else resetCue()
 };
 canvas.onclick=e=>{if(!suppressClick||e.detail===0)trigger()};
 canvas.onkeydown=e=>{
  if(e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();nudge(e.key==='ArrowUp'?-1:1)}
  if(e.key==='Enter'||e.key===' '){
   e.preventDefault();
   if(!e.repeat)trigger()
  }
 };
 return {loadImage,isVisible:()=>visible,layout,request,drawNow,setVisible,syncVisibility,intro,restartRing,resetCue}
}
const bop=createStage($('stage-bop'),false),phone=createStage($('stage-phone'),true);
let lobbyWarmed=false,pageLoaded=document.readyState==='complete';
function warmLobby(){
 if(lobbyWarmed||!pageLoaded||lobby.hidden||!bop.isVisible())return;
 lobbyWarmed=true;
 phone.loadImage();primeBands()
}
if(!pageLoaded)addEventListener('load',()=>{pageLoaded=true;setTimeout(warmLobby,0)},{once:true});
bop.loadImage();
function layoutAll(){
 if(unfolding||lobby.hidden)return;
 bop.layout();phone.layout()
}
addEventListener('resize',layoutAll);
