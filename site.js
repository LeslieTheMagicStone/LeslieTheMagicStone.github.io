'use strict';

// The story is a direct reading shortcut, outside the film-to-split-screen cycle.
const scenes=articles.map(article=>[...article.querySelectorAll(':scope > section:not(#story)')].map(section=>section.id));
const projectFor=fragment=>fragment==='story'?0:scenes.findIndex(list=>list.includes(fragment));
const coverTitle=document.title;
const about=$('about');
const qs=selector=>document.querySelector(selector);
const all=selector=>[...document.querySelectorAll(selector)];
const deck=qs('.deck');
const previews=all('.track audio');
const scanButtons=all('.pick-label button');
let resumeOnReturn=false, away=false, enteringFilm=null;
const inWork=()=>!work.hidden&&scrollY>=home.offsetHeight*.48;
const currentHash=()=>location.hash.slice(1);

function changeAddress(fragment,push){
 const next=new URL(location.href);
 next.hash=fragment==='home'?'':fragment;
 next.searchParams.set('lang',en()?'en':'zh');
 if(next.href!==location.href)history[push?'pushState':'replaceState'](null,'',next);
}
function translateLabels(root){
 for(const node of root.querySelectorAll('[data-en]'))node.setAttribute('aria-label',en()?node.dataset.en:node.dataset.zh);
}
function updateTitle(){
 const title=inWork()?articles[id].querySelector('h1 [lang="'+document.documentElement.lang+'"]').textContent+' — Leshi Li':coverTitle;
 if(title!==document.title)document.title=title
}
function translate(){
 translateLabels(document);
 stageText();layout();updateSound();updateTitle();
}
function readingAnchor(){
 if(!inWork())return null;
 const rail=qs('.rail').offsetHeight;
 const blocks=articles[id].querySelectorAll('section, .feel, .origin, .prototypes, .turn, .process-text, .replay, .sound-layout, .tracks, .track, .evolution-grid, .box-archive, .puc-board-grid, .archive-index, .archive-item, .archive-item figure, figure, .prose p');
 // Ignore the pinned diagram while the notes beside it keep scrolling.
 const line=Math.max(rail,innerHeight*.3);
 let anchor=null,best=-Infinity;
 for(const el of blocks){
  const top=el.getBoundingClientRect().top;
  if(el.parentElement===articles[id]&&Math.abs(top-rail)<2)return el;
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
 translate();changeAddress(currentHash(),false);
 if(anchor){
  const restore=()=>scrollBy(0,anchor.getBoundingClientRect().top-top);
  restore();
  const y=scrollY;
  document.fonts.ready.then(()=>{if(scrollY===y&&anchor.getClientRects().length)restore()})
 }
};

function updateSound(){
 for(const b of all('.mute')){
  b.setAttribute('aria-pressed',String(muted));
  b.setAttribute('aria-label',muted?choose('打开声音','Enable sound'):choose('静音','Mute'));
 }
}
function setSound(silent){
 muted=silent;film.muted=silent;
 for(const a of [...Object.values(samples),...previews])a.muted=silent;
 if(muted)pausePreviews();
 if(muted&&activeCall)endCall();
 updateSound()
}
for(const b of all('.mute'))b.onclick=()=>setSound(!muted);
film.addEventListener('volumechange',()=>{if(muted!==film.muted)setSound(film.muted)});
function pausePreviews(except){
 for(const clip of previews)if(clip!==except)clip.pause()
}
film.addEventListener('play',()=>{if(!film.paused)pausePreviews()});
for(const clip of previews){
 const row=clip.closest('.track');
 const button=row.querySelector('button');
 const bar=row.querySelector('.progress span');
 const showState=()=>button.setAttribute('aria-pressed',String(!clip.paused));
 button.onclick=()=>{
  if(!clip.paused){clip.pause();return}
  // Cancel pending plays synchronously so the latest tap wins.
  pausePreviews(clip);
  clip.play().catch(showState)
 };
 clip.addEventListener('play',()=>{
  if(clip.paused)return;
  pausePreviews(clip);stopSounds();film.pause();resumeOnReturn=false;
  if(muted)setSound(false);
  showState()
 });
 clip.addEventListener('pause',showState);
 clip.addEventListener('timeupdate',()=>{
  bar.style.transform='scaleX('+(clip.currentTime/clip.duration||0)+')'
 });
 clip.addEventListener('ended',()=>{clip.currentTime=0;showState()})
}
function clearFilmEntry(){
 clearTimeout(enteringFilm);enteringFilm=null
}
film.addEventListener('pause',()=>{if(film.paused)clearFilmEntry()});
function resetFilm(){
 clearFilmEntry();
 resumeOnReturn=false;away=false;
 film.pause();
 if(film.readyState>0&&film.currentTime>0)film.currentTime=0;
}
function playFilm(){
 film.play().catch(error=>{
  // A quick pause can interrupt a pending play. Only move focus for an autoplay prompt.
  if(error.name==='NotAllowedError'&&!away&&inWork())film.focus({preventScroll:true})
 })
}
function toggleFilm(){
 if(film.paused)playFilm();
 else film.pause()
}
function scrollToSection(fragment,instant=false){
 const target=$(fragment);
 target?.scrollIntoView({behavior:instant||motion.matches?'instant':'smooth',block:'start'});
}
function enterFilm(){
 resetFilm();cleanScreen(false);
 if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
 if(film.networkState===HTMLMediaElement.NETWORK_EMPTY){film.preload='auto';film.load()}
 // Start playback in the gesture. Ignore the offscreen part of the trip unless interrupted.
 enteringFilm=setTimeout(()=>{clearFilmEntry();updateReading()},1800);
 playFilm();changeAddress('bopshop',true);
 work.focus({preventScroll:true});
 // Chrome needs a painted frame after a quick return to the cover. A pause still keeps the destination.
 const scroll=()=>{if(id===0&&currentHash()==='bopshop')scrollToSection('bopshop')};
 if(motion.matches)scroll();
 else requestAnimationFrame(()=>requestAnimationFrame(scroll))
}
function showProject(){
 work.hidden=false;
 work.scrollIntoView({behavior:"instant"});translate();away=false;resumeOnReturn=false;
}
function returnHome(fragment=covers[id],update=true){
 work.hidden=true;
 cleanScreen(false);
 scrollTo(0,0);
 updateDeck();
 switchWork(fragment==='forge'?2:Math.max(0,covers.indexOf(fragment)));
 if(update)changeAddress(fragment,false);
 translate();
 if(update)art.focus({preventScroll:true})
}
function followURL(){
 const fragment=currentHash();
 const lang=new URLSearchParams(location.search).get('lang');
 if(lang)document.documentElement.lang=lang==='en'?'en':'zh-Hans';
 if(about.open)about.close();
 const project=projectFor(fragment);
 if(project>=0){
  cancelSweep();stopSounds();
  if(project!==id){pausePreviews();resetFilm();cleanScreen(false)}
  id=project;translate();
  scrollToSection(fragment,true);updateReading()
 }else returnHome(fragment,false);
}
window.addEventListener('popstate',followURL);
for(const b of all('.back'))b.onclick=()=>returnHome();
$('to-story').onclick=()=>{changeAddress('story',false);scrollToSection('story')};
for(const a of all('.cover-jump,.rail-title,.closing a[href^="#"],.archive-index a[href^="#"]')){
 a.onclick=e=>{
  e.preventDefault();
  if(id===1)samples.ring.pause();
  const fragment=a.hash.slice(1);
  changeAddress(fragment,a===coverJump);scrollToSection(fragment)
 }
}

document.addEventListener('visibilitychange',()=>{
 if(document.hidden){
  if(enteringFilm){clearFilmEntry();away=true}
  cancelSweep();stopSounds();pausePreviews();
  if(!film.paused)resumeOnReturn=true;
  film.pause()
 }else{
  if(resumeOnReturn&&!away&&!work.hidden){
   resumeOnReturn=false;film.play().catch(()=>{})
  }
  request()
 }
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
 if(offset>0&&clipped>0)scrollBy({top:Math.min(offset,clipped),behavior:motion.matches?'instant':'smooth'});
 if(!motion.matches){
  for(const img of all('.capture img'))img.animate([{opacity:.55},{opacity:1}],{duration:180})
 }
}
for(const [i,b] of scanButtons.entries())b.onclick=()=>selectLabel(i);

$('about-open').onclick=()=>{cancelSweep();stopSounds();about.showModal()};
about.onclose=request;
for(const b of all('[data-close]'))b.onclick=()=>b.closest('dialog').close();
function navigateScene(dir){
 const sections=scenes[id];
 const at=sections.map(s=>$(s).getBoundingClientRect().top);
 let i=0;
 for(let j=1;j<at.length;j++)if(at[j]<=innerHeight*.34)i=j;
 const fragment=sections[(Math.max(i,0)+dir+sections.length)%sections.length];
 changeAddress(fragment,false);scrollToSection(fragment)
}
function swipe(area,fn){
 let point;
 area.addEventListener('touchstart',e=>{
  // The archive index spans a full column. Keep horizontal swipes usable over its links.
  const control=e.target.closest('button,video,input,a:not(#case-archive a)');
  point=e.touches.length!==1||control?null:e.touches[0]
 },{passive:true});
 area.addEventListener('touchcancel',()=>{point=null},{passive:true});
 area.addEventListener('touchend',e=>{
  if(!point)return;
  const dx=e.changedTouches[0].clientX-point.clientX,dy=e.changedTouches[0].clientY-point.clientY;
  if(Math.abs(dx)>64&&Math.abs(dy)<Math.abs(dx)*.6)fn(-Math.sign(dx));
  point=null;
 },{passive:true})
}
swipe(work,navigateScene);
function updateDeck(){
 const span=home.offsetHeight;
 if(!span){
  deck.classList.remove('is-hidden');
  deck.inert=false;
  deck.style.opacity='';
  return
 }
 const start=span*.02,end=span*.36;
 const progress=clamp((scrollY-start)/(end-start));
 const hidden=progress>=1;
 const alpha=motion.matches?(hidden?0:1):1-progress;
 deck.classList.toggle('is-hidden',hidden);
 deck.inert=hidden;
 deck.style.opacity=hidden?'0':alpha>=.999?'':alpha.toFixed(3);
}
function updateReading(){
 updateDeck();
 if(work.hidden||document.fullscreenElement)return;
 updateTitle();
 if(scrollY<=0&&!enteringFilm){
  pausePreviews();
  if(projectFor(currentHash())>=0)changeAddress(covers[id],false)
 }
 if(id===1&&inWork()&&!samples.ring.paused)samples.ring.pause();
 if(id===2&&inWork()&&projectFor(currentHash())<0)changeAddress(scenes[2][0],false);
 if(id!==0)return;
 const rect=film.getBoundingClientRect();
 const far=rect.bottom<rect.height*.18||rect.top>innerHeight-rect.height*.18;
 if(enteringFilm){
  if(far)return;
  clearFilmEntry()
 }
 if(away===far)return;
 away=far;
 if(away){
  resumeOnReturn=!film.paused;film.pause();cleanScreen(false)
 }else if(resumeOnReturn&&!document.hidden){
  resumeOnReturn=false;film.play().catch(()=>{})
 }
}
addEventListener('scroll',updateReading,{passive:true});
addEventListener('resize',updateReading);
function cleanScreen(quiet=!document.body.classList.contains('quiet')){
 document.body.classList.toggle('quiet',quiet);
 $('clean').setAttribute('aria-pressed',String(document.body.classList.contains('quiet')))
}
$('clean').onclick=()=>cleanScreen();
document.addEventListener('keydown',e=>{
 if(e.altKey||e.metaKey||e.ctrlKey||e.isComposing)return;
 const direction=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
 const native=e.target.closest('button,a,video,input');
 const key=e.key.toLowerCase();
 if(about.open)return;
 if(document.fullscreenElement)return;
 if(direction&&e.target.closest('.pick-label')){
  e.preventDefault();
  const i=(scanButtons.indexOf(e.target)+direction+scanButtons.length)%scanButtons.length;
  scanButtons[i].focus({preventScroll:true});selectLabel(i);return
 }
 if(key==='m'){setSound(!muted);return}
 if(inWork()){
  if(e.key==='Escape'){if(document.body.classList.contains('quiet'))cleanScreen();else returnHome()}
  if(id===0&&key==='n'&&!away)cleanScreen();
  if(direction&&e.target!==film){e.preventDefault();navigateScene(direction)}
  if(id===0&&e.code==='Space'&&!native&&!away){e.preventDefault();toggleFilm()}
  return
 }
 if(direction){e.preventDefault();switchWork(id+direction,true)}
 if(e.key==='Escape'){if(activeCall)endCall();else switchWork(0,true)}
 if(e.key==='ArrowUp'||e.key==='ArrowDown'){
  e.preventDefault();
  if(id===2){selectTick(archiveTarget+(e.key==='ArrowUp'?-1:1));return}
  cancelSweep();aim=clamp(aim+(e.key==='ArrowUp'?-.15:.15),.04,.96);request()
 }
 if((e.key==='Enter'||e.code==='Space')&&!native&&!e.repeat){e.preventDefault();enter()}
});
history.scrollRestoration='manual';
followURL();
