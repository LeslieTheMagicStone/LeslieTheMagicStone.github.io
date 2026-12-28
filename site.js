'use strict';

const scenes=articles.map(article=>[...article.querySelectorAll(':scope > section')].map(section=>section.id));
const canonical=fragment=>fragment==='in-play'?'levels':fragment;
const projectFor=fragment=>scenes.findIndex(list=>list.includes(canonical(fragment)));
const coverTitle=document.title;
const about=$('about');
const qs=selector=>document.querySelector(selector);
const all=selector=>[...document.querySelectorAll(selector)];
const previews=all('.track audio');
const films=[film,$('puc-film')].filter(Boolean);
const scanButtons=all('.pick-label button');
const head=qs('.lobby-head'),railTitle=qs('.rail-title');
const beats=all('#lobby > section'),navLinks=all('.lobby-nav a');
const covers=navLinks.map(a=>a.hash.slice(1));
const rows=all('.lobby-archive-list a');
const plates=all('.preview-pair'),captions=all('.lobby-archive-stage figcaption div');
const previewLink=qs('.preview-open');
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
  document.title=title+' — Leshi Li';
  railTitle.href='#'+scenes[id][0];
  railTitle.classList.toggle('is-puc',id===1);
  railTitle.classList.toggle('is-archive',id===2);
  railTitle.textContent=id===2?title:beats[id].querySelector('strong').textContent
 }else document.title=coverTitle
}
function readingAnchor(){
 const rail=(inWork()?qs('.rail'):head).offsetHeight;
 const blocks=inWork()?articles[id].querySelectorAll('section, .essay-body, .loop-grid, .signs, .sign-zone, .levels-copy, .shift-head, .shift-grid, .shift-grid>div, .trick, .deception, .deception>div, .feel, .origin, .lenses, .lenses>div, .prototypes, .hardware, .hardware>div, .process-text, .replay, .sound-layout, .tracks, .track, .evolution-grid, .box-archive, .puc-board-grid, .archive-index, .archive-header, .contact-grid, .archive-shot, .reference-grid, figure, figcaption, .prose, p, .closing'):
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

function showEntry(index){
 for(const [i,row] of rows.entries()){
  row.classList.toggle('is-active',i===index);
  plates[i].classList.toggle('is-active',i===index);
  plates[i].setAttribute('aria-hidden',String(i!==index));
  captions[i].setAttribute('aria-hidden',String(i!==index))
 }
 previewLink.href=rows[index].hash
}
for(const [i,row] of rows.entries()){
 row.onmouseenter=row.onfocus=()=>showEntry(i);
 row.onkeydown=e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||!['ArrowUp','ArrowDown'].includes(e.key))return;
  e.preventDefault();
  const next=rows[clamp(i+(e.key==='ArrowDown'?1:-1),0,rows.length-1)];
  next.focus({preventScroll:true});
  next.scrollIntoView({block:'nearest',behavior:'smooth'})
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
  pauseFilms(video);stopSounds();pausePreviews()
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
 stopSounds();pausePreviews();pauseFilms(video);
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
 stopSounds();pausePreviews();resetFilms();cleanScreen(false);
 bop.setVisible(false);phone.setVisible(false);
 id=project;
 lobby.hidden=true;work.hidden=false;
 articles.forEach((article,i)=>article.hidden=i!==id);
 translate();
 scrollTo(0,0);
 if(gesture&&fragment==='bopshop')playFilm(film);
 if(gesture)changeAddress(fragment,true,{enteredProject,lobbyReturnScroll});
 if(fragment!==scenes[id][0])scrollToSection(fragment,true);
 work.focus({preventScroll:true});updateReading()
}
function showLobby(index,y){
 resetFilms();pausePreviews();stopSounds();cleanScreen(false);
 work.hidden=true;lobby.hidden=false;
 translate();
 scrollTo(0,y??beats[index].offsetTop);
 if(scrollY===0)bop.intro();
 bop.syncVisibility();phone.syncVisibility();
 updateLobby();
}
function focusBeat(index){
 [$('home-link'),$('stage-phone'),$('archive-heading')][index].focus({preventScroll:true})
}
function returnHome(){
 const y=enteredProject===id?lobbyReturnScroll:undefined;
 showLobby(id,y);
 changeAddress(covers[visibleBeat],false,{scroll:scrollY});
 focusBeat(visibleBeat)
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
  const index=fragment==='forge'?2:Math.max(0,covers.indexOf(fragment));
  showLobby(index,history.state?.scroll)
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
  const index=covers.indexOf(fragment);
  if(index>=0){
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
 else{bop.request();phone.request()}
 syncFilms()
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

$('about-open').onclick=()=>{stopSounds();about.showModal()};
about.onclose=()=>{bop.request();phone.request()};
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
 if(e.altKey||e.metaKey||e.ctrlKey||e.isComposing)return;
 const direction=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
 const native=e.target.closest('button,a,video,input');
 const key=e.key.toLowerCase();
 if(about.open||e.target.isContentEditable||e.target.closest('input,textarea,select'))return;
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
