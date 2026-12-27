'use strict';
const $=id=>document.getElementById(id);
const en=()=>document.documentElement.lang==='en';
const choose=(zh,english)=>en()?english:zh;
const art=$('stage'),canvas=art.querySelector('canvas'),ctx=canvas.getContext('2d');
const home=$('start'),work=$('work'),film=$('film');
const covers=['home','phone','archive'];
const articles=[$('case'),$('case-puc'),$('case-archive')];
const timeline=[...articles[2].querySelectorAll('.archive-index a')].map(link=>({
 date:link.querySelector('small:last-of-type').textContent,title:link.querySelector('span').textContent
}));
const years=articles[2].querySelector('.archive-intro .eyebrow').textContent;
const sans=getComputedStyle(document.documentElement).getPropertyValue('--sans');
let archivePos=0,archiveTarget=0;
const coverJump=document.querySelector('.cover-jump'),scrollCue=document.querySelector('.scroll-cue'),railTitle=document.querySelector('.rail-title');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const clamp=(x,min=0,max=1)=>Math.max(min,Math.min(max,x));
const paper='#f7f7f4';
let id=0, w,h,dpr,portrait,s,scan,drag=null,muted=false,activeCall=false;
let aim=.54,pos=.54,frame=0,last=0,pulse=0,sweep=null;
const devices=['scanner','phone'].map(name=>{
 const img=new Image();img.onload=request;img.src='media/'+name+'.png';return img
});
const samples={};
const levels={ring:.22,beep:.3,voice:.86};
for(const key of ['beep','bag_catch','star_short','folk_scan','ring','voice']){
 const clip=samples[key]=new Audio();
 clip.preload='none';clip.src='media/'+key+'.wav';clip.volume=levels[key]||.47;
}
function sound(key){
 if(muted)return;
 const clip=samples[key];clip.currentTime=0;
 clip.play().catch(()=>{if(key==='voice')endCall()});
}
function stopSounds(){
 if(activeCall)endCall();
 for(const clip of Object.values(samples))clip.pause()
}
function request(){if(!frame&&!document.hidden)frame=requestAnimationFrame(draw)}
samples.ring.onplaying=samples.ring.onended=request;
function layout(){
 w=canvas.clientWidth;h=canvas.clientHeight;dpr=Math.min(2,devicePixelRatio||1);
 if(w===0||h===0)return;
 if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){
  canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)
 }
 portrait=w/h<.93;
 s=portrait?Math.min(w/718,(h-181)/959):Math.min(w/1530,(h-106)/757);
 s=Math.max(.11,s);
 scan=portrait?{x:-300,y:en()?-254:-168,a:en()?390:402,b:en()?215:190}:
    {x:-618,y:-181,a:en()?680:617,b:en()?222:209};
 request()
}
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

function device(image,x,y,size){
 if(!image.naturalWidth)return;
 ctx.save();
 ctx.shadowColor='rgba(255,255,255,.48)';ctx.shadowBlur=2.2*dpr;
 const height=size*image.naturalHeight/image.naturalWidth;
 ctx.drawImage(image,x,y,size,height);ctx.restore();
 // Keep the far end of the arm off screen on wide monitors.
 const edge= w/(2*s)+130, segment=.19*size;
 for(let d=0;d<edge-(id?-x:x+size);d+=segment){
  ctx.save();
  ctx.translate(id?x-d:x+size+d,y);
  ctx.scale(id?-1:1,1);
  ctx.beginPath();ctx.rect(-.6,0,segment+1,height);ctx.clip();
  const backwards=(Math.round(d/segment)%2===0)!==!!id;
  if(backwards){ctx.translate(segment,0);ctx.scale(-1,1)}
  ctx.drawImage(image,id?0:segment-size,0,size,height);
  ctx.restore()
 }
}

function scanner(p){
 const {x,y,a,b}=scan;
 const beam=y+b*p;
 if(en()){
  if(portrait){
   straight('WHAT IF A',x,-395,546,111);
   straight('SCANNER',x,-19,390,93);
   straight('WERE AN',x,95,413,93);
   straight('INSTRUMENT?',x,207,610,118)
  }else{
   straight('WHAT IF A',x,-280,425,82);
   straight('SCANNER WERE',x,57,734,87);
   straight('AN INSTRUMENT?',x,158,808,91)
  }
 }else if(portrait){
  straight('如果把',x-3,-317,361,121);
  straight('当成乐器？',x-2,52,560,117)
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
 let width=portrait?430:810;
 const origin=x+a+(portrait?10:11)+(portrait?0:clamp((p-.56)*3)*72);
 device(devices[0],origin-width*.012,beam-width*.16,width);
 const hit=origin+width*.077;
 ctx.save();ctx.shadowColor='#ff1400';ctx.shadowBlur=13*s*dpr;ctx.fillStyle='#ff1906';
 const outer=4.3,inner=1.3;
 ctx.fillRect(x,beam-outer/2,hit-x,outer);
 ctx.shadowBlur=6*s*dpr;ctx.fillStyle='#fff2da';
 ctx.fillRect(x,beam-inner/2,hit-x,inner);ctx.restore();
}

function handset(p,k,time){
 const ring=motion.matches||samples.ring.paused?0:Math.pow(Math.sin(time*.016),2);
 let energy=ring*Math.sin(time*.067);
 let lift=(p-.54)*52+energy*4-k*48;
 let swing=(p-.54)*.085+k*.055;
 let phoneSize=portrait?430:623;
 let pivotX=portrait?-209:-359,pivotY=(portrait?-125:-162)+lift;
 ctx.save();ctx.translate(pivotX,pivotY);ctx.rotate(swing);
 device(devices[1],-phoneSize*.903,-phoneSize*.171,phoneSize);
 ctx.fillStyle=paper;
 for(let i=-1;i<=1;i++){
  const z=(portrait?86:89)+ring*13+11*k;
  ctx.beginPath();ctx.moveTo(13,i*15-3);ctx.lineTo(z,i*47-9);ctx.lineTo(z,i*47+9);ctx.lineTo(13,i*15+3);ctx.fill()
 }ctx.restore();
 const d=lift*.77,e=(.54-p)*55+energy*4;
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
}

// Draw in CSS pixels so the date and project name stay legible on short screens.
function rulerWidth(){return Math.min(w*.78,h*1.12,780)}
function selectTick(index){
 archiveTarget=clamp(Math.round(index),0,timeline.length-1);
 const {date,title}=timeline[archiveTarget];
 $('gesture').textContent=date+'  '+title+choose('。上下键浏览时间轴，左右键切换作品。','. Use up and down to browse the timeline, left and right to change work.');
 request()
}
function drawArchive(dt){
 archivePos+=(archiveTarget-archivePos)*(motion.matches?1:1-Math.exp(-dt/72));
 if(Math.abs(archivePos-archiveTarget)<.002)archivePos=archiveTarget;
 else request();
 const width=rulerWidth(),size=Math.min(w*.2,h*.215,205);
 const gap=clamp(h*.066,20,68),line=size*.5+gap;
 const note=clamp(w*.012,14,19),labelY=line+clamp(h*.052,27,49);
 ctx.save();
 ctx.translate(w/2,h/2-(portrait?42:15));
 ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.fillStyle='#a8a8a4';ctx.font='400 '+note+'px '+sans;
 ctx.fillText(years,0,-line);
 const title=choose('早期作品','Archive');
 ctx.fillStyle=paper;ctx.font='700 '+size+'px '+sans;
 const bounds=ctx.measureText(title);
 ctx.fillText(title,0,(bounds.actualBoundingBoxAscent-bounds.actualBoundingBoxDescent)/2);
 ctx.fillStyle='#353534';ctx.fillRect(-width/2,line,width,1);
 const x=i=>Math.round(width*(i/(timeline.length-1)-.5));
 for(let i=0;i<timeline.length;i++){
  ctx.fillStyle=i===archiveTarget?paper:'#a8a8a4';
  ctx.fillRect(x(i),line-5,1,11)
 }
 ctx.fillStyle=paper;ctx.fillRect(x(archivePos)-1,line-10,3,21);
 const item=timeline[archiveTarget];
 ctx.font='400 '+note+'px '+sans;
 const dateWidth=ctx.measureText(item.date).width;
 ctx.font='600 '+note+'px '+sans;
 const nameWidth=ctx.measureText(item.title).width;
 ctx.fillText(item.title,(dateWidth+note)/2,labelY);
 ctx.fillStyle='#a8a8a4';ctx.font='400 '+note+'px '+sans;
 ctx.fillText(item.date,-(nameWidth+note)/2,labelY);
 ctx.restore()
}

function cancelSweep(){sweep=null}
function queueIntroSweep(){
 if(id!==0||motion.matches||inWork()||$('about').open)return;
 sweep={start:null};pos=aim=.95;request()
}
function draw(t){
 frame=0;if(document.hidden||!s||$('about').open)return;
 const dt=Math.min(55,t-last||16);last=t;
 if(sweep){
  if(devices[0].naturalWidth){
   if(sweep.start===null)sweep.start=t;
   const elapsed=t-sweep.start;
   if(elapsed<110)pos=.95;
   else if(elapsed<560){
    const u=(elapsed-110)/450,k=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;
    pos=.95-.9*k
   }else if(elapsed<660)pos=.05;
   else if(elapsed<980){
    const u=(elapsed-660)/320,k=1-Math.pow(1-u,3);
    pos=.05+.49*k
   }else{pos=aim=.54;sweep=null}
  }else pos=.95;
 }else{
  pos+=(aim-pos)*(motion.matches?1:1-Math.exp(-dt/52));
  if(Math.abs(pos-aim)<.001)pos=aim;
 }
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
 if(id===2){drawArchive(dt);return}
 ctx.translate(w*.5,h*.5);ctx.scale(s,s);
 if(id===1)handset(pos,activeCall?1:0,t);
 else scanner(pos);
 if(sweep||pos!==aim||(id===1&&!motion.matches&&!samples.ring.paused))request()
}
function stageText(){
 const prompts=[
  choose('如果把扫码枪当成乐器？进入《收银员正在打碟》','What if a barcode scanner were an instrument? Open Bop Shop'),
  choose('如果游戏给你打来电话？接听 Por Una Cabeza','What if the game called you? Answer Por Una Cabeza'),
  choose('早期作品，查看档案','Archive, view archive')
 ];
 const callLabel=activeCall?choose('挂断','Hang up'):choose('接听','Pick up');
 $('go').hidden=id===0;
 if(id!==0)$('go').firstElementChild.textContent=id===1?callLabel:choose('查看档案','View archive');
 scrollCue.hidden=id!==0;
 coverJump.hidden=id!==1;
 work.hidden=false;
 articles.forEach((article,i)=>article.hidden=i!==id);
 railTitle.setAttribute('href','#'+articles[id].querySelector('section').id);
 railTitle.classList.toggle('is-puc',id===1);
 railTitle.classList.toggle('is-archive',id===2);
 railTitle.textContent=document.querySelector('[data-work="'+id+'"] span').textContent;
 art.querySelector('.handle').hidden=id!==0;
 art.setAttribute('aria-label',activeCall?callLabel:prompts[id]);
 art.setAttribute('aria-disabled','false');
 art.tabIndex=0;
 if(id===2)selectTick(archiveTarget);
 else $('gesture').textContent=id===0?choose('上下拖动扫码枪可以听见不同音效。左右切换作品。','Drag up and down for scan sounds. Move left or right to change work.'):choose('左右切换作品。','Move left or right to change work.');
 document.querySelectorAll('[data-work]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.work===id)));
}
function endCall(){
 activeCall=false;samples.voice.pause();samples.ring.pause();stageText();request()
}
samples.voice.onended=endCall;
function switchWork(n,gesture=false){
 if(inWork()||$('about').open)return;
 if(gesture&&(scrollY>0||(id===0&&currentHash()==='bopshop'))){
  scrollTo(0,0);
  if(document.activeElement===work)art.focus({preventScroll:true});
  updateDeck()
 }
 cancelSweep();stopSounds();pausePreviews();resetFilm();id=(n+3)%3;drag=null;aim=pos=.54;
 if(id===2)archivePos=archiveTarget=0;
 stageText();layout();
 queueIntroSweep();
 if(gesture){
  changeAddress(covers[id],false);
  updateTitle();
  if(id===1)sound('ring');
  if(!motion.matches)canvas.animate([{opacity:.1},{opacity:1}],{duration:235});
 }
}
function enter(){
 // Ignore clicks through the hidden deck and Enter after its buttons lose focus.
 if(deck.inert||inWork()||enteringFilm||$('about').open)return;
 if(id===2){
  showProject();changeAddress('earlier-works',true);
  work.focus({preventScroll:true});return
 }
 if(id===1&&scrollY>0){scrollTo(0,0);updateDeck()}
 if(activeCall){endCall();return}
 cancelSweep();stopSounds();
 if(id===1){
  // Start the dialogue within the pickup gesture so WebKit can play it.
  if(!muted){activeCall=true;sound('voice')}
  stageText();layout();art.focus({preventScroll:true});
  return
 }
 aim=.54;request();
 enterFilm()
}
function move(e){
 if(scrollY>home.offsetHeight*.3||$('about').open||enteringFilm)return;
 if(id===2){
  if(e.pointerType==='mouse'){
   const tick=Math.round(clamp(.5+(e.clientX-w/2)/rulerWidth())*(timeline.length-1));
   if(tick!==archiveTarget)selectTick(tick)
  }
  return
 }
 if(e.pointerType!=='mouse'&&!drag)return;
 if(drag&&drag.pointer!==e.pointerId)return;
 cancelSweep();
 const y=(e.clientY+scrollY-h/2)/s;
 aim=id?clamp(.54+y/(portrait?660:540),.08,.95):clamp((y-scan.y)/scan.b,.04,.962);
 if(drag){
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(Math.hypot(dx,dy)>8)drag.moved=true;
  const band=Math.floor(aim*4);
  if(!id&&drag.moved&&Math.abs(dy)>Math.abs(dx)&&band!==drag.band&&performance.now()-pulse>74){
   pulse=performance.now();sound(['beep','bag_catch','folk_scan','star_short'][band])
  }
  drag.band=band;
 }
 request()
}
let suppressClick=false;
art.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return;
 suppressClick=false;
 art.setPointerCapture(e.pointerId);
 drag={pointer:e.pointerId,x:e.clientX,y:e.clientY,moved:false,band:Math.floor(aim*4)};move(e)
};
art.onpointermove=move;
art.onpointerup=e=>{
 if(!drag||drag.pointer!==e.pointerId)return;
 const a=drag;drag=null;
 const dx=e.clientX-a.x,dy=e.clientY-a.y;
 if(Math.abs(dx)>Math.max(52,w*.13)&&Math.abs(dy)<Math.abs(dx)*.67){
  suppressClick=true;switchWork(id-Math.sign(dx),true)
 }else if(a.moved&&id===0){
  suppressClick=true;
  if(e.pointerType!=='mouse'){aim=.54;request()}
 }
};
// Scroll on click so the tap cannot land a second time on the player below.
art.onclick=e=>{if(!suppressClick||e.detail===0)enter()};
art.onpointercancel=()=>{drag=null;if(!sweep){aim=.54;request()}};
art.onpointerleave=()=>{if(!drag&&!sweep){aim=.54;request()}};
$('go').onclick=enter;
scrollCue.onclick=e=>{e.preventDefault();enter()};
for(const b of document.querySelectorAll('[data-work]'))b.onclick=()=>switchWork(+b.dataset.work,true);
$('home-link').onclick=e=>{e.preventDefault();switchWork(0,true)};
window.addEventListener('resize',layout);
document.fonts.ready.then(request);
motion.addEventListener('change',()=>{if(motion.matches){cancelSweep();aim=pos=.54}updateDeck();request()});
