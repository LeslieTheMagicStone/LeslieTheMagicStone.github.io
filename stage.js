'use strict';
const $=id=>document.getElementById(id);
const en=()=>document.documentElement.lang==='en';
const choose=(zh,english)=>en()?english:zh;
const clamp=(x,min=0,max=1)=>Math.max(min,Math.min(max,x));
const lobby=$('lobby'),work=$('work'),film=$('film');
const articles=[$('case'),$('case-puc'),$('case-archive')];
const callButton=$('phone-call');
const paper='#f6f6f3';
const bands=['beep','bag_catch','folk_scan','star_short'];
const samples={};
let muted=false,activeCall=false,lingerTimer;
for(const key of [...bands,'ring','voice']){
 const clip=samples[key]=new Audio();
 clip.preload='none';clip.src='media/'+key+'.wav';
 clip.volume=({ring:.18,beep:.3,voice:.86})[key]||.47;
}
function sound(key){
 if(muted||document.hidden||lobby.hidden)return;
 pauseFilms();pausePreviews();
 const clip=samples[key];
 clip.currentTime=0;
 clip.play().catch(error=>{if(key==='voice'&&error.name!=='AbortError')endCall()})
}
function stageText(){
 const label=activeCall?choose('挂断','Hang up'):choose('接听','Pick up');
 callButton.querySelector('span').textContent=label;
 callButton.setAttribute('aria-pressed',String(activeCall));
 $('call-line').hidden=!activeCall;
 const canvas=$('stage-phone');
 canvas.setAttribute('aria-label',activeCall?label:en()?canvas.dataset.en:canvas.dataset.zh)
}
function endCall(){
 clearTimeout(lingerTimer);activeCall=false;
 samples.voice.pause();samples.ring.pause();
 stageText();phone.request()
}
function stopSounds(){
 if(activeCall)endCall();
 for(const clip of Object.values(samples))clip.pause()
}
function pickup(){
 if(activeCall){endCall();return}
 stopSounds();
 if(muted)setSound(false);
 activeCall=true;sound('voice');stageText();phone.request()
}
callButton.onclick=pickup;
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
 image.onload=request;
 image.src=isPhone?'media/phone.png':'media/scanner.png';
 let w,h,dpr,portrait,s,center,scan,drag=null;
 let aim=.54,pos=.54,liftK=0,last=0,sweep=null,frame=0;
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
  const bottom=foot-(isPhone&&w<=1080?56:14);
  const top=rail+12;
  // Fit both extremes of the scanner travel, or the whole ringing phone
  // and type group, into the space between the two HTML control bands.
  const span=isPhone?(portrait?(en()?1200:1070):660):(portrait?816:754);
  s=Math.max(.1,Math.min(w/(portrait?748:1530),(bottom-top)/span,isPhone?1.45:1.12));
  center=(top+bottom)/2-(isPhone||portrait?0:50*s);
  scan=portrait?{x:-337,y:en()?-246:-223,a:350,b:en()?158:166}:
    {x:-643,y:-181,a:en()?680:617,b:en()?222:209};
  if(!isPhone){
   const handle=toy.querySelector('.handle');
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
  const {x,y,a,b}=scan;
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
  // Mouth of the glass at the left contour, measured on the 1280 × 1151 matte.
  const nozzleU=9/1280,nozzleV=280/1151;
  const drawW=portrait?326:568,drawH=drawW*1151/1280;
  const beamX=portrait?43:(en()?194:118);
  if(image.naturalWidth)ctx.drawImage(image,beamX-nozzleU*drawW,beam-nozzleV*drawH,drawW,drawH);
  ctx.save();
  ctx.beginPath();ctx.rect(x-42,beam-54,beamX-x+42,108);ctx.clip();
  ctx.shadowColor='#ff1400';ctx.shadowBlur=(13+18*pulse)*s*dpr;ctx.fillStyle='#ff1906';
  const outer=4.3+6*pulse,inner=1.3+2*pulse;
  ctx.fillRect(x,beam-outer/2,beamX-x,outer);
  ctx.shadowBlur=6*s*dpr;ctx.fillStyle='#fff2da';
  ctx.fillRect(x,beam-inner/2,beamX-x,inner);ctx.restore();
  glow(beamX,beam,17+10*pulse,.84)
 }

 function handset(p,k,time,ring,speak){
  const size=portrait?472:476,high=size*1005/1400;
  const left=portrait?-267:-719,top=portrait?(en()?-568:-503):-158;
  const shake=ring*2.5;
  // The base, earpiece and lamp share a single local coordinate system.
  ctx.save();
  ctx.translate(left+size/2+shake*Math.sin(time*.073),top+high/2-6*k+shake*Math.cos(time*.095));
  ctx.rotate(-.018*k);ctx.scale(1+.03*k,1+.03*k);
  ctx.translate(-size/2,-high/2);
  if(image.naturalWidth){
   ctx.drawImage(image,0,0,size,high);
   const ledU=608.28/1400,ledV=226.8/1005;
   const light=k*.84+ring*.94;
   if(light>0)glow(ledU*size,ledV*high,28+16*light,light)
  }
  ctx.translate(size*.987,high*.213);
  ctx.fillStyle=paper;
  for(let i=-1;i<=1;i++){
   const z=70+ring*15+(5+15*speak)*k;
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
  clearTimeout(wakeup);wakeup=0;ringStart=performance.now();request()
 }
 function request(){
  if(!frame&&visible&&!document.hidden&&!lobby.hidden&&!$('about').open)frame=requestAnimationFrame(draw)
 }
 function intro(){
  needsIntro=false;pos=aim=.95;sweep={start:null,trigger:false};request()
 }
 function trigger(){
  if(isPhone){pickup();return}
  needsIntro=false;
  sweep={start:null,trigger:true};
  sound(bands[Math.floor(aim*4)]);request()
 }
 function draw(t){
  frame=0;
  if(!visible||document.hidden||lobby.hidden||!s||$('about').open)return;
  if(needsIntro)intro();
  const dt=Math.min(55,t-last||16);last=t;
  let pulse=0;
  if(sweep&&image.naturalWidth){
   sweep.start??=t;
   const elapsed=t-sweep.start;
   if(sweep.trigger){
    const u=clamp(elapsed/280);
    pulse=Math.sin(u*Math.PI);
    pos=aim+(.5-aim)*pulse*.55+Math.sin(u*Math.PI*2)*.14*pulse;
    if(u===1){sweep=null;pos=aim}
   }else if(elapsed<110)pos=.95;
   else if(elapsed<560){
    const u=(elapsed-110)/450,k=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;
    pos=.95-.9*k
   }else if(elapsed<660)pos=.05;
   else if(elapsed<980)pos=.05+.49*(1-Math.pow(1-(elapsed-660)/320,3));
   else{pos=aim=.54;sweep=null}
  }else{
   pos+=(aim-pos)*(1-Math.exp(-dt/52));
   if(Math.abs(pos-aim)<.001)pos=aim;
  }
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
  ctx.translate(w*.5,center);ctx.scale(s,s);
  if(isPhone){
   const targetK=activeCall?1:0;
   liftK+=(targetK-liftK)*(1-Math.exp(-dt/75));
   if(Math.abs(liftK-targetK)<.002)liftK=targetK;
   const phase=Math.max(0,t-ringStart)%3400;
   const ringing=!activeCall&&phase<1200;
   const ring=ringing?Math.sin(phase*Math.PI/1200)*Math.sin(phase*.016)**2:0;
   const speak=activeCall&&!samples.voice.paused ? .45+.55*Math.sin(t*.014)**2 : 0;
   handset(pos,liftK,t,ring,speak);
   if(ringing||activeCall||liftK!==targetK)request();
   else if(!activeCall&&!wakeup)wakeup=setTimeout(()=>{wakeup=0;request()},3400-phase)
  }else scanner(pos,pulse);
  if((sweep&&image.naturalWidth)||pos!==aim)request()
 }

 function setVisible(on){
  if(visible===on)return;
  visible=on;
  if(on){
   restartRing()
  }else{
   clearTimeout(wakeup);wakeup=0;
   if(isPhone)endCall();
   drag=null;sweep=null;pos=aim=.54
  }
 }
 function syncVisibility(){
  const rect=canvas.getBoundingClientRect();
  setVisible(rect.bottom>0&&rect.top<innerHeight)
 }
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries)setVisible(!lobby.hidden&&entry.isIntersecting&&entry.intersectionRatio>0)
 },{threshold:[0,.001]});
 observer.observe(canvas);

 function nudge(direction){
  sweep=null;needsIntro=false;
  aim=clamp(aim+direction*.15,.04,.96);request()
 }
 function move(e){
  if(e.pointerType!=='mouse'&&!drag||drag&&drag.pointer!==e.pointerId)return;
  if(!drag&&sweep?.trigger)return;
  const rect=canvas.getBoundingClientRect();
  const y=(e.clientY-rect.top-center)/s;
  sweep=null;needsIntro=false;
  aim=isPhone?clamp(.54+y/(portrait?660:540),.08,.95):clamp((y-scan.y)/scan.b,.04,.96);
  if(drag){
   const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
   if(Math.hypot(dx,dy)>8)drag.moved=true;
   const band=Math.floor(aim*4);
   if(!isPhone&&drag.moved&&Math.abs(dy)>Math.abs(dx)&&band!==drag.band){
    sound(bands[band]);drag.band=band
   }
  }
  request()
 }
 let suppressClick=false;
 toy.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return;
  suppressClick=false;
  e.target.setPointerCapture(e.pointerId);
  drag={pointer:e.pointerId,x:e.clientX,y:e.clientY,moved:false,band:-1};
  move(e)
 };
 toy.onpointermove=move;
 toy.onpointerup=e=>{
  if(!drag||drag.pointer!==e.pointerId)return;
  suppressClick=drag.moved;drag=null;
  if(suppressClick&&e.pointerType!=='mouse'){aim=.54;request()}
 };
 toy.onpointercancel=()=>{drag=null;aim=.54;request()};
 toy.onpointerleave=()=>{if(!drag&&!sweep){aim=.54;request()}};
 toy.onclick=e=>{if(!suppressClick||e.detail===0)trigger()};
 canvas.onkeydown=e=>{
  if(e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();nudge(e.key==='ArrowUp'?-1:1)}
  if(e.key==='Enter'&&!e.repeat){e.preventDefault();trigger()}
 };
 return {layout,request,setVisible,syncVisibility,intro,restartRing}
}
const bop=createStage($('stage-bop'),false),phone=createStage($('stage-phone'),true);
function layoutAll(){
 if(lobby.hidden)return;
 bop.layout();phone.layout()
}
addEventListener('resize',layoutAll);
