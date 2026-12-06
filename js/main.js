import * as THREE from 'three';
import { createPost } from './post.js';
import { buildWorld, BOUNDS } from './world.js';

const $ = (s) => document.querySelector(s);
const canvas = $('#stage');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- content comes from the HTML ---------- */
const entries = [...document.querySelectorAll('#codex article')].map((el) => ({
  id: el.dataset.id, kicker: el.dataset.kicker, title: el.dataset.title, short: el.dataset.short, el,
}));

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  if (!renderer.capabilities.isWebGL2) throw new Error('WebGL2 required');
} catch (e) {
  console.warn('WebGL unavailable, showing the plain page.', e);
}
if (renderer) boot().catch((e) => { console.error(e); document.body.classList.remove('game'); });

async function boot() {
  document.body.classList.add('game');
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x2a2550, 0.016);
  const camera = new THREE.PerspectiveCamera(30, 1, 1, 220);

  const petTex = await new THREE.TextureLoader().loadAsync('assets/pet.png');
  petTex.magFilter = petTex.minFilter = THREE.NearestFilter; petTex.generateMipmaps = false;
  petTex.colorSpace = THREE.SRGBColorSpace; petTex.repeat.set(1 / 8, 1 / 9);

  const world = buildWorld(scene, petTex);
  const stations = world.stations;
  stations.forEach((s) => Object.assign(s, entries.find((e) => e.id === s.id)));
  const post = createPost(renderer, camera);

  /* ---------- the traveller ---------- */
  const ROWS = { idle: [0, [1680, 660, 660, 840, 840, 1920]], right: [1, [120, 120, 120, 120, 120, 120, 120, 220]], left: [2, [120, 120, 120, 120, 120, 120, 120, 220]], wave: [3, [140, 140, 140, 280]], jump: [4, [140, 140, 140, 140, 280]], front: [7, [120, 120, 120, 120, 120, 220]] };
  const pet = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.625), new THREE.MeshLambertMaterial({ map: petTex, alphaTest: 0.5, emissive: 0xffffff, emissiveMap: petTex, emissiveIntensity: 0.3 }));
  pet.castShadow = true;
  pet.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: petTex, alphaTest: 0.5 });
  scene.add(pet);
  const blob = new THREE.Mesh(new THREE.CircleGeometry(0.42, 16), new THREE.MeshBasicMaterial({ color: 0x05060f, transparent: true, opacity: 0.4, depthWrite: false }));
  blob.rotation.x = -Math.PI / 2; blob.scale.y = 0.5; scene.add(blob);

  const pos = new THREE.Vector3(-16.2, 0, 2.0);
  let anim = 'idle', frame = 0, frameT = 0, facing = 'right', waveUntil = 0;
  let target = null, pending = null;   // walk target; landmark to open on arrival
  const keys = new Set();
  let started = false, intro = 0, time = 0;

  function setAnim(name) { if (anim !== name) { anim = name; frame = 0; frameT = 0; } }
  function stepAnim(dt) {
    const [row, durs] = ROWS[anim];
    frameT += dt * 1000;
    while (frameT > durs[frame]) { frameT -= durs[frame]; frame = (frame + 1) % durs.length; }
    petTex.offset.set(frame / 8, 1 - (row + 1) / 9);
  }

  /* ---------- UI ---------- */
  const panel = $('#panel'), journal = $('#journal'), prompt = $('#prompt'), hint = $('#hint');
  let openIndex = -1, focusStation = null, lastFocus = null;
  const isModal = () => !panel.hidden || !journal.hidden;

  function banner(text, ms = 2600) {
    $('#banner-text').textContent = text; $('#banner').classList.add('show');
    clearTimeout(banner.t); banner.t = setTimeout(() => $('#banner').classList.remove('show'), ms);
  }
  function refreshProgress() {
    const n = stations.filter((s) => s.visited).length;
    $('#progress').textContent = `${n}/${stations.length}`;
    $('#journal-list').replaceChildren(...stations.map((s) => {
      const li = document.createElement('li'), b = document.createElement('button');
      b.type = 'button'; b.className = s.visited ? 'seen' : '';
      b.innerHTML = '<i></i><span></span><small></small>';
      b.children[1].textContent = s.short; b.children[2].textContent = s.kicker;
      b.onclick = () => { journal.hidden = true; travel(s.index); };
      li.append(b); return li;
    }));
  }
  function openPanel(i) {
    const s = stations[i]; openIndex = i;
    const first = !s.visited; s.visited = true;
    s.marker.material.color.set(0x8fa6ff).multiplyScalar(1.3);
    $('#panel-kicker').textContent = s.kicker; $('#panel-title').textContent = s.title;
    const body = $('#panel-body'); body.replaceChildren(...[...s.el.children].map((c) => c.cloneNode(true))); body.scrollTop = 0;
    const p = stations[(i + stations.length - 1) % stations.length], n = stations[(i + 1) % stations.length];
    $('#prev span').textContent = p.short; $('#next span').textContent = n.short;
    $('#panel-count').textContent = `${i + 1} / ${stations.length}`;
    if (panel.hidden) { lastFocus = document.activeElement; panel.hidden = false; panel.querySelector('.close').focus({ preventScroll: true }); }
    setAnim('wave'); waveUntil = time + 1.6; hint.classList.add('fade');
    refreshProgress();
    if (first && stations.every((x) => x.visited)) setTimeout(() => banner('Journey Complete', 3600), 400);
  }
  function closeAll() {
    if (!isModal()) return;
    panel.hidden = journal.hidden = true; openIndex = -1;
    lastFocus?.focus?.({ preventScroll: true });
  }
  /** walk to a landmark, then open it (or open at once if already there) */
  function travel(i) {
    const s = stations[i];
    if (pos.distanceTo(s.stand) < 0.3) { target = pending = null; openPanel(i); return; }
    target = s.stand.clone(); pending = s;
    if (!panel.hidden) openPanel(i); // paging inside the panel: swap content now, the pet catches up
  }
  $('#prev').onclick = () => travel((openIndex + stations.length - 1) % stations.length);
  $('#next').onclick = () => travel((openIndex + 1) % stations.length);
  $('#journal-btn').onclick = () => { lastFocus = $('#journal-btn'); journal.hidden = false; journal.querySelector('.close').focus(); };
  prompt.onclick = () => focusStation && travel(focusStation.index);
  document.querySelectorAll('.overlay').forEach((o) => o.addEventListener('pointerdown', (e) => { if (e.target === o || e.target.closest('[data-close]')) closeAll(); }));
  document.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', closeAll));

  function start() {
    if (started) return; started = true;
    $('#title').classList.add('gone'); document.body.classList.add('started');
    setTimeout(() => banner('The Twilight Road', 3200), 900);
  }
  $('#start').onclick = start;
  $('#skip').onclick = () => {
    document.body.classList.remove('game');
    if (!$('.back-to-game')) { const b = document.createElement('button'); b.className = 'hud-btn back-to-game'; b.textContent = '◂ Back to the journey'; b.onclick = () => { document.body.classList.add('game'); scrollTo(0, 0); resize(); }; document.body.append(b); }
  };

  /* ---------- input ---------- */
  const MOVE = { KeyW: [0, -1], ArrowUp: [0, -1], KeyS: [0, 1], ArrowDown: [0, 1], KeyA: [-1, 0], ArrowLeft: [-1, 0], KeyD: [1, 0], ArrowRight: [1, 0] };
  addEventListener('keydown', (e) => {
    if (!document.body.classList.contains('game') || e.metaKey || e.ctrlKey || e.altKey) return;
    if (!started) { if (e.code === 'Enter' || e.code === 'Space') { e.preventDefault(); start(); } return; }
    if (e.code === 'Escape') { closeAll(); return; }
    if (!panel.hidden) {
      if (e.code === 'ArrowLeft') $('#prev').click(); else if (e.code === 'ArrowRight') $('#next').click();
      return;
    }
    if (!journal.hidden) return;
    if (MOVE[e.code]) { keys.add(e.code); e.preventDefault(); }
    else if (e.code === 'KeyE' || ((e.code === 'Enter' || e.code === 'Space') && e.target === document.body)) { if (focusStation) { e.preventDefault(); travel(focusStation.index); } }
    else if (e.code === 'KeyJ' || e.code === 'KeyM') $('#journal-btn').click();
  });
  addEventListener('keyup', (e) => keys.delete(e.code));
  addEventListener('blur', () => keys.clear());

  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hitPt = new THREE.Vector3();
  let dragging = false, hoverStation = null;
  function castAt(e) {
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const h = ray.intersectObjects(world.hits, false)[0];
    return { station: h ? stations[h.object.userData.index] : null, point: ray.ray.intersectPlane(ground, hitPt) };
  }
  function walkTo(p) {
    target = new THREE.Vector3(THREE.MathUtils.clamp(p.x, BOUNDS.x0, BOUNDS.x1), 0, THREE.MathUtils.clamp(p.z, BOUNDS.z0, BOUNDS.z1)); pending = null;
  }
  canvas.addEventListener('pointerdown', (e) => {
    if (!started || isModal() || e.button !== 0) return;
    const c = castAt(e);
    if (c.station) { travel(c.station.index); return; }
    if (c.point) { walkTo(c.point); dragging = true; canvas.setPointerCapture(e.pointerId); }
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!started || isModal()) return;
    const c = castAt(e);
    if (dragging && c.point) walkTo(c.point);
    hoverStation = e.pointerType === 'mouse' ? c.station : null;
    canvas.style.cursor = hoverStation ? 'pointer' : '';
  });
  const endDrag = () => { dragging = false; };
  canvas.addEventListener('pointerup', endDrag); canvas.addEventListener('pointercancel', endDrag);
  canvas.addEventListener('pointerleave', () => { hoverStation = null; });

  /* ---------- sizing ---------- */
  let dpr = 1, quality = 1, slow = 0;   // quality drops a step if frames stay slow
  function resize() {
    const w = innerWidth, h = innerHeight;
    dpr = Math.max(1, Math.min(devicePixelRatio || 1, w * h > 1600 * 1000 ? 1.25 : 1.75) * quality);
    renderer.setPixelRatio(dpr); renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w / h < 1 ? 44 : 30;          // portrait phones: widen so landmarks still fit
    camera.updateProjectionMatrix();
    post.setSize(w, h, dpr);
    world.motes.material.uniforms.scale.value = (h * dpr) / 30;
  }
  addEventListener('resize', resize); resize();

  /* ---------- loop ---------- */
  const camPos = new THREE.Vector3(pos.x, 6.4, 16), look = new THREE.Vector3(pos.x, 1.4, 0), v = new THREE.Vector3();
  let camX = pos.x;
  const clock = new THREE.Clock();

  function update(dt) {
    time += dt;
    if (started) intro = Math.min(1, intro + dt / 2.6);
    const ease = intro * intro * (3 - 2 * intro);

    // movement
    let mx = 0, mz = 0;
    if (started && !isModal()) for (const k of keys) { mx += MOVE[k][0]; mz += MOVE[k][1]; }
    if (mx || mz) { target = pending = null; }
    else if (target) {
      v.subVectors(target, pos);
      if (v.length() < 0.08) { pos.copy(target); target = null; if (pending) { const s = pending; pending = null; if (panel.hidden) openPanel(s.index); else { setAnim('wave'); waveUntil = time + 1.2; } } }
      else { mx = v.x; mz = v.z; }
    }
    if (mx || mz) {
      const len = Math.hypot(mx, mz), sp = 5.2 * dt;
      pos.x = THREE.MathUtils.clamp(pos.x + (mx / len) * Math.min(sp, target ? v.length() : sp), BOUNDS.x0, BOUNDS.x1);
      pos.z = THREE.MathUtils.clamp(pos.z + (mz / len) * Math.min(sp, target ? v.length() : sp) * 0.8, BOUNDS.z0, BOUNDS.z1);
      if (Math.abs(mx) > Math.abs(mz) * 0.45) { facing = mx > 0 ? 'right' : 'left'; setAnim(facing); } else setAnim(mz > 0 ? 'front' : facing);
      hint.classList.add('fade');
    } else if (anim !== 'wave' || time > waveUntil) setAnim('idle');
    stepAnim(dt);
    pet.position.set(pos.x, 0.8125 - 0.06, pos.z);
    blob.position.set(pos.x, 0.02, pos.z + 0.02);

    // nearest landmark → prompt
    let near = null, best = 2.3;
    for (const s of stations) { const d = Math.abs(s.x + 0.3 - pos.x); if (d < best) { best = d; near = s; } }
    focusStation = hoverStation || near;

    // camera: fixed stage angle, follows along the road
    const follow = openIndex >= 0 ? stations[openIndex].x + 0.3 : pos.x;
    camX += (THREE.MathUtils.clamp(follow, -19.5, 28.5) - camX) * Math.min(1, dt * 3.2);
    const sway = reduceMotion ? 0 : Math.sin(time * 0.35) * 0.12;
    const portrait = camera.aspect < 1;
    camPos.set(camX + sway, 6.4 + (1 - ease) * 5, (portrait ? 19 : 16) + pos.z * 0.22 + (1 - ease) * 11);
    look.set(camX, 1.5 + (1 - ease) * 2.2, 0);
    camera.position.copy(camPos); camera.lookAt(look);
    world.sun.position.set(camX - 7, 15, 9); world.sun.target.position.set(camX, 0, -1);

    // focus stays on the traveller; everything else falls out of focus
    post.uniforms.focus.value = v.copy(pet.position).applyMatrix4(camera.matrixWorldInverse).z * -1;
    post.uniforms.extraBlur.value = Math.max((1 - ease) * 0.85, isModal() ? 0.4 : 0);
    post.uniforms.fade.value = Math.min(1, time / 1.2);

    for (const f of world.updaters) f(time, dt);

    // prompt bubble
    const showPrompt = started && intro > 0.9 && !isModal() && focusStation;
    prompt.hidden = !showPrompt;
    if (showPrompt) {
      $('#prompt-name').textContent = focusStation.short; prompt.classList.toggle('seen', focusStation.visited);
      v.set(focusStation.x + 0.1, focusStation.top + 1.0, -1).project(camera);
      const x = THREE.MathUtils.clamp((v.x * 0.5 + 0.5) * innerWidth, 90, innerWidth - 90), y = Math.max(96, (-v.y * 0.5 + 0.5) * innerHeight);
      prompt.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    }
  }

  function tick() {
    const raw = clock.getDelta(), dt = Math.min(raw, 0.1);
    if (document.body.classList.contains('game')) {
      update(dt); post.render(scene, time);
      // sustained slow frames on a visible page: trade resolution for smoothness, down to 1x
      slow = raw > 0.03 && raw < 0.2 && !document.hidden ? slow + 1 : Math.max(0, slow - 2);
      if (slow > 90 && quality > 0.6) { quality -= 0.2; slow = 0; resize(); }
    }
    requestAnimationFrame(tick);
  }
  refreshProgress();
  window.__portfolio = { stations, pos, travel, start, renderer, post, scene }; // handy for debugging from the console
  tick();
}
