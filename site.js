'use strict';

const scenes=articles.map(article=>[...article.querySelectorAll(':scope > section')].map(section=>section.id));
const canonical=fragment=>fragment==='in-play'?'levels':fragment==='forge'?'arc-forge':fragment==='earlier-works'?'archive':fragment;
const projectFor=fragment=>scenes.findIndex(list=>list.includes(canonical(fragment)));
const wipe=$('scan-wipe');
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
 stageText();updateSound();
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
 const blocks=inWork()?articles[id].querySelectorAll(`
  section, .project-mast, .artist, .instruments, .misuse, .principles>div, .calculator,
  .jam, .game, .sound-layout, .sound-notes>div, .tracks, .track, .reference-grid,
  .mechanics, .loop-grid, .signs, .sign-zone, .hardware>div, .process-text, .replay,
  .levels-copy, .shift-head, .chart-scroll, .chapter, .trick, .feint, .turn-flow, .feel,
  .month, .milestone, .milestone-copy, .milestone-art, .replay-summary, .evolution-grid, .box-archive,
  .display-grid, .display-grid>img, .recognition, .origin, .puc-board-grid>img,
  .puc-posters-grid>img, figure, figcaption, .prose, p, h3, .closing`):[...beats,...rows];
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
 translate();layoutAll();changeAddress(currentHash());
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
     unfolding||lobby.hidden||document.hidden||about.open||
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
 function observe(on){
  visible=on;
  if(on)prepare();
  schedule()
 }
 function sync(){
  if(unfolding||lobby.hidden||root.hidden||desktop===mobile.matches){
   observe(false);
   return
  }
  const rect=root.getBoundingClientRect();
  observe(rect.bottom>0&&rect.top<innerHeight)
 }
 steps.forEach((step,i)=>step.onclick=()=>{show(i);schedule()});
 show(0);
 return {
  schedule,
  sync,
  select(active){
   root.hidden=!active;
   if(active){show(0);prepare()}
   schedule()
  },
  observe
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
function syncGalleries(checkVisibility=false){
 for(const gallery of galleries.values()){
  if(checkVisibility)gallery.sync();
  else gallery.schedule()
 }
}
stage.onpointerenter=e=>{if(e.pointerType==='mouse'){overStage=true;syncGalleries()}};
stage.onpointerleave=()=>{overStage=false;syncGalleries()};
stage.addEventListener('focusin',syncGalleries);
stage.addEventListener('focusout',()=>queueMicrotask(syncGalleries));
mobile.onchange=()=>{overStage=false;syncGalleries(true)};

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
let transitionId=0,activeVt=null,clearEntry=null,unfoldTimer=0;
const root=document.documentElement;
function finishUnfold(){
 if(!unfolding)return;
 clearTimeout(unfoldTimer);
 work.removeEventListener('animationend',onUnfoldEnd);
 lobby.hidden=true;lobby.inert=false;
 bop.setVisible(false);phone.setVisible(false);
 work.classList.remove('is-unfolding');
 scrollTo(0,0);
 wipe.hidden=true;unfolding=false;
 work.focus({preventScroll:true});
 updateReading()
}
function onUnfoldEnd(event){
 if(event.target===work&&event.animationName==='unfold')finishUnfold()
}
function cancelTransition(){
 transitionId++;
 finishUnfold();
 activeVt?.skipTransition?.();activeVt=null;
 clearEntry?.();
 root.classList.remove('vt-down','vt-up')
}
function runTransition(direction,apply){
 cancelTransition();
 const id=transitionId;
 const done=()=>{
  if(id!==transitionId)return;
  activeVt=null;
  root.classList.remove('vt-down','vt-up');
  if(!inWork()&&scrollY===0)bop.intro()
 };
 if(document.startViewTransition){
  root.classList.add('vt-'+direction);
  let applied=false;
  const update=()=>{
   // A skipped transition can still invoke a queued update after a newer navigation.
   if(id!==transitionId||applied)return;
   applied=true;apply()
  };
  const vt=activeVt=document.startViewTransition(update);
  // A suspended document may miss the animation's last frame.
  const timeout=setTimeout(()=>{
   if(id!==transitionId||activeVt!==vt)return;
   vt.skipTransition?.();update();done()
  },1000);
  vt.ready.catch(()=>{});
  vt.finished.catch(()=>{}).then(()=>{
   clearTimeout(timeout);
   if(activeVt===vt)done()
  });
  return
 }
 apply();
 const target=inWork()?work:lobby;
 const name='enter-'+direction;
 const finish=event=>{
  if(event&&event.animationName!==name)return;
  clearTimeout(timer);
  target.removeEventListener('animationend',finish);
  target.classList.remove(name);clearEntry=null;
  done()
 };
 const timer=setTimeout(finish,440);
 clearEntry=finish;
 target.addEventListener('animationend',finish);
 target.classList.add(name)
}
function openProject(fragment,gesture=false){
 fragment=canonical(fragment);
 const project=projectFor(fragment);
 if(project<0)return;
 const scan=gesture&&!inWork()&&fragment==='bopshop';
 if(gesture){
  if(!inWork()){
   lobbyReturnScroll=scrollY;enteredProject=project;
   changeAddress(covers[visibleBeat],false,{scroll:lobbyReturnScroll})
  }else enteredProject=-1
 }
 const apply=()=>{
  stopSounds(scan);pausePreviews();resetFilms();cleanScreen(false);
  clearTimeout(hoverTimer);overStage=false;
  id=project;
  if(scan){
   unfolding=true;lobby.inert=true;
   work.classList.add('is-unfolding');
   wipe.hidden=false;
   work.addEventListener('animationend',onUnfoldEnd);
   unfoldTimer=setTimeout(finishUnfold,440)
  }else{
   bop.setVisible(false);phone.setVisible(false);
   lobby.hidden=true
  }
  if(project===0&&film.dataset.poster&&!film.poster)film.poster=film.dataset.poster;
  work.hidden=false;
  articles.forEach((article,i)=>article.hidden=i!==id);
  translate();syncGalleries();
  if(gesture)changeAddress(fragment,true,{enteredProject,lobbyReturnScroll});
  if(scan){
   // Stay in the activating gesture for browsers that gate audible playback.
   playFilm(film);
   return
  }
  scrollTo(0,0);
  if(fragment!==scenes[id][0])scrollToSection(fragment,true);
  work.focus({preventScroll:true});updateReading()
 };
 if(gesture&&!scan)runTransition('down',apply);
 else{cancelTransition();apply()}
}
function showLobby(index,y,keepRing=false,deferIntro=false){
 resetFilms();pausePreviews();stopSounds(false,keepRing);cleanScreen(false);
 work.hidden=true;lobby.hidden=false;
 translate();
 scrollTo(0,y??beats[index].offsetTop);
 layoutAll();
 bop.syncVisibility();phone.syncVisibility();syncGalleries(true);
 bop.drawNow();phone.drawNow();
 if(scrollY===0&&!deferIntro)bop.intro();
 updateLobby()
}
function focusBeat(index){
 [lobby,$('stage-phone'),$('archive-heading')][index].focus({preventScroll:true})
}
function returnHome(){
 const y=enteredProject===id?lobbyReturnScroll:undefined;
 runTransition('up',()=>{
  showLobby(id,y,false,true);
  changeAddress(covers[visibleBeat],false,{scroll:scrollY});
  focusBeat(visibleBeat)
 })
}
function showArchive(arc,y){
 showEntry(arc);
 showLobby(2,y);
 if(y==null&&mobile.matches){
  rows[arc].scrollIntoView({behavior:'instant',block:'start'});
  syncGalleries(true)
 }
}
function followURL(){
 if(writingHash)return;
 cancelTransition();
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
$('to-story').onclick=()=>{cancelTransition();changeAddress('research');scrollToSection('research')};
for(const a of all('#lobby a[href^="#"],#work a[href^="#"]')){
 a.onclick=e=>{
  if(e.button!==0||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
  e.preventDefault();
  const fragment=canonical(a.hash.slice(1));
  const index=covers.indexOf(fragment),arc=archiveRowFor(fragment);
  if(arc>=0){
   cancelTransition();showArchive(arc);
   changeAddress(fragment,true,{scroll:scrollY});
   selectors[arc].focus({preventScroll:true})
  }else if(index>=0){
   const ring=index===1&&!muted&&!activeCall;
   if(inWork()){
    if(ring)sound('ring',true);
    runTransition('down',()=>{
     showLobby(index,undefined,ring,true);
     changeAddress(fragment,true,{scroll:scrollY});
     focusBeat(index)
    })
   }else{
    cancelTransition();
    changeAddress(fragment,true,{scroll:beats[index].offsetTop});
    beats[index].scrollIntoView({behavior:'smooth',block:'start'});
    if(ring){phone.restartRing();sound('ring')}
   }
  }else if(!inWork()||projectFor(fragment)!==id){
   openProject(fragment,true)
  }else{
   cancelTransition();changeAddress(fragment);scrollToSection(fragment)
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
 cancelTransition();clearTimeout(hoverTimer);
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
 if(e.key==='Escape'){
  cancelTransition();
  if(activeCall)endCall()
 }
});
history.scrollRestoration='manual';
followURL();
