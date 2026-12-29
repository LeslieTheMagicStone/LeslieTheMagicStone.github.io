'use strict';

const scenes=articles.map(article=>[...article.querySelectorAll(':scope > section')].map(section=>section.id));
const canonical=fragment=>fragment==='in-play'?'levels':fragment==='forge'?'arc-forge':fragment==='earlier-works'?'archive':fragment;
const projectFor=fragment=>scenes.findIndex(list=>list.includes(canonical(fragment)));
const wipe=$('scan-wipe');
wipe.onanimationend=()=>{wipe.hidden=true};
const about=$('about');
const qs=selector=>document.querySelector(selector);
const all=selector=>[...document.querySelectorAll(selector)];
const previews=all('.track audio');
const films=[film];
// Match trailer and BGM loudness to the intimate phone call voice level.
film.volume=.28;
for(const clip of previews){
 const src=clip.getAttribute('src')||'';
 if(src.includes('bgm-ch1'))clip.volume=.5;
 else if(src.includes('bgm-ch2'))clip.volume=.36
}
const scanButtons=all('.pick-label button');
const head=qs('.lobby-head'),railTitle=qs('.rail-title');
const beats=all('#lobby > section'),navLinks=all('.lobby-nav a');
const covers=navLinks.map(a=>a.hash.slice(1));
const rows=all('.archive-row'),selectors=all('.row-select');
const archiveRowFor=fragment=>rows.findIndex(row=>row.id===fragment);
const stage=qs('.lobby-archive-stage'),captions=all('.stage-caption');
let id=0,visibleBeat=0,resumeFilm=null;
let lobbyReturnScroll=0,enteredProject=-1,writingHash=false;
const inWork=()=>!work.hidden;
const currentHash=()=>location.hash.slice(1);

function changeAddress(fragment,push=false,state=history.state){
 const next=new URL(location.href);
 next.hash=fragment;
 next.searchParams.set('lang',en()?'en':'zh');
 try{
  if(next.href!==location.href||state!==history.state)history[push?'pushState':'replaceState'](state,'',next);
 }catch{
  // Some file viewers allow fragments but reject a change to the query string.
  // A native hash write can dispatch popstate inside this click. Re-entering
  // openProject there would immediately pause the film we just started.
  if(currentHash()!==fragment){
   writingHash=true;
   try{location.hash=fragment}finally{writingHash=false}
  }
 }
}
function translateLabels(root){
 for(const node of root.querySelectorAll('[data-en]'))node.setAttribute('aria-label',en()?node.dataset.en:node.dataset.zh);
}
function translate(){
 translateLabels(document);
 stageText();layoutAll();updateSound();
 if(inWork()){
  const title=articles[id].querySelector('h1 [lang="'+document.documentElement.lang+'"]').textContent;
  document.title=title+choose(' — 李乐石',' — Leshi Li');
  railTitle.href='#'+scenes[id][0];
  railTitle.classList.toggle('is-puc',id===1);
  railTitle.textContent=beats[id].querySelector('strong').textContent
 }else document.title=choose('李乐石 — Bop Shop，一步之遥，早期作品','Leshi Li — Bop Shop, Por Una Cabeza, Earlier Works')
}
function readingAnchor(){
 const rail=(inWork()?qs('.rail'):head).offsetHeight;
 const blocks=inWork()?articles[id].querySelectorAll('section, .essay-body, .loop-grid, .signs, .sign-zone, .levels-copy, .shift-head, .shift-grid, .shift-grid>div, .trick, .deception, .deception>div, .feel, .origin, .lenses, .lenses>div, .prototypes, .hardware, .hardware>div, .process-text, .replay, .sound-layout, .tracks, .track, .evolution-grid, .box-archive, .puc-board-grid, .puc-posters-grid, .reference-grid, figure, figcaption, .prose, p, .closing'):
  [...beats,...rows];
 // Ignore the pinned diagram while the notes beside it keep scrolling.
 const line=Math.max(rail,innerHeight*.3);
 let anchor=null,best=-Infinity;
 for(const el of blocks){
  const top=el.getBoundingClientRect().top;
  if(el.parentElement===articles[id]&&Math.abs(top-rail)<2)return el;
  if(!el.getClientRects().length)continue;
  if(top>line||top<best)continue;
  const diagram=el.closest('.diagram');
  if(diagram&&getComputedStyle(diagram).position==='sticky')continue;
  anchor=el;best=top
 }
 return anchor
}
for(const b of all('.lang'))b.onclick=()=>{
 const anchor=readingAnchor();
 const top=anchor?.getBoundingClientRect().top;
 document.documentElement.lang=en()?'zh-Hans':'en';
 translate();changeAddress(currentHash());
 if(anchor){
  const restore=()=>scrollBy(0,anchor.getBoundingClientRect().top-top);
  restore();
  const y=scrollY;
  document.fonts.ready.then(()=>{if(scrollY===y&&anchor.getClientRects().length)restore()})
 }
};

// Each mobile card keeps its own frame, while only the selected desktop
// gallery is visible. Images and controls are rendered ahead of time by build.
const mobile=matchMedia('(max-width:760px)');
const galleries=new Map();
let overStage=false,selected=0,hoverTimer;
function createGallery(root){
 const images=[...root.querySelectorAll('img')];
 const steps=[...root.querySelectorAll('button')];
 const desktop=stage.contains(root);
 let index=0,timer=0,visible=false;
 function show(next){
  index=next;
  images.forEach((image,i)=>image.setAttribute('aria-hidden',String(i!==index)));
  steps.forEach((step,i)=>step.setAttribute('aria-pressed',String(i===index)))
 }
 function schedule(){
  clearTimeout(timer);
  if(!visible||root.hidden||images.length<2||desktop===mobile.matches||
     lobby.hidden||document.hidden||about.open||
     (desktop&&(overStage||stage.contains(document.activeElement))))return;
  timer=setTimeout(()=>{
   const next=(index+1)%images.length;
   if(images[next].naturalWidth)show(next);
   schedule()
  },2800)
 }
 function prepare(){
  for(const image of images)image.loading='eager'
 }
 steps.forEach((step,i)=>step.onclick=()=>{show(i);schedule()});
 show(0);
 return {
  schedule,
  select(active){
   root.hidden=!active;
   if(active){show(0);prepare()}
   schedule()
  },
  observe(on){
   visible=on;
   if(on)prepare();
   schedule()
  }
 }
}
const galleryObserver=new IntersectionObserver(entries=>{
 for(const entry of entries)galleries.get(entry.target).observe(entry.isIntersecting)
});
for(const root of all('.preview-gallery')){
 galleries.set(root,createGallery(root));
 galleryObserver.observe(root)
}
const plates=all('.lobby-archive-stage .preview-gallery').map(root=>galleries.get(root));
function syncGalleries(){
 for(const gallery of galleries.values())gallery.schedule()
}
stage.onpointerenter=e=>{if(e.pointerType==='mouse'){overStage=true;syncGalleries()}};
stage.onpointerleave=()=>{overStage=false;syncGalleries()};
stage.addEventListener('focusin',syncGalleries);
stage.addEventListener('focusout',()=>queueMicrotask(syncGalleries));
mobile.onchange=()=>{overStage=false;syncGalleries()};

function showEntry(index){
 clearTimeout(hoverTimer);
 if(selected===index)return;
 selected=index;
 for(const [i,row] of rows.entries()){
  const active=i===index;
  row.classList.toggle('is-active',active);
  selectors[i].tabIndex=active?0:-1;
  selectors[i].setAttribute('aria-pressed',String(active));
  plates[i].select(active);
  captions[i].inert=!active;
  captions[i].setAttribute('aria-hidden',String(!active))
 }
}
for(const [i,button] of selectors.entries()){
 button.onmouseenter=()=>{
  if(mobile.matches)return;
  clearTimeout(hoverTimer);hoverTimer=setTimeout(()=>showEntry(i),90)
 };
 button.onmouseleave=()=>clearTimeout(hoverTimer);
 button.onclick=()=>showEntry(i);
 button.onkeydown=e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||!['ArrowUp','ArrowDown'].includes(e.key))return;
  e.preventDefault();
  const next=clamp(i+(e.key==='ArrowDown'?1:-1),0,rows.length-1);
  showEntry(next);
  selectors[next].focus({preventScroll:true});
  selectors[next].scrollIntoView({block:'nearest',behavior:'smooth'})
 }
}

function updateSound(){
 for(const b of all('.mute')){
  b.setAttribute('aria-pressed',String(muted));
  b.setAttribute('aria-label',muted?choose('打开声音','Enable sound'):choose('静音','Mute'));
 }
}
function setSound(silent){
 muted=silent;
 for(const video of films)video.muted=silent;
 for(const a of [...Object.values(samples),...previews])a.muted=silent;
 if(muted){stopSounds();pausePreviews()}
 updateSound()
}
for(const b of all('.mute'))b.onclick=()=>setSound(!muted);

function pausePreviews(except){
 for(const clip of previews)if(clip!==except)clip.pause()
}
function pauseFilms(except){
 resumeFilm=null;
 for(const video of films)if(video!==except)video.pause()
}
for(const video of films){
 video.addEventListener('volumechange',()=>{if(muted!==video.muted)setSound(video.muted)});
 video.addEventListener('play',()=>{
  if(video.paused)return;
  pauseFilms(video);stopSounds(video===film);pausePreviews()
 })
}
for(const clip of previews){
 const row=clip.closest('.track');
 const button=row.querySelector('button');
 const bar=row.querySelector('.progress span');
 const showState=()=>button.setAttribute('aria-pressed',String(!clip.paused));
 button.onclick=()=>{
  if(!clip.paused){clip.pause();return}
  // Cancel pending plays synchronously so the latest tap wins.
  pausePreviews(clip);pauseFilms();stopSounds();
  clip.play().catch(showState)
 };
 clip.addEventListener('play',()=>{
  if(clip.paused)return;
  pausePreviews(clip);stopSounds();pauseFilms();
  if(muted)setSound(false);
  showState()
 });
 clip.addEventListener('pause',showState);
 clip.addEventListener('timeupdate',()=>{
  bar.style.transform='scaleX('+(clip.currentTime/clip.duration||0)+')'
 });
 clip.addEventListener('ended',()=>{clip.currentTime=0;showState()})
}
function resetFilms(){
 pauseFilms();
 for(const video of films)if(video.readyState>0&&video.currentTime>0)video.currentTime=0
}
function inView(video){
 const rect=video.getBoundingClientRect();
 const rail=document.body.classList.contains('quiet')?0:qs('.rail').offsetHeight;
 const visible=Math.min(innerHeight,rect.bottom)-Math.max(rail,rect.top);
 return rect.height>0&&visible>Math.min(innerHeight,rect.height)*.18
}
function playFilm(video){
 stopSounds(video===film);pausePreviews();pauseFilms(video);
 if(video.networkState===HTMLMediaElement.NETWORK_EMPTY)video.load();
 video.play().catch(error=>{
  if(error.name==='NotAllowedError'&&inView(video))video.focus({preventScroll:true})
 })
}
function syncFilms(){
 if(document.fullscreenElement&&!document.hidden)return;
 if(document.body.classList.contains('quiet')&&!inView(film))cleanScreen(false);
 for(const video of films){
  if(!video.paused&&(document.hidden||!inView(video))){
   resumeFilm=video;video.pause();
   if(video===film)cleanScreen(false)
  }
 }
 if(!document.hidden&&resumeFilm&&inView(resumeFilm))playFilm(resumeFilm)
}
function scrollToSection(fragment,instant=false){
 const target=$(fragment);
 if(!target)return;
 target.scrollIntoView({behavior:instant?'instant':'smooth',block:'start'});
 if(!instant)return;
 // A cold link can be laid out once in a fallback face before the local fonts load.
 const y=scrollY;
 document.fonts.ready.then(()=>{
  if(inWork()&&currentHash()===fragment&&scrollY===y&&target.getClientRects().length)
   target.scrollIntoView({behavior:'instant',block:'start'})
 })
}
function openProject(fragment,gesture=false){
 fragment=canonical(fragment);
 const project=projectFor(fragment);
 if(project<0)return;
 if(gesture){
  if(!inWork()){
   lobbyReturnScroll=scrollY;enteredProject=project;
   changeAddress(covers[visibleBeat],false,{scroll:lobbyReturnScroll})
  }else enteredProject=-1
 }
 const scan=gesture&&fragment==='bopshop';
 stopSounds(scan);pausePreviews();resetFilms();cleanScreen(false);
 clearTimeout(hoverTimer);overStage=false;
 wipe.hidden=!scan;
 bop.setVisible(false);phone.setVisible(false);
 id=project;
 lobby.hidden=true;work.hidden=false;syncGalleries();
 articles.forEach((article,i)=>article.hidden=i!==id);
 translate();
 scrollTo(0,0);
 if(scan)playFilm(film);
 if(gesture)changeAddress(fragment,true,{enteredProject,lobbyReturnScroll});
 if(fragment!==scenes[id][0])scrollToSection(fragment,true);
 work.focus({preventScroll:true});updateReading()
}
function showLobby(index,y){
 wipe.hidden=true;
 resetFilms();pausePreviews();stopSounds();cleanScreen(false);
 work.hidden=true;lobby.hidden=false;syncGalleries();
 translate();
 scrollTo(0,y??beats[index].offsetTop);
 if(scrollY===0)bop.intro();
 bop.syncVisibility();phone.syncVisibility();
 updateLobby();
}
function focusBeat(index){
 [lobby,$('stage-phone'),$('archive-heading')][index].focus({preventScroll:true})
}
function returnHome(){
 const y=enteredProject===id?lobbyReturnScroll:undefined;
 showLobby(id,y);
 changeAddress(covers[visibleBeat],false,{scroll:scrollY});
 focusBeat(visibleBeat)
}
function showArchive(arc,y){
 showEntry(arc);
 showLobby(2,y);
 if(y==null&&mobile.matches)rows[arc].scrollIntoView({behavior:'instant',block:'start'})
}
function followURL(){
 if(writingHash)return;
 const fragment=canonical(currentHash());
 const lang=new URLSearchParams(location.search).get('lang');
 if(lang)document.documentElement.lang=lang==='en'?'en':'zh-Hans';
 if(about.open)about.close();
 if(fragment!==currentHash())changeAddress(fragment);
 const project=projectFor(fragment);
 if(project>=0){
  enteredProject=history.state?.enteredProject??-1;
  lobbyReturnScroll=history.state?.lobbyReturnScroll??0;
  openProject(fragment)
 }else{
  const arc=archiveRowFor(fragment);
  if(arc>=0)showArchive(arc,history.state?.scroll);
  else showLobby(Math.max(0,covers.indexOf(fragment)),history.state?.scroll)
 }
}
window.addEventListener('popstate',followURL);
for(const b of all('.back'))b.onclick=returnHome;
$('to-story').onclick=()=>{changeAddress('story');scrollToSection('story')};
for(const a of all('#lobby a[href^="#"],#work a[href^="#"]')){
 a.onclick=e=>{
  if(e.button!==0||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
  e.preventDefault();
  const fragment=canonical(a.hash.slice(1));
  const index=covers.indexOf(fragment),arc=archiveRowFor(fragment);
  if(arc>=0){
   showArchive(arc);
   changeAddress(fragment,true,{scroll:scrollY});
   selectors[arc].focus({preventScroll:true})
  }else if(index>=0){
   if(inWork()){
    // A hidden lobby reports zero for every beat.
    lobby.hidden=false;
    showLobby(index,beats[index].offsetTop);
    changeAddress(fragment,true,{scroll:beats[index].offsetTop});
    focusBeat(index)
   }else{
    changeAddress(fragment,true,{scroll:beats[index].offsetTop});
    beats[index].scrollIntoView({behavior:'smooth',block:'start'})
   }
   if(index===1&&!muted&&!activeCall){phone.restartRing();sound('ring')}
  }else if(!inWork()||projectFor(fragment)!==id){
   openProject(fragment,true)
  }else{
   changeAddress(fragment);scrollToSection(fragment)
  }
 }
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){stopSounds();pausePreviews()}
 else{bop.resetCue();phone.request()}
 syncFilms();syncGalleries()
});

function selectLabel(i){
 const button=scanButtons[i];
 const next=qs(`template[data-sample="${button.dataset.id}"]`).content.cloneNode(true);
 translateLabels(next);
 $('scan-result').replaceChildren(next);
 for(const tab of scanButtons)tab.setAttribute('aria-pressed',String(tab===button));
 // Keep the choices in reach when the result would fall below a short screen.
 const offset=qs('.diagram').getBoundingClientRect().top-qs('.rail').offsetHeight-12;
 const clipped=qs('.decode-flow').getBoundingClientRect().bottom-innerHeight+12;
 if(offset>0&&clipped>0)scrollBy({top:Math.min(offset,clipped),behavior:'smooth'});
 for(const img of all('.capture img'))img.animate([{opacity:.55},{opacity:1}],{duration:180})
}
for(const [i,b] of scanButtons.entries())b.onclick=()=>selectLabel(i);

for(const b of all('.about-open'))b.onclick=()=>{
 wipe.hidden=true;clearTimeout(hoverTimer);
 stopSounds();pausePreviews();pauseFilms();
 about.showModal();syncGalleries()
};
about.onclose=()=>{bop.resetCue();phone.request();syncGalleries()};
for(const b of all('[data-close]'))b.onclick=()=>b.closest('dialog').close();
function updateLobby(){
 const phoneY=beats[1].getBoundingClientRect().top;
 const archiveY=beats[2].getBoundingClientRect().top;
 const line=innerHeight*.5;
 visibleBeat=archiveY<line?2:phoneY<line?1:0;
 navLinks.forEach((link,i)=>{
  if(i===visibleBeat){
   if(!link.hasAttribute('aria-current'))link.setAttribute('aria-current','true')
  }else link.removeAttribute('aria-current')
 });
 head.classList.toggle('is-solid',archiveY<=head.offsetHeight+12);
 head.classList.toggle('is-crossing',archiveY>head.offsetHeight+12&&
  (Math.abs(phoneY)>head.offsetHeight&&scrollY>head.offsetHeight))
}
function updateReading(){
 if(!inWork()){updateLobby();return}
 syncFilms()
}
addEventListener('scroll',updateReading,{passive:true});
addEventListener('resize',updateReading);
function cleanScreen(quiet=!document.body.classList.contains('quiet')){
 document.body.classList.toggle('quiet',quiet);
 $('clean').setAttribute('aria-pressed',String(document.body.classList.contains('quiet')))
}
$('clean').onclick=()=>cleanScreen();
document.addEventListener('keydown',e=>{
 if(e.defaultPrevented||e.altKey||e.metaKey||e.ctrlKey||e.isComposing)return;
 const direction=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
 const native=e.target.closest('button,a,video,input');
 const key=e.key.toLowerCase();
 if(about.open||e.target.closest('dialog')||e.target.isContentEditable||e.target.closest('input,textarea,select'))return;
 if(document.fullscreenElement)return;
 if(direction&&e.target.closest('.pick-label')){
  e.preventDefault();
  const i=(scanButtons.indexOf(e.target)+direction+scanButtons.length)%scanButtons.length;
  scanButtons[i].focus({preventScroll:true});selectLabel(i);return
 }
 if(key==='m'){setSound(!muted);return}
 if(inWork()){
  const video=films.find(inView);
  if(e.key==='Escape'){if(document.body.classList.contains('quiet'))cleanScreen();else returnHome()}
  if(video===film&&key==='n'&&!e.repeat)cleanScreen();
  if(video&&e.code==='Space'&&!native&&!e.repeat){e.preventDefault();if(video.paused)playFilm(video);else video.pause()}
  return
 }
 if(e.key==='Escape'&&activeCall)endCall()
});
history.scrollRestoration='manual';
followURL();
