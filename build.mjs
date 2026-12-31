// Run node build.mjs after editing content.mjs. The generated page works over file://.
import {writeFileSync} from 'node:fs';
import {works, lobby, title, research, intro, timeline, display, visualIntro, chapters, loop, levels, feel, design, hardware, music, evolution, boxArchive, scanNotes, replay, observations, stickers, sources, puc, archive} from './content.mjs';
const write = (name, data) => writeFileSync(new URL(name, import.meta.url), data);
const htmlEscape = s => s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const dual = ([zh,en]) => zh===en ? zh : `<span lang="zh-Hans">${zh}</span><span lang="en">${en}</span>`;
const attr = ([zh,en]) => `aria-label="${htmlEscape(zh)}" data-en="${htmlEscape(en)}" data-zh="${htmlEscape(zh)}"`;
const num = i => String(i+1).padStart(2,'0');
const external = 'target="_blank" rel="noopener noreferrer"';
const arrow = s => `${s} <span aria-hidden="true">↗</span>`;
const head = name => `<!doctype html>
<html lang="zh-Hans">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#080808">
<title>${name}</title>
<meta name="description" content="Selected works by Leshi Li, including Bop Shop and Por Una Cabeza.">
<link rel="icon" href="mark.svg" type="image/svg+xml">
<link rel="stylesheet" href="style.css">
<link rel="preload" as="image" href="media/scanner.webp" fetchpriority="high">
<script defer src="type.js"></script>
<script defer src="stage.js"></script>
<script defer src="site.js"></script>`;

const stable = (pair, align='') => `<span class="stable${align?' stable-'+align:''}">${dual(pair)}</span>`;
const language = `<button class="lang" type="button" ${attr(['切换到英文','Switch to Chinese'])}>${stable(['EN','中文'],'end')}</button>`;
const audioToggle = `<button class="mute" type="button" aria-pressed="false"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 9h4l5-4v14l-5-4H3z"/><path class="waves" d="M15.5 8.5q4 3.5 0 7M18.5 5.5q7 6.5 0 13"/><path class="silent" d="m16 9 6 6m0-6-6 6"/></svg></button>`;
const chevron = `<svg viewBox="0 0 30 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M1 12h26M16 1l11 11-11 11"/></svg>`;
const paragraphs = body=>body.map(p=>`<p>${dual(p)}</p>`).join('\n');
const headLine = n=>`<h2 class="display">${dual(chapters[n])}</h2>`;
const notesGrid = (items,group,marker=()=> '')=>`<div class="${group}">${items.map(([heading,body],i)=>`<div>
    ${marker(i)}<h3>${dual(heading)}</h3><p>${dual(body)}</p>
   </div>`).join('\n')}</div>`;
const step = i=>`<small>${num(i)}</small> `;
const stickerSize = code=>`width="${code==='4201'?313:295}" height="224"`;
const signs = [
  [['四面箱体','Four box sides'],stickers.slice(0,4)],
  [['旁边纸袋','Paper bag'],stickers.slice(4,5)],
  [['箱顶暂停','Box lid pause'],stickers.slice(5)]
].map(([label,group])=>`<figure class="sign-zone">
     <div>${group.map(([code,zh,en])=>`<img draggable="false" ${stickerSize(code)} loading="lazy" src="print/${code}.svg" alt="${en}" ${attr([zh,en])}>`).join('')}</div>
     <figcaption>${dual(label)}</figcaption>
    </figure>`).join('\n');
const detailSize = {
 'bop-ch1':[960,536],
 'bop-ch2':[960,536],
 'bop-ch3':[960,536],
 'bop-ch4':[960,536],
 'bop-ch5':[960,536],
 'bop-disp-1':[1200,675],
 'bop-disp-2':[1200,675],
 'bop-disp-3':[1200,675],
 'bop-disp-4':[1200,675],
 'bop-disp-5':[1200,675],
 'bop-disp-6':[1200,675],
 'bop-iter-70s':[800,339],
 'bop-iter-box':[800,507],
 'bop-iter-campus':[728,520],
 'bop-iter-clicker':[800,591],
 'bop-iter-cube':[800,450],
 'bop-iter-juice':[800,579],
 'bop-iter-load':[628,471],
 'bop-iter-mascot':[800,450],
 'bop-iter-menu':[800,450],
 'bop-iter-retry':[800,254],
 'bop-iter-turntable':[800,606],
 'bop-loop-1':[960,540],
 'bop-loop-2':[960,540],
 'bop-loop-3':[960,540],
 'bop-mech-booth':[800,450],
 'bop-ref-celeste':[800,450],
 'bop-ref-jam1':[800,450],
 'bop-ref-jam2':[558,396],
 'bop-ref-taiko':[800,450],
 'bop-res-barcoder':[600,410],
 'bop-res-calc':[800,450],
 'bop-res-gamelan':[800,533],
 'bop-res-odaiko':[800,422],
 'bop-res-telelele':[800,374],
 'evo-v1':[984,984],
 'evo-v2':[1060,1060],
 'evo-v3':[1200,823],
 'proto-midnight':[1200,900],
 'proto-piano':[1200,675],
 'box-transfer':[1800,1273],
 'puc-booth-repair':[1080,810],
 'puc-booth':[1080,1376],
 'puc-breadboard':[1360,1020],
 'puc-desk':[1920,1080],
 'puc-pcb-3d':[1600,1349],
 'puc-pcb-assembly':[1600,1200],
 'puc-pcb-top':[1600,1200],
 'puc-poster-main':[1200,1617]
};
const photo = (file,label,loading='lazy')=>{
 const [width,height]=detailSize[file];
 const alt=label?'alt="'+htmlEscape(label[1])+'" '+attr(label):'alt=""';
 return `<img draggable="false" loading="${loading}" width="${width}" height="${height}" src="media/${file}.webp" ${alt}>`
};
const loopGrid = loop.map(([heading,body],i)=>`<div>
    ${photo('bop-loop-'+(i+1))}
    <h3>${step(i)}${dual(heading)}</h3><p>${dual(body)}</p>
   </div>`).join('\n');
const instruments=research.instruments.map(([file,label])=>`<figure>
    ${photo('bop-res-'+file)}<figcaption>${label}</figcaption>
   </figure>`).join('\n');
const gameFrames={'3.jpg':[320,180],'4.jpg':[320,180],'5.jpg':[320,180],'9.png':[2880,1800]};
const gameCards=design.games.map(({title,credit,href,images,body})=>{
 const label=href?`<a href="${href}" ${external}>${arrow(dual(title))}</a>`:dual(title);
 const frames=images.map(file=>{
  if(!gameFrames[file])return photo(file);
  const [width,height]=gameFrames[file];
  return `<img draggable="false" loading="lazy" width="${width}" height="${height}" src="refs/${file}" alt="">`
 }).join('');
 return `<div class="game">
     <div class="game-art${images.length>1?' strip':''}">${frames}</div>
     <h3>${label}</h3><small>${credit}</small><p>${dual(body)}</p>
    </div>`
}).join('\n');

// Both languages share the same coordinates and line. Only one label layer is visible.
function difficultyChart(){
 const titles=[...levels.shift.map(([name])=>name),...levels.encore];
 const points=levels.difficulty.map((value,i)=>({value,x:85+110*i,y:227-(value-1)*38}));
 const labels=(x,y,pair,cls='')=>pair.map((value,i)=>
  `<text x="${x}" y="${y}" lang="${i?'en':'zh-Hans'}" class="${cls}">${value}</text>`).join('');
 const grid=Array.from({length:5},(_,i)=>{
  const y=227-i*38;
  return `<path class="grid" d="M38 ${y}H1130"/><text x="15" y="${y+5}">${i+1}</text>`
 });
 const ticks=points.map(({value,x,y},i)=>{
  const title=titles[i].map((s,j)=>{
   if(!j)return s;
   const split=s.lastIndexOf(' ');
   return s.slice(0,split)+` <tspan x="${x}" dy="17">${s.slice(split+1)}</tspan>`
  });
  return `<circle cx="${x}" cy="${y}" r="5"/><text class="score" x="${x}" y="${y-14}">${value}</text>
      ${labels(x,256,['第 '+(i+1)+' 章','Ch '+(i+1)])}
      ${labels(x,279,title,'chapter-name')}`
 });
 return `<div class="chart-scroll" tabindex="0" role="region" ${attr(['章节难度曲线','Chapter difficulty curve'])}>
    <svg class="difficulty-chart" viewBox="0 0 1150 308" role="img" ${attr(['十章体感难度','Perceived difficulty over ten chapters'])}>
     ${grid.join('')}
     <path class="divider" d="M580 8V301"/>
     ${labels(305,25,['正班（第 1 至 5 章）','Main Shift (Ch 1–5)'],'shift-label')}
     ${labels(855,25,['返场（第 6 至 10 章）','Encore (Ch 6–10)'],'shift-label')}
     <polyline points="${points.map(({x,y})=>x+','+y).join(' ')}"/>
     ${ticks.join('\n     ')}
     <path class="pointer" d="M305 103V152 M855 126V177"/>
     ${labels(305,92,['首次伸手扫纸袋','First reach to the bag'],'chart-note')}
     ${labels(855,199,['首次假转箱','First feint'],'chart-note')}
    </svg>
   </div>`
}
const shapeIcons={
 c:'<circle cx="6" cy="6" r="4.3"/>',
 t:'<polygon points="6,1.6 10.6,9.9 1.4,9.9"/>',
 s:'<rect x="2" y="2" width="8" height="8"/>',
 o:'<polygon points="4.2,1.6 7.8,1.6 10.4,4.2 10.4,7.8 7.8,10.4 4.2,10.4 1.6,7.8 1.6,4.2"/>',
 '*':'<polygon fill="currentColor" stroke="none" points="6,1 7.45,4.3 11,4.6 8.3,6.95 9.1,10.5 6,8.6 2.9,10.5 3.7,6.95 1,4.6 4.55,4.3"/>'
};
const shiftCards=levels.shift.map(([title,body],i)=>`<div class="chapter">
     ${photo('bop-ch'+(i+1))}
     <small>Ch ${i+1}<span class="shapes" aria-hidden="true">${[...levels.shapes[i]].map(k=>`<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round">${shapeIcons[k]}</svg>`).join('')}</span></small>
     <h3>${dual(title)}</h3><p>${dual(body)}</p>
    </div>`).join('\n');
const feints=levels.feints.map(([heading,body],i)=>`<div class="feint">
      <h3>${step(i)}${dual(heading)}</h3><p>${dual(body)}</p>
      <ol class="turn-flow">${levels.flows[i].map((label,j)=>`<li><span class="turn-mark" aria-hidden="true">${i&&j===2?'□':'○'}</span><span>${dual(label)}</span></li>`).join('')}</ol>
     </div>`).join('\n');
const replaySummary=`<div class="replay-summary">
    <small>${dual(replay.caption)}</small>
    ${replay.passes.map(([value,label])=>`<div><span>${dual(label)}</span><span>${value}</span><i style="width:${value}"></i></div>`).join('')}
    <a href="#scanner">↑ ${dual(['对照六张贴纸的识别过程','Compare all six scans'])}</a>
   </div>`;
const milestones=timeline.map(([month,entries])=>`<div class="month">
    <small class="eyebrow">${month}</small>
    <div class="timeline-grid">${entries.map(([day,file,title,body])=>{
     const paper=file==='bop-iter-mascot';
     const plate=file?`<div class="milestone-art${paper?' paper':''}">${photo(file)}</div>`:replaySummary;
     return `<div class="milestone">
      ${plate}
      <div class="milestone-copy">
       <small>${month} ${day}</small>
       <h3>${dual(title)}</h3><p>${dual(body)}</p>
      </div>
     </div>`
    }).join('\n')}</div>
   </div>`).join('\n');
const iterations = items=>items.map(({title,body},i)=>`<section class="iteration">
    <h3>${step(i)}${dual(title)}</h3>
    <div class="prose">${paragraphs(body)}</div>
   </section>`).join('\n');
const track = (file,label,title,action)=>`<div class="track">
    <button type="button" class="track-toggle js" aria-pressed="false" ${attr(action)}>
     <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path class="play" d="M6 3L21 12L6 21Z"/><path class="pause" d="M5 3h5v18H5zM14 3h5v18h-5z"/></svg>
    </button>
    <div class="track-info"><small>${label}</small><span>${dual(title)}</span>
     <div class="progress" aria-hidden="true"><span></span></div>
    </div>
    <audio controls preload="none" src="media/${file}.m4a"></audio>
   </div>`;
const tracks = music.tracks.map((title,i)=>track(`bgm-ch${i+1}`,`Chapter ${i+1} &nbsp; 120 BPM`,title,['试听第'+(i+1)+'章','Preview chapter '+(i+1)])).join('\n');
const finalSheet = `<div class="final-sheet">${stickers.map(([code,zh,en])=>`<img draggable="false" ${stickerSize(code)} loading="lazy" src="print/${code}.svg" alt="${en}" ${attr([zh,en])}>`).join('')}</div>`;
const evolutionCards = evolution.stages.map(stage=>`<figure class="${stage.final?'is-final':''}">
   <div class="plate">${stage.final?finalSheet:photo(stage.file)}</div>
   <figcaption><small>${stage.step}</small> ${dual(stage.title)}</figcaption>
   <p>${dual(stage.body)}</p>
  </figure>`).join('\n');
const archiveLinks = files=>files.map(([href,label,file])=>`<a class="archive-link" href="${href}" ${external}><span><strong>${dual(label)}</strong><small>${file}</small></span><span aria-hidden="true">↗</span></a>`).join('\n');
const motionFrames = sources.map(source=>`<figure class="sample">
  <div class="reference">
   ${source.files.map(f=>`<img draggable="false" width="${source.size[0]}" height="${source.size[1]}" loading="lazy" src="refs/${f}" alt="">`).join('')}
  </div>
  <figcaption><a href="${source.href}" ${external}>${arrow(dual(source.label))}</a><span>${dual(source.desc)}</span></figcaption>
 </figure>`).join('\n');
const iconBarcode = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M8 7v10"/><path d="M12 7v10"/><path d="M17 7v10"/></svg>`;
const iconComputer = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"/><path d="M20.054 15.987H3.946"/></svg>`;
const iconArrowDown = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg>`;
const iconCheck = `<svg class="state-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`;
const iconX = `<svg class="state-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`;
const scannerTabs=stickers.map(([code,zh,en],i)=>`<button type="button" data-id="${code}" aria-pressed="${i===0}" aria-controls="scan-result" ${attr([zh,en])}><img draggable="false" ${stickerSize(code)} loading="lazy" src="print/${code}.svg" alt=""></button>`).join('');
const sample = ([code,zh,en],i)=>`
    <div class="captures">
     <figure><div class="capture"><img draggable="false" id="selected-frame" loading="lazy" width="160" height="120" src="media/scan-${code}.png" alt="${en}" ${attr([zh+'，扫码枪实拍，条纹较完整',en+', scanner frame with most bars in view'])}></div><figcaption>${dual(['条纹较完整','Most bars in view'])}</figcaption></figure>
     <figure><div class="capture"><img draggable="false" id="partial-frame" loading="lazy" width="160" height="120" src="media/partial-${code}.png" alt="${en}" ${attr([zh+'，扫码枪实拍，只拍到了局部',en+', partial scanner frame'])}></div><figcaption>${dual(['只拍到局部','Partial view'])}</figcaption></figure>
    </div>
    <div class="decode-flow">
     <div class="routes">
      <div class="route">
       <span class="route-stem" aria-hidden="true"></span>
       <div class="route-node">${iconBarcode}<span>${dual(['条码识别','Barcode read'])}</span>${iconCheck}</div>
       <span class="route-tail" aria-hidden="true"></span>
      </div>
      <div class="route">
       <span class="route-stem" aria-hidden="true"></span>
       <div class="route-node is-miss">${iconBarcode}<span>${dual(['条码未识别','Barcode miss'])}</span>${iconX}</div>
       <span class="route-next" aria-hidden="true">${iconArrowDown}</span>
       <div class="route-node">${iconComputer}<span>${dual(['回退到电脑','PC fallback'])}</span></div>
       <span class="route-tail" aria-hidden="true"></span>
      </div>
     </div>
     <div class="merge-lines" aria-hidden="true"></div>
     <div class="merge-arrow" aria-hidden="true">${iconArrowDown}</div>
     <div class="decode-out"><img draggable="false" id="selected-art" ${stickerSize(code)} loading="lazy" src="print/${code}.svg" alt="${en}" ${attr([zh,en])}></div>
    </div>
    <p class="observation">${dual(observations[i])}</p>`;
const highlights = items=>`<ul class="highlights">${items.map(([value,label])=>`<li><strong>${value}</strong><span>${dual(label)}</span></li>`).join('')}</ul>`;
const passResults=`<figure class="replay">
     <figcaption>${dual(replay.caption)}</figcaption>
     <ol>${replay.passes.map(([count,change],index)=>`<li>${index?chevron:''}<strong>${count}</strong><span>${dual(change)}</span></li>`).join('')}</ol>
     ${highlights(replay.highlights)}
    </figure>`;
const notes=(items,after,figure)=>items.map(({title,body},i)=>`<section class="scan-note"><h3>${dual(title)}</h3>
    <div class="prose">${paragraphs(body)}</div>${i===after?figure:''}
   </section>`).join('\n');
const {scene,stream,pcb}=puc;
const iconCard = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 22a1 1 0 0 1-1-1V8l6-6h9a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1zM11 6v3m3-3v3m3-3v3"/></svg>`;
const flowNode=(label,detail)=>`<div class="flow-node"><span>${label}</span><small>${dual(detail)}</small></div>`;
const streamFlow=`<div class="puc-stream-flow">
      <div class="route-node is-miss">${iconCard}${dual(stream.retired)}</div>
      <div class="flow-node worker"><span>${iconComputer}${dual(stream.worker)}</span><small>460800 baud / 16 kHz PCM16</small></div>
      <div class="route-next" aria-hidden="true">${iconArrowDown}</div>
      <div class="puc-chip">
       <div class="chip-title">${dual(stream.chip)}</div>
       <div class="core-pair">${stream.cores.map(([label,detail])=>flowNode(label,detail)).join('')}</div>
      </div>
      <div class="output-bus" aria-hidden="true"><span class="route-stem"></span>${iconArrowDown}${iconArrowDown}</div>
      <div class="output-pair">${stream.outputs.map(([label,detail])=>flowNode(dual(label),detail)).join('')}</div>
     </div>`;
const calls=stream.calls.map(([label,quote],i)=>track(`puc-call-${num(i)}`,dual(label),quote,['试听'+label[0],'Preview '+label[1]])).join('\n');
const streamMetrics=`<figure class="replay puc-metrics">
     <figcaption>${dual(stream.metrics.caption)}</figcaption>
     ${highlights(stream.metrics.highlights)}
    </figure>`;
const author=dual(['李乐石','Leshi Li']);
const awardTag=award=>award?`<span class="award-tag">${dual(award)}</span>`:'';
const shotImage=([file,width,height,zh,en],lazy=true)=>`<img draggable="false"${lazy?' loading="lazy"':''} width="${width}" height="${height}" src="media/${file}.webp" alt="${en}" ${attr([zh,en])}>`;
const projectLinks=links=>links.map(([href,label])=>{
 const short=label[0]==='GitHub 仓库'?'GitHub':label[0]==='Global Game Jam 页面'?'Global Game Jam':null;
 return `<a href="${href}" ${external}>${arrow(short||dual(label))}</a>`
}).join('\n');
const coverPaths=['home','phone','archive'];
const projectPaths=['bopshop','por-una-cabeza'];
const earlier=stable(['早期作品','Earlier'],'start');
const stageLabels=[
 ['如果把扫码枪当成乐器？按上下键试音，按回车或空格进入项目','What if a barcode scanner were an instrument? Use up and down to play, Enter or Space to open the project'],
 ['如果游戏给你打来电话？接听','What if the game called you? Pick up']
];
const forward=label=>`<span>${dual(label)}</span> <span aria-hidden="true">→</span>`;
const beats=['bop','phone'].map((name,i)=>`<section class="beat" id="beat-${i?'phone':'bopshop'}" aria-labelledby="title-${name}">
  <div class="toy">
   <canvas id="stage-${name}" tabindex="0" role="button" ${attr(stageLabels[i])}></canvas>${i?'':'<span class="handle" aria-hidden="true"></span>'}
  </div>
  <footer class="beat-foot">
   <div class="beat-meta"><strong id="title-${name}">${works[i]}</strong><span class="beat-role">${dual(lobby.roles[i])}</span></div>
   ${i?`<span id="call-line" hidden role="status">${dual(['「不要报道希芙拉的案子。」', '“Don’t report on Sifra’s case.”'])}</span>`:''}
   ${i?`<a class="beat-enter" href="#por-una-cabeza">${forward(['进入项目','Open project'])}</a>`:`<div class="beat-actions">
    <a class="beat-pdf" href="print/bopshop-slides.pdf" ${external}>${arrow(dual(['展示稿 PDF','Slide deck PDF']))}</a>
    <a class="beat-enter" href="#bopshop">${forward(['进入项目','Open project'])}</a>
   </div>`}
  </footer>
 </section>`).join('\n ');
const gallery=({shots,title},hidden=false)=>{
 const steps=shots.map((shot,i)=>`<button type="button" aria-pressed="${i===0}" ${attr([title+'，'+shot[3],title+', '+shot[4]])}></button>`).join('');
 return `<div class="preview-gallery"${hidden?' hidden':''}>
       <div class="preview-frames">${shots.map(shot=>shotImage(shot,true)).join('')}</div>
       ${shots.length>1?`<div class="preview-steps">${steps}</div>`:''}
      </div>`
};
const stageCaption=({hook,links},mobile=false)=>`<p class="${mobile?'row':'stage'}-hook">${dual(hook)}</p>
      ${links.length?`<div class="stage-actions">${projectLinks(links)}</div>`:''}`;
const lobbyRows=archive.items.map((item,i)=>`<div id="${item.id}" class="archive-row${i===0?' is-active':''}" data-index="${i}">
     <button type="button" class="row-select" aria-pressed="${i===0}" tabindex="${i===0?0:-1}">
      <strong>${item.title}</strong><small class="date">${item.date}</small><span class="row-arrow" aria-hidden="true">→</span>
      <span class="row-info"><span class="row-meta">${dual(item.meta)}</span>${awardTag(item.award)}</span>
     </button>
     <div class="row-mobile">
      ${gallery(item)}
      ${stageCaption(item,true)}
     </div>
    </div>`).join('\n    ');
const lobbyPlates=archive.items.map((item,i)=>gallery(item,i!==0)).join('\n    ');
const lobbyCaptions=archive.items.map((item,i)=>`<div class="stage-caption" aria-hidden="${i!==0}"${i?' inert':''}>
      ${stageCaption(item)}
     </div>`).join('\n     ');
function closing(i){
 const next=i+1;
 const title=next===2?`${dual(lobby.heading)} <span class="closing-years">(${archive.years})</span>`:works[next];
 return `<footer class="closing">
   <a class="closing-next" href="#${coverPaths[next]}"><small>${dual(['下一幕','Next on home'])}</small><span class="bridge-title">${title}</span><span class="bridge-arrow" aria-hidden="true">↓</span></a>
  </footer>`
}
write('index.html',`${head('李乐石 — Bop Shop，一步之遥，早期作品')}
<script>
 const chosenLang = new URLSearchParams(location.search).get('lang');
 document.documentElement.lang = (chosenLang ? chosenLang === 'en' : !navigator.language.startsWith('zh')) ? 'en' : 'zh-Hans';
</script>
<noscript><style>
 body :is(.beat,.lobby-head,.js,#clean,#to-story,.back,.rail,.pick-label,.closing-next){display:none}
 body #lobby .fallback{display:grid!important;padding:5vw;font-size:6vw}
 body .lobby-index{display:block}
 body :is(.lobby-archive-stage,.row-arrow,.preview-steps){display:none}
 body .row-select{grid-template-columns:minmax(0,1fr) auto;color:var(--ink);cursor:default}
 body .archive-row .date{color:var(--dim)}
 body .row-mobile{display:block;padding-bottom:24px}
 body .preview-frames{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;aspect-ratio:auto}
 body .preview-frames img{position:static;opacity:1;height:auto;aspect-ratio:16/9}
 body .preview-gallery{padding-bottom:16px}
 body #work[hidden],body #case-puc[hidden]{display:block!important}
 body #film{background:var(--bg) url("media/first.jpg") center/contain no-repeat}
 body #film::-webkit-media-controls{background-color:transparent}
 body .case{margin-bottom:8rem}
 body .track audio{display:block;width:100%}
 body .track{display:block}
 body .diagram{position:static}
</style></noscript>
</head>
<body>
<main>
<div id="lobby" tabindex="-1">
 <h1 class="sr">${author}</h1>
 <header class="mast lobby-head">
  <a href="#home" class="by" id="home-link">${author}</a>
  <nav class="lobby-nav" ${attr(['作品','Works'])}>
   <a href="#home" aria-current="true">Bop Shop</a>
   <a href="#phone">Por Una Cabeza</a>
   <span class="nav-sep" aria-hidden="true"></span>
   <a href="#archive">${earlier}</a>
  </nav>
  <nav class="lobby-tools" ${attr(['选项','Options'])}>${audioToggle}<button type="button" class="js about-open" aria-haspopup="dialog">${stable(['关于','About'])}</button>${language}</nav>
 </header>
 <nav class="fallback">
  ${[...projectPaths,'beat-archive'].map((path,i)=>`<a href="#${path}">${works[i]}</a>`).join('')}
  <a href="mailto:lilsh2023@shanghaitech.edu.cn">Email ↗</a>
 </nav>
 ${beats}
 <section id="beat-archive" aria-labelledby="archive-heading">
  <header class="archive-heading">
   <small class="eyebrow">${archive.years}</small>
   <h2 class="display" id="archive-heading" tabindex="-1">${dual(lobby.heading)}</h2>
   <p class="prose">${dual(lobby.intro)}</p>
  </header>
  <div class="lobby-index">
   <nav class="lobby-archive-list" ${attr(['早期作品目录','Earlier works index'])}>
    ${lobbyRows}
   </nav>
   <figure class="lobby-archive-stage">
    ${lobbyPlates}
    <figcaption>${lobbyCaptions}</figcaption>
   </figure>
  </div>
 </section>
</div>
<div id="scan-wipe" hidden aria-hidden="true"></div>
<dialog id="about" ${attr(['关于','About'])}>
 <header class="mast"><span class="by">${author}</span><button data-close>${dual(['关闭','Close'])} ×</button></header>
 <section><p>${dual(['我在上海科技大学读计算机，也做游戏。','I study computer science at ShanghaiTech University and make games.'])}</p>
 <div class="links"><a href="mailto:lilsh2023@shanghaitech.edu.cn">Email ↗</a><a href="https://github.com/LeslieTheMagicStone" ${external}>GitHub ↗</a><a href="https://www.linkedin.com/in/leshi-leslie/" ${external}>LinkedIn ↗</a></div></section>
</dialog>
<div id="work" tabindex="-1" hidden>
 <header class="mast rail">
  <button class="back">← ${dual(['首页','Home'])}</button>
  <a class="rail-title" href="#bopshop">Bop Shop</a>
  <nav class="rail-tools" ${attr(['选项','Options'])}>${audioToggle}${language}</nav>
 </header>
 <article id="case" class="case">
  <section class="cinema scene" id="bopshop">
   <div id="player">
    <video id="film" playsinline controls preload="none" data-poster="media/first.jpg" ${attr(['收银员正在打碟，展台实拍与游戏画面','Bop Shop trailer, live play and in-game footage'])} src="media/trailer.mp4"></video>
   </div>
   <div class="film-line">
    <span class="time-tag">PV &nbsp; 00:28</span>
    <button id="clean" aria-pressed="false" ${attr(['隐藏或显示文字','Hide or show text'])}><svg viewBox="0 0 26 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M1 10Q13-6 25 10Q13 26 1 10Z"/><circle cx="13" cy="10" r="3.4"/><path d="M3 1l20 18" class="strike"/></svg></button>
    <button id="to-story">${dual(['往下读','Read on'])} ↓</button>
   </div>
  </section>
  <section id="research" class="scene">
   <header class="project-mast">
    <h1 class="display">${dual(title)}</h1>
    <p class="prose">${dual(research.subtitle)}</p>
   </header>
   <small class="eyebrow">${dual(['调研','Research'])}</small>
   <div class="artist columns">
    <div>
     <h3>${dual(research.artist)}</h3>
     <p class="prose">${dual(research.bio)}</p>
     <h3>${dual(research.barcoder)}</h3>
     <p class="prose">${dual(research.signal)}</p>
    </div>
    ${photo('bop-res-barcoder',['和田永演奏条码琴','Ei Wada playing the Barcoder'])}
   </div>
   <div class="instruments">${instruments}</div>
   <div class="misuse columns">
    <div><h3>${dual(research.misuse)}</h3>${notesGrid(research.principles,'principles',step)}</div>
    <div class="calculator">${photo('bop-res-calc',['在 AR-7778 上弹歌','Playing a tune on the AR-7778'])}
     <h3>${dual(research.calculator)}</h3><p>${dual(research.keypad)}</p>
    </div>
   </div>
  </section>
  <section id="design" class="scene">
   ${headLine('design')}
   <div class="jam">
    <div class="jam-frames">
     ${photo('bop-ref-jam1',['扫描条纹衬衫','Scanning striped shirts'])}
     ${photo('bop-ref-jam2',['扫描放射条纹','Scanning a radial pattern'])}
    </div>
    <div><h3><a href="${design.inspiration}" ${external}>${arrow('Barcoders Jamming')}</a></h3>
     <p class="prose">${dual(design.turn)}</p></div>
   </div>
   <h3 class="group-title">${dual(['参考游戏','Reference Games'])}</h3>
   <div class="game-grid">${gameCards}</div>
  </section>
  <section id="sound" class="scene">
   ${headLine('sound')}
   <div class="sound-layout columns">
    <div><p class="feel-lead">${dual(music.lead)}</p>
     <div class="tracks">${tracks}</div>
    </div>
    ${notesGrid(music.pillars,'sound-notes')}
   </div>
  </section>
  <section id="references" class="scene reference-section">
   <div class="section-header">${headLine('references')}<span class="machine">PureRef</span></div>
   <p class="ref-intro prose">${dual(visualIntro)}</p>
   <div class="reference-grid">${motionFrames}</div>
  </section>
  <section id="story" class="scene">
   ${headLine('story')}
   <div class="mechanics columns">
    <div class="prose">${paragraphs(intro)}</div>
    ${photo('bop-mech-booth',['左手转箱，右手扫码','Left hand spinning the box, right hand scanning'])}
   </div>
   <h3 class="group-title">${dual(['三步核心循环','Core Gameplay Loop'])}</h3>
   <div class="loop-grid">${loopGrid}</div>
   <div class="signs">
    <div><h3>${dual(['六枚贴纸','6 Signs'])}</h3>
     <p>${dual(['六个条码分在箱侧、纸袋和箱顶。扫不同的位置，手上就多了转箱、伸手和朝下瞄准这三个动作。','Placing six barcodes across the box sides, bag and lid turns scanning into turning, reaching and aiming down.'])}</p>
    </div>
    ${signs}
   </div>
  </section>
  <section id="scanner" class="scene process">
   <div class="process-heading">${headLine('scanner')}<span class="machine">NLS-OY10 plus</span></div>
   <p class="hardware-intro prose">${dual(['展台用的是一把普通的新大陆扫码枪。我没拆机，接上 USB 改了四项设置。','I reconfigured four settings on a stock Newland scanner over USB without modifying the hardware.'])}</p>
   ${notesGrid(hardware,'hardware')}
   <div class="process-text">
    <div class="diagram" role="group" ${attr(['展台漏扫回放','Replaying missed scans from the booth'])}>
     <div class="scan-choice">
      <p class="annotation"><span class="js">${dual(['选一张贴纸，对比两条识别路径。','Pick a sticker to compare both decode paths.'])}</span><noscript>展台实拍的两种识别路径</noscript></p>
      <div class="pick-label" role="group" ${attr(['切换贴纸','Choose a sticker'])}>${scannerTabs}</div>
     </div>
     <div id="scan-result" aria-live="polite" aria-atomic="true">${sample(stickers[0],0)}</div>
     ${stickers.map((item,i)=>`<template data-sample="${item[0]}">${sample(item,i)}</template>`).join('')}
    </div>
    <div class="scan-notes">${notes(scanNotes,1,passResults)}</div>
   </div>
  </section>
  <section id="levels" class="split-screen">
   <div class="plate"><img draggable="false" src="media/pair.jpg" width="1920" height="1080" loading="lazy" alt=""></div>
   <div class="levels-copy">
    ${headLine('levels')}
    <div class="shift-head columns">
     <h3>${dual(['展台节奏与体感难度','Exhibition pacing and difficulty'])}</h3>
     <p class="prose">${dual(levels.intro)}</p>
    </div>
    ${difficultyChart()}
    <h3 class="group-title">${dual(['正班的前五章','Main Shift breakdown'])}</h3>
    <div class="shift-grid">${shiftCards}</div>
    <div class="trick columns">
     <div><small class="eyebrow">${dual(['假转箱','Deception'])}</small>
      <h3>${dual(['从一个 bug 到扫码枪独有的玩法','From bug to scanner-only mechanic'])}</h3>
      <div class="prose">${paragraphs(levels.trick)}</div></div>
     <div class="deception">${feints}</div>
    </div>
    <div class="feel">
     <h3>${dual(['物理输入的手感','Physical Input Feel'])}</h3>
     <div class="prose">${paragraphs(feel)}</div>
    </div>
   </div>
  </section>
  <section id="iteration" class="scene">
   ${headLine('iteration')}
   ${milestones}
  </section>
  <section id="stickers" class="scene print-gallery">
   <div class="section-header">${headLine('stickers')}<span class="machine">A4 Print</span></div>
   <div class="evolution-grid">${evolutionCards}</div>
   <div class="box-archive columns">
    <div>
     <small class="eyebrow">${dual(boxArchive.eyebrow)}</small>
     <h3>${dual(boxArchive.title)}</h3>
     <div class="prose">${paragraphs(boxArchive.body)}</div>
     <div class="archive-files">${archiveLinks(boxArchive.files)}</div>
    </div>
    <figure>
     <div class="plate archive-plate">${photo('box-transfer',['白墨水晶贴印稿','BOPSHOP white UV transfer sheet'])}</div>
     <figcaption>${dual(boxArchive.caption)}</figcaption>
    </figure>
   </div>
  </section>
  <section id="display" class="scene">
   ${headLine('display')}
   <div class="display-grid">${display.shots.map((label,i)=>photo('bop-disp-'+(i+1),label)).join('\n')}</div>
   <div class="recognition">
    <div><h3>${dual(['参展与获奖','Exhibition &amp; Recognition'])}</h3>${paragraphs(display.awards)}</div>
    <div><h3>${dual(['独立开发','Solo Project'])}</h3><p>${dual(display.scope)}</p></div>
   </div>
  </section>
  ${closing(0)}
 </article>
 <article id="case-puc" class="case" hidden>
  <section id="por-una-cabeza" class="puc-intro">
   <small class="eyebrow">${dual(puc.eyebrow)}</small>
   <h1 class="display">${dual(puc.title)}</h1>
   <div class="columns">${puc.intro.map(line=>`<p class="prose">${dual(line)}</p>`).join('\n')}</div>
  </section>
  <section id="puc-posters">
   <div class="puc-posters-grid">${puc.posters.map(([file,label])=>photo(file,label)).join('\n')}</div>
  </section>
  <section id="puc-scene" class="split-screen puc-scene">
   <div class="plate">${photo('puc-desk',scene.caption)}</div>
   <div class="feel">
    <div><small class="eyebrow">${dual(scene.eyebrow)}</small>
     <p class="feel-lead">${dual(scene.lead)}</p></div>
    <div class="prose">${paragraphs(scene.body)}</div>
   </div>
  </section>
  <section id="puc-stream" class="scene process">
   <div class="process-heading"><h2 class="display">${dual(stream.title)}</h2><span class="machine">ESP32-S3</span></div>
   <div class="process-text">
    <div class="diagram">
     ${streamFlow}
     <div class="puc-calls">
      <p class="annotation">${dual(stream.annotation)}</p>
      <div class="tracks">${calls}</div>
     </div>
    </div>
    <div class="scan-notes">${notes(stream.notes,0,streamMetrics)}</div>
   </div>
  </section>
  <section id="puc-pcb" class="scene print-gallery">
   <div class="section-header"><h2 class="display">${dual(pcb.title)}</h2><span class="machine">100 × 75 mm</span></div>
   <div class="origin columns">
    <h3>${dual(pcb.origin)}</h3>
    <div class="prose">${paragraphs(pcb.body)}</div>
   </div>
   <div class="puc-board-grid">${pcb.images.map(([file,label])=>photo(file,label)).join('\n')}</div>
   <div class="box-archive columns">
    <div>
     <small class="eyebrow">${dual(pcb.archive.eyebrow)}</small>
     <h3>${dual(pcb.archive.title)}</h3>
     <div class="prose">${paragraphs(pcb.archive.body)}</div>
     <div class="archive-files">${archiveLinks(pcb.archive.files)}</div>
    </div>
    <div class="plate puc-assembly-plate">${photo('puc-pcb-assembly',['载板元件装配位置','Component placement on the board'])}</div>
   </div>
  </section>
  <section id="puc-tools" class="scene">
   <h2 class="display">${dual(puc.tools.title)}</h2>
   ${iterations(puc.tools.iterations)}
  </section>
  ${closing(1)}
 </article>
</div>
</main>
</body>
</html>`);
