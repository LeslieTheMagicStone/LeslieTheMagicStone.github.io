'use strict';

// The story remains a reading shortcut outside the film-to-split-screen cycle.
const scenes=articles.map(article=>[...article.querySelectorAll(':scope > section:not(#story)')].map(section=>section.id));
const projectFor=fragment=>fragment==='story'?0:scenes.findIndex(list=>list.includes(fragment));
const coverTitle=document.title;
const about=$('about');
const qs=selector=>document.querySelector(selector);
const all=selector=>[...document.querySelectorAll(selector)];
const previews=all('.track audio');
const scanButtons=all('.pick-label button');
const head=qs('.lobby-head'),railTitle=qs('.rail-title');
const beats=all('#lobby > section'),navLinks=all('.lobby-nav a');
const covers=navLinks.map(a=>a.hash.slice(1));
const rows=all('.lobby-archive-list a');
const plates=all('.lobby-archive-stage img'),captions=all('.lobby-archive-stage figcaption div');
const previewLink=qs('.preview-open');
let id=0,visibleBeat=0,resumeOnReturn=false,away=false;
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
 const blocks=inWork()?articles[id].querySelectorAll('section, .feel, .origin, .prototypes, .turn, .process-text, .replay, .sound-layout, .tracks, .track, .evolution-grid, .box-archive, .puc-board-grid, .archive-index, figure, .prose p, .closing'):
  [...beats,...rows];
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
 muted=silent;film.muted=silent;
 for(const a of [...Object.values(samples),...previews])a.muted=silent;
 if(muted){stopSounds();pausePreviews()}
 updateSound()
}
for(const b of all('.mute'))b.onclick=()=>setSound(!muted);
film.addEventListener('volumechange',()=>{if(muted!==film.muted)setSound(film.muted)});
function pausePreviews(except){
 for(const clip of previews)if(clip!==except)clip.pause()
}
film.addEventListener('play',()=>{if(!film.paused){stopSounds();pausePreviews()}});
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
function resetFilm(){
 resumeOnReturn=false;away=false;
 film.pause();
 if(film.readyState>0&&film.currentTime>0)film.currentTime=0
}
function playFilm(){
 stopSounds();pausePreviews();
 if(film.networkState===HTMLMediaElement.NETWORK_EMPTY)film.load();
 film.play().catch(error=>{
  if(error.name==='NotAllowedError'&&!away&&inWork())film.focus({preventScroll:true})
 })
}
function scrollToSection(fragment,instant=false){
 const target=$(fragment);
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
 const project=projectFor(fragment);
 if(gesture){
  if(!inWork()){
   lobbyReturnScroll=scrollY;enteredProject=project;
   changeAddress(covers[visibleBeat],false,{scroll:lobbyReturnScroll})
  }else enteredProject=-1
 }
 stopSounds();pausePreviews();resetFilm();cleanScreen(false);
 bop.setVisible(false);phone.setVisible(false);
 id=project;
 lobby.hidden=true;work.hidden=false;
 articles.forEach((article,i)=>article.hidden=i!==id);
 translate();
 scrollTo(0,0);
 if(gesture&&fragment==='bopshop')playFilm();
 if(gesture)changeAddress(fragment,true,{enteredProject,lobbyReturnScroll});
 if(fragment!==scenes[id][0])scrollToSection(fragment,true);
 work.focus({preventScroll:true});updateReading()
}
function showLobby(index,y){
 resetFilm();pausePreviews();stopSounds();cleanScreen(false);
 work.hidden=true;lobby.hidden=false;
 translate();
 scrollTo(0,y??beats[index].offsetTop);
 if(scrollY===0)bop.intro();
 bop.syncVisibility();phone.syncVisibility();
 updateLobby();
}
function returnHome(){
 const y=enteredProject===id?lobbyReturnScroll:undefined;
 showLobby(id,y);
 changeAddress(covers[visibleBeat],false,{scroll:scrollY});
 $('home-link').focus({preventScroll:true})
}
function followURL(){
 if(writingHash)return;
 const fragment=currentHash();
 const lang=new URLSearchParams(location.search).get('lang');
 if(lang)document.documentElement.lang=lang==='en'?'en':'zh-Hans';
 if(about.open)about.close();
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
  const fragment=a.hash.slice(1);
  const index=covers.indexOf(fragment);
  if(index>=0){
   if(index===1&&!muted&&!activeCall)sound('ring');
   changeAddress(fragment,true,null);
   beats[index].scrollIntoView({behavior:'smooth',block:'start'})
  }else if(!inWork()||projectFor(fragment)!==id){
   openProject(fragment,true)
  }else{
   changeAddress(fragment);scrollToSection(fragment)
  }
 }
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){
  stopSounds();pausePreviews();
  if(!film.paused)resumeOnReturn=true;
  film.pause()
 }else{
  if(resumeOnReturn&&!away&&inWork()){
   resumeOnReturn=false;playFilm()
  }
  bop.request();phone.request()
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
 if(offset>0&&clipped>0)scrollBy({top:Math.min(offset,clipped),behavior:'smooth'});
 for(const img of all('.capture img'))img.animate([{opacity:.55},{opacity:1}],{duration:180})
}
for(const [i,b] of scanButtons.entries())b.onclick=()=>selectLabel(i);

$('about-open').onclick=()=>{stopSounds();about.showModal()};
about.onclose=()=>{bop.request();phone.request()};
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
 if(document.fullscreenElement||id!==0)return;
 const rect=film.getBoundingClientRect();
 const far=rect.bottom<rect.height*.18||rect.top>innerHeight-rect.height*.18;
 if(away===far)return;
 away=far;
 if(away){
  resumeOnReturn=!film.paused;film.pause();cleanScreen(false)
 }else if(resumeOnReturn&&!document.hidden){
  resumeOnReturn=false;playFilm()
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
 if(about.open||e.target.isContentEditable||e.target.closest('input,textarea,select'))return;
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
  if(id===0&&e.code==='Space'&&!native&&!away){e.preventDefault();if(film.paused)playFilm();else film.pause()}
  return
 }
 if(e.key==='Escape'&&activeCall)endCall()
});
history.scrollRestoration='manual';
followURL();
