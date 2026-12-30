// The 3D model behind the homepage story and the page headers.
// 36 solid floors: stacked as AcePro's chevron, then rebuilt as twelve strategy towers. One floor = one year.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const F = 0.34, GAP = 0.03, CELL = 1.46, BASE = -0.12, R2 = Math.SQRT1_2;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = x => { x = clamp(x); return x * x * x * (x * (6 * x - 15) + 10); };
const outBack = x => { x = clamp(x); return 1 - Math.pow(1 - x, 4); };
const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;

const CELLS = {
  pms: { u: 4.35, cols: 2, at: { 'wealth-builder': [0, 0], 'emerging-businesses': [1, 0], galaxy: [0, 1], c3b: [1, 1], 'large-cap': [0, 2], 'midcap-small-cap': [1, 2] } },
  equity: { u: -0.55, cols: 1, at: { 'fof-high-growth-equity': [0, 0], 'fof-dynamic-equity': [0, 1], 'fof-core-equity': [0, 2] } },
  debt: { u: -4.85, cols: 1, at: { 'fof-long-term-debt': [0, 0], 'fof-medium-term-debt': [0, 1], 'fof-short-term-debt': [0, 2] } },
};
const center = g => new THREE.Vector3(CELLS[g].u * R2, 0, -CELLS[g].u * R2);

// Camera poses. W/H = half-extent of what must fit; aw/ah = share of the screen it may use; sx/sy = shift.
const pose = (x, y, z, W, H, az, el, aw, ah, sx, sy) => ({ x, y, z, W, H, az, el, aw, ah, sx, sy });
const P = {
  peak: pose(0.2, 0.75, 0.2, 4.55, 2.4, 45, 24, .53, .80, .222, .035),
  city: pose(0.15, 0.5, 0.15, 7.1, 2.7, 45, 29, .94, .60, 0, -.15),
  pms: (c => pose(c.x, .82, c.z, 3.1, 2.15, 37, 24, .52, .80, .205, -.01))(center('pms')),
  equity: (c => pose(c.x, .62, c.z, 2.7, 1.8, 50, 21, .50, .78, .205, 0))(center('equity')),
  debt: (c => pose(c.x, .55, c.z, 2.7, 1.8, 57, 23, .50, .78, .205, 0))(center('debt')),
  vault: pose(0, .82, 0, 2.3, 1.75, 40, 15, .50, .82, .205, .0),
  vaultHead: pose(0, .82, 0, 2.3, 1.75, 40, 15, .50, .70, .205, -.075),
  fof: pose(-2.7 * R2, .55, 2.7 * R2, 4.55, 2.1, 45, 25, .505, .86, .238, -.02),
  citySmall: pose(0.3, 0.3, 0.3, 6.9, 3.3, 24, 36, .94, .5, 0, 0),
  frame: pose(0, .85, 0, 2.2, 1.6, 40, 18, .5, .84, .22, 0),
};
const STORY = ['peak', 'city', 'pms', 'equity', 'debt', 'vault'];
const HEAD = { peak: ['peak', 0], pms: ['pms', 1], fof: ['fof', 1], vault: ['vaultHead', 5], frame: ['frame', 1] };

function boot(root) {
  const canvas = root.querySelector('canvas'), mode = root.dataset.scene, story = mode === 'story';
  const data = JSON.parse(document.getElementById('scenedata').textContent);
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); }
  catch { root.classList.add('no-gl'); return; }
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(20, 1, .5, 200);
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture;
  scene.environmentIntensity = .62;
  const sun = new THREE.DirectionalLight(0xffffff, 2.5);
  sun.position.set(-5, 11, 5.5); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 34 });
  sun.shadow.radius = 5; sun.shadow.bias = -.0004; sun.shadow.normalBias = .02;
  const rim = new THREE.DirectionalLight(0x8fb0ff, .9); rim.position.set(7, 4, -6);
  scene.add(sun, rim);

  const std = (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: .42, metalness: 0, clearcoat: .55, clearcoatRoughness: .28, ...o });
  const mats = { pms: std(0x17358f), equity: std(0xf4f7ff), debt: std(0x8a91a3) };
  const steel = std(0x7d8db8, { metalness: .5, roughness: .3 }), plate = std(0xffffff, { roughness: .6 });
  const glass = new THREE.MeshPhysicalMaterial({ color: 0x9db9ff, roughness: .06, metalness: 0, transparent: true, opacity: .26, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide });

  // Ground: soft shadow plus a drafting grid that fades out
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.ShadowMaterial({ opacity: .2, color: 0x0b1f5c }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = BASE; ground.receiveShadow = true;
  const gridU = { c: { value: new THREE.Color(0x203f99) }, a: { value: .2 }, o: { value: new THREE.Vector2() } };
  const grid = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: gridU,
    vertexShader: 'varying vec2 p;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xz;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: `varying vec2 p;uniform vec3 c;uniform float a;uniform vec2 o;
      float g(vec2 q,float w){vec2 f=abs(fract(q-.5)-.5)/fwidth(q);return 1.-min(min(f.x,f.y)/w,1.);}
      void main(){float l=max(g(p/1.46,1.)*.55,g(p/7.3,1.3));float d=length(p-o);gl_FragColor=vec4(c,l*a*smoothstep(13.,3.,d));}` }));
  grid.rotation.x = -Math.PI / 2; grid.position.y = BASE - .004;
  scene.add(ground, grid);

  // ---- targets ----
  const slabG = new RoundedBoxGeometry(1, F - GAP, 1, 3, .035), halfG = new RoundedBoxGeometry(1, F / 2 - GAP, 1, 3, .03);
  const towers = {}, slabs = [];
  const wanted = { pms: [], equity: [], debt: [] };
  data.forEach(s => {
    const cl = CELLS[s.g], c = center(s.g), [cx, cz] = cl.at[s.id];
    const at = new THREE.Vector3(c.x + (cx - (cl.cols - 1) / 2) * CELL, 0, c.z + (cz - 1) * CELL);
    const n = Math.ceil(s.solid), t = towers[s.id] = { ...s, at, n, lift: 0, want: 0, top: (s.solid + s.glass + (s.open ? 1 : 0)) * F, parts: [] };
    for (let k = 0; k < n; k++) wanted[s.g].push({ t, k, half: s.solid < 1, y: s.solid < 1 ? F / 4 : k * F + F / 2 });
  });
  // the chevron: apex at the back, two arms stepping down towards the viewer
  const peak = { pms: [], equity: [], debt: [] };
  const col = (x, z, h) => { for (let k = 0; k < h; k++) { const g = h === 1 || (h === 2 && k === 0) || (h === 6 && k === 0) ? 'debt' : k === h - 1 ? 'equity' : 'pms'; peak[g].push(new THREE.Vector3((x - 1.55) * 1.03, BASE + k * F + F / 2, (z - 1.55) * 1.03)); } };
  col(0, 0, 6); for (let i = 1; i < 6; i++) { col(i, 0, 6 - i); col(0, i, 6 - i); }

  Object.keys(wanted).forEach(g => {
    const from = peak[g].sort((a, b) => b.y - a.y), to = wanted[g].sort((a, b) => a.k - b.k || a.t.at.x - b.t.at.x);
    to.forEach((w, i) => {
      const m = new THREE.Mesh(w.half ? halfG : slabG, mats[g]); m.castShadow = m.receiveShadow = true;
      m.userData = { ...w, g, a: from[i], b: new THREE.Vector3(w.t.at.x, w.y, w.t.at.z), delay: (i / to.length) * .42, drop: 0, id: w.t.id };
      scene.add(m); slabs.push(m);
    });
  });
  slabs.forEach(m => { const a = m.userData.a; m.userData.drop = .05 + (a.y - BASE) * .32 + (a.x + a.z + 4) * .05; });

  // ---- glass floors, open frames, chevrons on the roofs, platforms ----
  const glassG = new RoundedBoxGeometry(.97, F - GAP, .97, 2, .03);
  const chev = new THREE.Shape([[-.3, -.3], [.32, -.3], [.32, -.08], [-.08, -.08], [-.08, .32], [-.3, .32]].map(p => new THREE.Vector2(p[0], -p[1])));
  const chevG = new THREE.ExtrudeGeometry(chev, { depth: .025, bevelEnabled: false }); chevG.rotateX(-Math.PI / 2);
  const chevM = { pms: std(0xffffff), equity: std(0x17358f), debt: std(0xffffff) };
  const bar = (x, y, z, sx, sy, sz) => { const b = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), steel); b.position.set(x, y, z); b.castShadow = true; return b; };
  const frameBox = (w, h, th = .028) => { const g = new THREE.Group(), r = w / 2 - th / 2; for (const a of [-r, r]) for (const b of [-r, r]) g.add(bar(a, h / 2, b, th, h, th)); for (const a of [-r, r]) g.add(bar(0, h, a, w, th, th), bar(a, h, 0, th, th, w)); return g; };
  Object.values(towers).forEach(t => {
    const base = t.solid * F;
    for (let k = 0; k < t.glass; k++) { const m = new THREE.Mesh(glassG, glass); m.position.y = base + k * F + F / 2; t.parts.push([m, m.position.y, k]); }
    if (t.open) { const f = frameBox(.96, F); f.position.y = base; t.parts.push([f, base, 0]); }
    const c = new THREE.Mesh(chevG, chevM[t.g]); c.position.y = base - GAP / 2; t.parts.push([c, c.position.y, -1]);
    t.group = new THREE.Group(); t.group.position.copy(t.at); t.parts.forEach(p => t.group.add(p[0])); scene.add(t.group);
  });
  const pads = Object.keys(CELLS).map(g => { const c = center(g), w = CELLS[g].cols; const m = new THREE.Mesh(new RoundedBoxGeometry(w * CELL + .25, .12, 3 * CELL + .25, 2, .05), plate); m.position.set(c.x, -.063, c.z); m.receiveShadow = m.castShadow = true; m.userData.g = g; scene.add(m); return m; });

  // ---- the case ----
  const vault = new THREE.Group(), plinth = new THREE.Group(), lid = new THREE.Group();
  const pb = new THREE.Mesh(new RoundedBoxGeometry(2.3, .42, 2.3, 3, .05), plate); pb.position.y = BASE + .21; pb.castShadow = pb.receiveShadow = true; plinth.add(pb);
  const label = () => {
    const c = document.createElement('canvas'); c.width = 1024; c.height = 160; const x = c.getContext('2d');
    x.fillStyle = '#203f99'; x.font = '600 84px "Instrument Sans",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('Held in your name', 512, 84);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  const tagM = new THREE.MeshBasicMaterial({ transparent: true, map: label(), toneMapped: false });
  document.fonts?.load('600 84px "Instrument Sans"').then(() => { tagM.map = label(); tagM.needsUpdate = true; kick(); }).catch(() => {});
  for (const s of [0, 1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.9, .297), tagM); m.position.set(s ? 1.153 : 0, BASE + .21, s ? 0 : 1.153); m.rotation.y = s ? Math.PI / 2 : 0; plinth.add(m); }
  const H = 2.05, pane = new THREE.Mesh(new RoundedBoxGeometry(1.8, H, 1.8, 2, .03), glass.clone()); pane.material.opacity = .15; pane.position.y = H / 2; lid.add(pane, frameBox(1.82, H, .035));
  vault.add(plinth, lid); scene.add(vault);
  const TOP = BASE + .42; // plinth top

  // ---- open frame alone (AIF) ----
  const scaffold = new THREE.Group();
  if (mode === 'frame') { const p = new THREE.Mesh(new RoundedBoxGeometry(1.9, .16, 1.9, 2, .05), plate); p.position.y = BASE + .08; p.receiveShadow = p.castShadow = true; scaffold.add(p); for (let k = 0; k < 5; k++) { const f = frameBox(1.15, F * .98); f.position.y = BASE + .16 + k * F; scaffold.add(f); } const s = new THREE.Mesh(new RoundedBoxGeometry(1.1, F - GAP, 1.1, 3, .035), mats.pms); s.position.y = BASE + .16 + F / 2; s.castShadow = true; scaffold.add(s); scene.add(scaffold); }

  // ---- state ----
  const only = mode === 'pms' ? ['pms'] : mode === 'fof' ? ['equity', 'debt'] : null;
  let t = story ? 0 : HEAD[mode][1], T = t, intro = 0, mx = 0, my = 0, cx = 0, cy = 0, W = 0, HH = 0, raf = 0, last = 0, visible = true, hover = null, clock = 0;
  const chaps = story ? [...root.querySelectorAll('.chap')] : [], labels = [...root.querySelectorAll('[data-at]')], rail = [...root.querySelectorAll('.rail a')];
  const dark = root.querySelector('.cv-dark'), c1 = new THREE.Color(0x203f99), c2 = new THREE.Color(0x7f9df0);

  const size = () => {
    const r = canvas.parentElement.getBoundingClientRect(); W = r.width; HH = r.height;
    renderer.setPixelRatio(Math.max(1.5, Math.min(devicePixelRatio || 1, W < 700 ? 2 : 1.75))); renderer.setSize(W, HH, false); measure(); kick();
  };
  let tops = [], free = [];
  const measure = () => { if (story) { const y = scrollY; tops = chaps.map(c => c.getBoundingClientRect().top + y); free = chaps.map(c => c.querySelector('.wrap').firstElementChild.offsetTop); read(); } };
  const read = () => { if (!story) return; const y = scrollY, vh = innerHeight; let i = 0; while (i < tops.length - 1 && y >= tops[i + 1]) i++; T = i < tops.length - 1 ? i + clamp((y - (tops[i + 1] - vh)) / vh) : i; if (reduce) T = Math.round(T); };

  const getPose = v => {
    const small = W < 900; let a, b, f = 0, ia = 0, ib = 0;
    const at = i => small && STORY[i] === 'city' ? P.citySmall : P[STORY[i]];
    if (story) { const i = Math.min(STORY.length - 1, Math.floor(v)); ia = i; ib = Math.min(STORY.length - 1, i + 1); a = at(ia); b = at(ib); f = ease(v - i); } else a = b = P[HEAD[mode][0]];
    // on phones the model fits the gap between the header and the text of that chapter
    const gap = i => { const lo = 78, hi = Math.max(lo + HH * .2, (free[i] || HH * .45) - 6); return { h: (hi - lo) / HH, c: .5 - (hi + lo) / 2 / HH }; };
    const fit = (p, i) => { const tan = Math.tan(cam.fov * Math.PI / 360), as = W / HH, aw = small ? (story ? .94 : .9) : p.aw, ah = small ? (story ? gap(i).h * [.98, .74, .84, .84, .84, .64][i] : .8) : p.ah; return Math.max(p.H / (tan * ah), p.W / (tan * as * aw)); };
    const o = {}; for (const k of ['x', 'y', 'z', 'az', 'el']) o[k] = lerp(a[k], b[k], f);
    o.d = Math.exp(lerp(Math.log(fit(a, ia)), Math.log(fit(b, ib)), f));
    o.sx = small ? 0 : lerp(a.sx, b.sx, f); o.sy = small ? (story ? lerp(gap(ia).c, gap(ib).c, f) - .012  : -.06) : lerp(a.sy, b.sy, f);
    return o;
  };
  const v3 = new THREE.Vector3();
  // which group is on stage in chapters 1..5 (1 = all together)
  const ON = { pms: [1, 1, 1, 0, 0, 1], equity: [1, 1, 0, 1, 0, 0], debt: [1, 1, 0, 0, 1, 0] };
  const present = g => { if (!story) return 1; const i = Math.min(4, Math.floor(t)), f = t - i, a = ON[g][i], b = ON[g][i + 1]; return a === b ? a : b > a ? clamp((f - .35) / .65) : 1 - clamp(f / .6); };

  function frame(now) {
    raf = 0; const dt = Math.min(.05, (now - last) / 1000 || .016); last = now; clock += dt;
    const k = 1 - Math.exp(-dt * 6.5);
    t = reduce ? T : t + (T - t) * k; if (Math.abs(T - t) < .0004) t = T;
    intro = reduce ? 9 : intro + dt; cx += (mx - cx) * (1 - Math.exp(-dt * 3)); cy += (my - cy) * (1 - Math.exp(-dt * 3));

    const pr = { pms: present('pms'), equity: present('equity'), debt: present('debt') };
    const build = clamp(t), box = story ? clamp(t - 4) : (mode === 'vault' ? 1 : 0);
    // floors
    for (const m of slabs) {
      const u = m.userData, tw = u.t, p = story ? ease((build - u.delay) / .58) : mode === 'peak' ? 0 : 1;
      const arc = Math.sin(Math.PI * p) * (1.1 + u.k * .22);
      const drop = story || mode === 'peak' ? 1 - outBack((intro - u.drop) / .9) : 1 - outBack((intro - .1 - u.k * .09 - (u.b.x + u.b.z + 6) * .03) / .8);
      m.position.set(lerp(u.a.x, u.b.x, p), lerp(u.a.y, u.b.y, p) + arc + drop * 5 + tw.lift * (.05 + u.k * .075), lerp(u.a.z, u.b.z, p));
      m.rotation.y = p * Math.PI / 2 * (u.k % 2 ? 1 : -1);
      let sc = drop > .995 ? .001 : 1;
      if (box > 0) {
        if (u.id === 'large-cap') { const e = ease(box / .7); m.position.x = lerp(m.position.x, 0, e); m.position.z = lerp(m.position.z, 0, e); m.position.y += (TOP - 0) * e + Math.sin(Math.PI * e) * .7; m.rotation.y += e * Math.PI / 2; }
        else { const e = ease((box - u.k * .04) / .6); m.position.x -= e * 2.5; m.position.z -= e * 2.5; sc *= 1 - e; }
      }
      if (pr[u.g] < 1) { const n = tw.n, e = ease((pr[u.g] - (u.k / n) * .4) / .6); m.position.y += (1 - e) * (1.2 + u.k * .5); m.rotation.y += (1 - e) * 1.2; sc *= e; }
      if (only && !only.includes(u.g) || mode === 'frame') sc = 0;
      m.visible = sc > .002; m.scale.setScalar(Math.max(sc, .001));
    }
    const grown = story ? ease((build - .72) / .28) : 1;
    for (const tw of Object.values(towers)) {
      tw.lift += (tw.want - tw.lift) * (1 - Math.exp(-dt * 9));
      const lc = tw.id === 'large-cap', e = lc ? ease(box / .7) : ease(box / .6), hid = only && !only.includes(tw.g) || mode === 'frame' || mode === 'peak';
      const ready = (story ? grown : outBack((intro - .7) / .8)) * ease((pr[tw.g] - .7) / .3);
      tw.group.visible = !hid && ready > .002 && (lc || e < .99);
      tw.group.position.set(tw.at.x * (lc ? 1 - e : 1) - (lc ? 0 : e * 2.5), lc ? TOP * e + Math.sin(Math.PI * e) * .7 : 0, tw.at.z * (lc ? 1 - e : 1) - (lc ? 0 : e * 2.5));
      tw.group.scale.setScalar(lc ? 1 : Math.max(.001, 1 - e));
      tw.parts.forEach(([o, y, n]) => { o.position.y = y + tw.lift * (.05 + (tw.n + Math.max(0, n)) * .075) + (1 - ready) * (n < 0 ? 0 : .5 + n * .3); o.scale.setScalar(Math.max(.001, n < 0 ? ready : ready > .01 ? .6 + .4 * ready : .001)); });
    }
    pads.forEach(p => { const e = (story ? ease((build - .15) / .5) * (1 - ease(box / .5)) * ease(pr[p.userData.g] / .6) : (mode === 'pms' || mode === 'fof') && only.includes(p.userData.g) ? 1 : 0); p.visible = e > .002; p.scale.set(Math.max(.001, e), 1, Math.max(.001, e)); });
    // case
    vault.visible = box > .02; const pl = ease(box / .5), ld = ease((box - .45) / .55) * (story ? 1 : outBack((intro - .7) / 1.1));
    plinth.scale.setScalar(Math.max(.001, pl)); lid.position.y = TOP + (1 - ld) * 3.2; lid.visible = ld > .01;

    // light and paper
    const dk = story ? ease(clamp(t - 4)) : 0; if (dark) dark.style.opacity = dk;
    gridU.c.value.copy(c1).lerp(c2, dk); gridU.a.value = lerp(.2, .3, dk); ground.material.opacity = lerp(.2, .42, dk);
    scene.environmentIntensity = lerp(.62, .5, dk); sun.intensity = lerp(2.5, 2.2, dk); rim.intensity = lerp(.9, 2.6, dk);

    // camera
    const o = getPose(t), idle = reduce ? 0 : Math.sin(clock * .22) * 2.2, az = (o.az + idle + cx * 5) * Math.PI / 180, el = (o.el - cy * 3 + (reduce ? 0 : (1 - outBack(intro / 2)) * 14)) * Math.PI / 180;
    gridU.o.value.set(o.x, o.z);
    cam.position.set(o.x + Math.sin(az) * Math.cos(el) * o.d, o.y + Math.sin(el) * o.d, o.z + Math.cos(az) * Math.cos(el) * o.d); cam.lookAt(o.x, o.y, o.z);
    cam.aspect = W / HH; cam.setViewOffset(W, HH, -o.sx * W, o.sy * HH, W, HH); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    sun.target.position.set(o.x, 0, o.z); sun.position.set(o.x - 5, 11, o.z + 5.5); sun.target.updateMatrixWorld();
    renderer.render(scene, cam);

    // labels
    for (const el of labels) {
      const [ch, id] = el.dataset.at.split(':'), op = clamp(1 - Math.abs(t - +ch) * 3.2);
      el.style.opacity = op; el.style.visibility = op < .02 ? 'hidden' : 'visible'; if (op < .02) continue;
      const tw = towers[id];
      if (tw) v3.set(tw.at.x, tw.top + tw.lift * .4 + .04, tw.at.z);
      else if (CELLS[id]) { const c = center(id), w = CELLS[id].cols; v3.set(c.x + w * CELL / 2 + .1, -.1, c.z + 1.5 * CELL + .1); }
      else if (id === 'lid') v3.set(0, TOP + H, 0); else v3.set(1.13, BASE, 1.13);
      v3.project(cam); let lx = (v3.x + 1) * W / 2; if (W < 900 && CELLS[id]) lx = clamp((lx - 62) / (W - 124)) * (W - 124) + 62; // keep group names on screen
      el.style.transform = `translate(${lx.toFixed(1)}px,${((1 - v3.y) * HH / 2).toFixed(1)}px)`;
    }
    if (story) { chaps.forEach((c, i) => { const d = t - i; c.firstElementChild.style.setProperty('--o', (i === chaps.length - 1 && d > 0 ? 1 : clamp(1.25 - Math.abs(d) * 2.6)).toFixed(3)); c.firstElementChild.style.setProperty('--y', (d * -60).toFixed(1) + 'px'); }); const cur = Math.round(t); rail.forEach((a, i) => { a.classList.toggle('done', i <= cur); i === cur ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); }); root.classList.toggle('is-dark', t > 4.5); }

    const settled = reduce && t === T && Object.values(towers).every(w => Math.abs(w.want - w.lift) < .002);
    if (visible && !settled) raf = requestAnimationFrame(frame);
  }
  const kick = () => { if (!raf && visible) { last = performance.now(); raf = requestAnimationFrame(frame); } };

  // ---- input ----
  const focus = id => { hover = id; Object.values(towers).forEach(w => { w.want = w.id === id ? 1 : 0; }); root.querySelectorAll('[data-t]').forEach(e => e.classList.toggle('hot', e.dataset.t === id)); kick(); };
  root.querySelectorAll('[data-t]').forEach(e => { e.addEventListener('pointerenter', () => focus(e.dataset.t)); e.addEventListener('pointerleave', () => focus(null)); e.addEventListener('focus', () => focus(e.dataset.t)); e.addEventListener('blur', () => focus(null)); });
  const ray = new THREE.Raycaster(), pt = new THREE.Vector2(); let canHit = matchMedia('(hover:hover)').matches;
  const hit = e => { if (mode === 'peak' || (story && (t < .9 || t > 4.1))) return null; const r = canvas.getBoundingClientRect(); pt.set((e.clientX - r.left) / W * 2 - 1, 1 - (e.clientY - r.top) / HH * 2); ray.setFromCamera(pt, cam); const h = ray.intersectObjects(slabs.filter(m => m.visible), false)[0]; return h ? h.object.userData.id : null; };
  root.addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return; const r = canvas.getBoundingClientRect(); mx = ((e.clientX - r.left) / r.width - .5) * 2; my = ((e.clientY - r.top) / r.height - .5) * 2;
    if (reduce) mx = my = 0;
    if (canHit && !e.target.closest('a,button')) { const id = hit(e); if (id !== hover) focus(id); root.style.cursor = id ? 'pointer' : ''; }
  }, { passive: true });
  root.addEventListener('click', e => { if (e.target.closest('a,button')) return; const id = hit(e); if (id) { const a = root.querySelector(`a[data-t="${id}"]`); if (a) a.click(); else document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); } });
  addEventListener('scroll', () => { read(); kick(); }, { passive: true });
  new ResizeObserver(size).observe(canvas.parentElement); addEventListener('load', measure);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick(); else if (raf) { cancelAnimationFrame(raf); raf = 0; } }, { rootMargin: '80px' }).observe(canvas.parentElement);
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); visible = false; root.classList.add('no-gl'); });
  size();
  // draw everything once while the canvas is still hidden, so nothing stalls mid-scroll
  { const was = []; scene.traverse(o => { was.push([o, o.visible, o.frustumCulled]); o.visible = true; o.frustumCulled = false; }); cam.position.set(20, 16, 20); cam.lookAt(0, 0, 0); cam.aspect = W / HH; cam.updateProjectionMatrix(); renderer.render(scene, cam); was.forEach(([o, v, f]) => { o.visible = v; o.frustumCulled = f; }); }
  root.classList.add('gl-on');
  window.__scene = { get t() { return t; }, get T() { return T; }, snap() { measure(); t = T; intro = 9; cx = cy = 0; kick(); }, focus };
}
document.querySelectorAll('[data-scene]').forEach(boot);
