// Primp & Coddle — Bloom page: a lotus that opens as visitors nurture it
// A lotus blooming at the centre, glowing rings orbiting it, drifting petals and gold dust.
// The more visitors move, drag or scroll, the more the lotus is "nurtured" and opens up.
(function () {
if (!window.THREE) return;

const canvas = document.getElementById('bg3d');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile = window.innerWidth < 760;

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: !mobile, alpha: true, powerPreference: 'high-performance' });
} catch (e) { canvas.remove(); return; }
renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.5 : 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;
renderer.outputEncoding = THREE.sRGBEncoding;

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x12061f, 0.045);

// Small hand-built studio for soft reflections
const pmrem = new THREE.PMREMGenerator(renderer);
const envScene = new THREE.Scene();
envScene.add(new THREE.Mesh(new THREE.BoxGeometry(20, 20, 20), new THREE.MeshBasicMaterial({ color: 0x120620, side: THREE.BackSide })));
[[0, 9, 0, 0xfff1c1, 12, 12], [8, 2, 4, 0xffd36b, 5, 9], [-8, 0, 3, 0x8a4dff, 3, 6], [0, -3, -9, 0xffe29a, 10, 3]].forEach(([x, y, z, c, w, h]) => {
  const pl = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide }));
  pl.position.set(x, y, z); pl.lookAt(0, 0, 0); envScene.add(pl);
});
scene.environment = pmrem.fromScene(envScene, 0.04).texture;

const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 0, 9);

const GOLD = 0xe6c262, NEON = 0xb77cff, WHITE = 0xffffff;

// ---------- Lights ----------
scene.add(new THREE.AmbientLight(0x6a3dbf, 0.45));
const keyLight = new THREE.PointLight(GOLD, 1.7, 30); keyLight.position.set(4, 3, 5); scene.add(keyLight);
const rimLight = new THREE.PointLight(NEON, 2.6, 30); rimLight.position.set(-5, -2, 3); scene.add(rimLight);
const topLight = new THREE.DirectionalLight(WHITE, 0.9); topLight.position.set(0, 6, 4); scene.add(topLight);

// ---------- Helpers ----------
function glowTexture(inner, outer) {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, inner); grd.addColorStop(0.35, outer); grd.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grd; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; return t;
}
const glowPink = glowTexture('rgba(255,210,240,1)', 'rgba(190,100,255,.4)');

const lerp = (a, b, t) => a + (b - a) * t;

// Petal: a tapered, cupped surface with a purple → orchid → blush gradient
function petalGeometry(w, h, cup, flare) {
  const g = new THREE.PlaneGeometry(1, 1, 10, 18);
  g.translate(0, 0.5, 0);
  const p = g.attributes.position;
  const cols = new Float32Array(p.count * 3);
  const c0 = new THREE.Color(0x3a0f72).convertSRGBToLinear(), c1 = new THREE.Color(0xa13fe0).convertSRGBToLinear(), c2 = new THREE.Color(0xff9ad6).convertSRGBToLinear(), tmp = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), t = p.getY(i);
    const profile = Math.pow(Math.sin(Math.PI * Math.min(t, 0.999)), 0.72) * (1 - 0.3 * t) + (t < 0.05 ? 0.08 : 0);
    const X = x * w * profile;
    const Z = -cup * Math.pow(x * 2, 2) * w * 0.32 * profile + flare * h * t * t;
    p.setXYZ(i, X, t * h, Z);
    if (t < 0.55) tmp.copy(c0).lerp(c1, t / 0.55); else tmp.copy(c1).lerp(c2, (t - 0.55) / 0.45);
    const edge = 1 - 0.18 * Math.pow(Math.abs(x * 2), 3);
    cols[i * 3] = tmp.r * edge; cols[i * 3 + 1] = tmp.g * edge; cols[i * 3 + 2] = tmp.b * edge;
  }
  g.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  g.computeVertexNormals();
  return g;
}

// ---------- The lotus ----------
const hero = new THREE.Group();      // positioned per page
const spin = new THREE.Group();      // turned by the visitor
const lotus = new THREE.Group();     // grows as it is nurtured
hero.add(spin); spin.add(lotus); scene.add(hero);
spin.rotation.x = 0.5;               // look slightly into the cup

const petalMat = new THREE.MeshPhysicalMaterial({
  color: WHITE, vertexColors: true, side: THREE.DoubleSide, roughness: 0.5, metalness: 0,
  sheen: 0.5, sheenColor: new THREE.Color(0xff9fe0), sheenRoughness: 0.6, clearcoat: 0.2,
  emissive: new THREE.Color(0x7a1fb8), emissiveIntensity: 0.1, envMapIntensity: 0.35, transparent: true, opacity: 0.98
});

const layers = [
  { n: 6, w: 0.62, h: 1.05, cup: 1.0, flare: 0.05, r: 0.05, open: [0.10, 0.62], ofs: 0 },
  { n: 8, w: 0.78, h: 1.38, cup: 0.9, flare: 0.12, r: 0.12, open: [0.32, 0.95], ofs: 0.39 },
  { n: 10, w: 0.88, h: 1.62, cup: 0.8, flare: 0.2, r: 0.2, open: [0.62, 1.28], ofs: 0.15 }
];
const petals = [];
layers.forEach((L, li) => {
  const geo = petalGeometry(L.w, L.h, L.cup, L.flare);
  for (let i = 0; i < L.n; i++) {
    const pivot = new THREE.Group();
    const a = (i / L.n) * Math.PI * 2 + L.ofs;
    pivot.rotation.y = a;
    const m = new THREE.Mesh(geo, petalMat);
    m.position.z = L.r;
    pivot.add(m);
    lotus.add(pivot);
    petals.push({ mesh: m, L, li, seed: Math.random() * 10 });
  }
});

// Golden heart of the flower
const goldMat = new THREE.MeshPhysicalMaterial({ color: 0xe0b44c, metalness: 1, roughness: 0.25, clearcoat: 1 });
const heart = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.3, 0.12, 40), goldMat);
heart.position.y = 0.12; lotus.add(heart);
const stamenGeo = new THREE.SphereGeometry(0.035, 10, 10);
const stamenMat = new THREE.MeshStandardMaterial({ color: 0xffe29a, emissive: 0xffc04a, emissiveIntensity: 0.8, metalness: 0.3, roughness: 0.4 });
for (let i = 0; i < 26; i++) {
  const a = i * 2.39996, r = 0.06 + Math.sqrt(i / 26) * 0.22;
  const s = new THREE.Mesh(stamenGeo, stamenMat);
  s.position.set(Math.cos(a) * r, 0.2 + Math.random() * 0.05, Math.sin(a) * r);
  lotus.add(s);
}
const core = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowPink, color: 0xffffff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
core.position.y = 0.35; lotus.add(core);
const innerLight = new THREE.PointLight(0xffb8ec, 0.8, 6); innerLight.position.y = 0.6; lotus.add(innerLight);

// Soft halo beneath
const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowPink, color: 0xb77cff, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false }));
halo.scale.set(7, 7, 1); halo.position.set(0, -0.2, -0.6); spin.add(halo);

// ---------- Glowing rings orbiting 360° around the lotus ----------
// Each ring is a thin line of light with a brighter streak that travels around it.
// Every ring turns on its own tilted axis, so together they sweep all the way around the flower.
const RING_COLORS = [0xb77cff, 0xff9ad6, 0xe6c262, 0xd59bff, 0xffc4ec, 0x8a5cff, 0xf3d98b, 0xff7fc8];
const ringShader = {
  vertexShader: `varying vec2 vUv; varying float vRim; varying vec3 vView;
    void main(){ vUv = uv; vec3 n = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position,1.0);
      vRim = 1.0 - abs(dot(n, normalize(-mv.xyz))); vView = mv.xyz; gl_Position = projectionMatrix * mv; }`,
  fragmentShader: `uniform vec3 uColor; uniform float uTime; uniform float uSpeed; uniform float uPhase; uniform float uGlow; uniform float uB; uniform float uCore; uniform vec3 uCenter; uniform float uReach;
    varying vec2 vUv; varying float vRim; varying vec3 vView;
    void main(){
      float head = fract(vUv.x - uTime * uSpeed + uPhase);
      float streak = pow(head, 6.0) * 1.6 + pow(fract(head + 0.5), 10.0) * 0.6;
      float pulse = 0.75 + 0.25 * sin(uTime * 1.4 + uPhase * 12.0);
      float body = mix(0.14, 0.32, uB) * pulse;
      float shape = mix(pow(1.0 - vRim, 2.5), pow(1.0 - vRim, 1.5) * 0.9 + 0.1, uCore);
      vec3 col = mix(uColor, vec3(1.0, 0.95, 0.98), streak * 0.45 * uCore);
      // Where the ring passes in front of the flower, soften it so it reads as going around, not through
      float inFront = step(uCenter.z, vView.z);
      float overFlower = 1.0 - smoothstep(uReach * 0.55, uReach * 1.05, length(vView.xy - uCenter.xy));
      float veil = 1.0 - inFront * overFlower * 0.7;
      gl_FragColor = vec4(col, (body + streak * (0.6 + uB * 0.8)) * uGlow * shape * veil);
    }`
};
const ringCount = mobile ? 12 : 20;
const rings = [];
// How far the lotus reaches from its centre at a given bloom (outer petal tip, incl. its flare).
// The rings are sized from this so they always pass AROUND the flower, never through it.
const OUTER = layers[2];
function lotusReach(b) {
  const a = lerp(OUTER.open[0], OUTER.open[1], b) + 0.08;          // + breathing allowance
  const h = OUTER.h, f = OUTER.flare * OUTER.h;
  const y = h * Math.cos(a) - f * Math.sin(a), z = OUTER.r + h * Math.sin(a) + f * Math.cos(a);
  return Math.hypot(y, z) * (1.25 + b * 0.4);                      // × lotus.scale
}
const RING_GAP = 0.45;                                              // clear space between petals and the nearest ring
const FULL_REACH = lotusReach(1) + RING_GAP;
const ringCenter = new THREE.Vector3();                             // lotus centre in camera space, shared by all rings
for (let i = 0; i < ringCount; i++) {
  const radius = FULL_REACH + (i / ringCount) * 1.3 + Math.random() * 0.1;   // sized for the open lotus, scaled down while closed
  const color = new THREE.Color(RING_COLORS[i % RING_COLORS.length]);
  const speed = (0.05 + Math.random() * 0.1) * (Math.random() < 0.5 ? -1 : 1);
  const phase = Math.random();
  const mk = (tube, glow, core) => {
    const mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      uniforms: { uColor: { value: color }, uTime: { value: 0 }, uSpeed: { value: speed }, uPhase: { value: phase }, uGlow: { value: glow }, uB: { value: 0 }, uCore: { value: core }, uCenter: { value: ringCenter }, uReach: { value: 2 } },
      vertexShader: ringShader.vertexShader, fragmentShader: ringShader.fragmentShader
    });
    return new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 6, mobile ? 120 : 200), mat);
  };
  const holder = new THREE.Group();
  // Random starting tilt, then a random axis to turn around: a full 360° sweep
  holder.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
  const ring = new THREE.Group();
  ring.add(mk(0.006, 1.0, 1.0));            // thin bright line
  ring.add(mk(0.04, 0.22, 0.0));            // soft glow around it
  holder.add(ring);
  spin.add(holder);
  const axis = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize();
  rings.push({ holder, ring, axis, turn: (0.12 + Math.random() * 0.28) * (Math.random() < 0.5 ? -1 : 1), mats: ring.children.map((m) => m.material), wobble: Math.random() * 6 });
}

// ---------- Drifting petals ----------
const driftGeo = petalGeometry(0.34, 0.6, 0.9, 0.08);
const drift = new THREE.Group(); scene.add(drift);
const driftCount = mobile ? 12 : 26;
for (let i = 0; i < driftCount; i++) {
  const m = new THREE.Mesh(driftGeo, petalMat);
  m.position.set((Math.random() - 0.5) * 22, (Math.random() - 0.5) * 14, -Math.random() * 10 + 1);
  m.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
  m.userData = { fall: 0.15 + Math.random() * 0.25, sway: Math.random() * 6, spin: (Math.random() - 0.5) * 0.02 };
  m.scale.setScalar(0.6 + Math.random() * 0.8);
  drift.add(m);
}

// ---------- Gold dust ----------
function makeDust(n, size, color, spread) {
  const g = new THREE.BufferGeometry();
  const pos = new Float32Array(n * 3), rnd = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    pos[i * 3] = (Math.random() - 0.5) * spread;
    pos[i * 3 + 1] = (Math.random() - 0.5) * spread;
    pos[i * 3 + 2] = (Math.random() - 0.5) * spread - 4;
    rnd[i] = Math.random();
  }
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('aRnd', new THREE.BufferAttribute(rnd, 1));
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uColor: { value: new THREE.Color(color) }, uSize: { value: size * renderer.getPixelRatio() } },
    vertexShader: `uniform float uTime; uniform float uSize; attribute float aRnd; varying float vA;
      void main(){ vec3 p = position; p.y += sin(uTime*0.3 + aRnd*20.0)*0.4; p.x += cos(uTime*0.2 + aRnd*15.0)*0.3;
        vec4 mv = modelViewMatrix * vec4(p,1.0); gl_Position = projectionMatrix * mv;
        gl_PointSize = uSize * (0.5 + aRnd) * (8.0 / -mv.z); vA = 0.35 + 0.65 * abs(sin(uTime*1.2 + aRnd*40.0)); }`,
    fragmentShader: `uniform vec3 uColor; varying float vA;
      void main(){ float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4(uColor, smoothstep(0.5, 0.0, d) * vA); }`
  });
  const pts = new THREE.Points(g, mat); scene.add(pts); return pts;
}
const dustGold = makeDust(mobile ? 600 : 1400, 6, 0xf3d98b, 30);
const dustViolet = makeDust(mobile ? 250 : 600, 5, 0xb77cff, 30);

// ---------- Nurture sparkles rising from the flower ----------
const SP = mobile ? 90 : 180;
const spGeo = new THREE.BufferGeometry();
const spPos = new Float32Array(SP * 3), spLife = new Float32Array(SP), spVel = new Float32Array(SP * 3);
spGeo.setAttribute('position', new THREE.BufferAttribute(spPos, 3));
spGeo.setAttribute('aLife', new THREE.BufferAttribute(spLife, 1));
const sparkles = new THREE.Points(spGeo, new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  uniforms: { uSize: { value: 9 * renderer.getPixelRatio() } },
  vertexShader: `uniform float uSize; attribute float aLife; varying float vL;
    void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mv;
      gl_PointSize = uSize * aLife * (8.0 / -mv.z); vL = aLife; }`,
  fragmentShader: `varying float vL; void main(){ float d = length(gl_PointCoord - 0.5);
      gl_FragColor = vec4(mix(vec3(1.0,0.78,0.95), vec3(1.0,0.88,0.55), vL), smoothstep(0.5,0.0,d) * vL); }`
}));
lotus.add(sparkles);
function spawnSparkle(i, burst) {
  const a = Math.random() * Math.PI * 2, r = Math.random() * (burst ? 0.9 : 0.35);
  spPos[i * 3] = Math.cos(a) * r; spPos[i * 3 + 1] = 0.25; spPos[i * 3 + 2] = Math.sin(a) * r;
  const out = burst ? 1.4 : 0.35;
  spVel[i * 3] = Math.cos(a) * out * Math.random(); spVel[i * 3 + 1] = 0.6 + Math.random() * (burst ? 1.6 : 0.9); spVel[i * 3 + 2] = Math.sin(a) * out * Math.random();
  spLife[i] = 1;
}

// ---------- Nurture state (kept between pages and visits) ----------
const KEY = 'pc-bloom';
let bloom = Math.min(1, Math.max(0.18, parseFloat(localStorage.getItem(KEY)) || 0.18));
let bloomS = bloom;
let wasFull = bloom > 0.97;
// How fast nurturing opens the lotus (1 = original speed; lower = slower bloom)
const BLOOM_SPEED = 0.33;
const nurture = (v) => { if (typeof restartLock !== 'undefined' && restartLock > 0) return; bloom = Math.min(1, bloom + v * BLOOM_SPEED); };
setInterval(() => { try { localStorage.setItem(KEY, bloom.toFixed(3)); } catch (e) {} }, 1500);
// Restart: close the lotus back up so it can bloom again
const restartBtn = document.querySelector('.bloom-restart');
let restartLock = 0;
if (restartBtn) restartBtn.addEventListener('click', () => {
  bloom = 0.18; wasFull = false; restartLock = 1.2;      // ignore nurture for a moment while it closes
  try { localStorage.setItem(KEY, '0.18'); } catch (e) {}
});

// ---------- Interaction ----------
const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
let lastPX = null, lastPY = null;
window.addEventListener('pointermove', (e) => {
  mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
  mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
  if (lastPX !== null) nurture(Math.hypot(e.clientX - lastPX, e.clientY - lastPY) * 0.000045);
  lastPX = e.clientX; lastPY = e.clientY;
}, { passive: true });

// Drag on empty space to turn the lotus. The Bloom page never scrolls, so touch
// swipes spin and nurture the flower too (the CSS sets touch-action:none there).
let dragging = false, velY = 0, velX = 0, dragX = 0, dragY = 0, dragTouch = false;
const blocked = 'a,button,input,select,textarea,label,form,.card,.item,.chip,.ftag,.btn,.photo,.blend-photo,p,h1,h2,h3,h4,li,span,img,iframe,.nav-links,.menu-tools,.topbar';
window.addEventListener('pointerdown', (e) => {
  if (e.button !== 0 || (e.target.closest && e.target.closest(blocked))) return;
  dragging = true; dragX = e.clientX; dragY = e.clientY; dragTouch = e.pointerType !== 'mouse';
  document.body.style.cursor = 'grabbing'; document.body.style.userSelect = 'none';
});
window.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  const dx = e.clientX - dragX, dy = e.clientY - dragY;
  velY += dx * 0.0022; velX += dy * 0.0012;
  // Phones have no hover movement to nurture with, so finger swipes count for more
  if (dragTouch) nurture(Math.hypot(dx, dy) * 0.00025);
  dragX = e.clientX; dragY = e.clientY;
});
const endDrag = () => { if (!dragging) return; dragging = false; document.body.style.cursor = ''; document.body.style.userSelect = ''; };
window.addEventListener('pointerup', endDrag); window.addEventListener('pointercancel', endDrag);

let scrollY = window.scrollY, lastScroll = scrollY;
window.addEventListener('scroll', () => {
  scrollY = window.scrollY;
  nurture(Math.abs(scrollY - lastScroll) * 0.00004);
  velY += (scrollY - lastScroll) * 0.0004;
  lastScroll = scrollY;
}, { passive: true });
window.addEventListener('touchmove', () => nurture(0.0012), { passive: true });
window.addEventListener('pointerdown', (e) => {
  if (e.target.closest && e.target.closest('.bloom-restart,.topbar')) return;
  nurture(e.pointerType === 'mouse' ? 0.03 : 0.08);      // a tap on a phone counts for more than a click
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  layout();
});

// The lotus is the whole page: keep it centred
function layout() {
  const w = window.innerWidth;
  hero.position.set(0, w < 760 ? 0.2 : -0.1, w < 760 ? -2.4 : -0.6);
  hero.scale.setScalar(w < 760 ? 0.75 : 1);
}
layout();

// Bloom hint on the home hero (optional element)
const hint = document.querySelector('.bloom-hint');
const hintText = hint && hint.querySelector('.bloom-text');

// ---------- Loop ----------
const clock = new THREE.Clock();
let running = true;
document.addEventListener('visibilitychange', () => { running = !document.hidden; if (running) { clock.getDelta(); tick(); } });

function tick() {
  if (!running) return;
  const dt = Math.min(clock.getDelta(), 0.05);
  const t = clock.elapsedTime;
  const speed = reduce ? 0.15 : 1;

  mouse.x += (mouse.tx - mouse.x) * 0.04;
  mouse.y += (mouse.ty - mouse.y) * 0.04;

  // Turning the flower nurtures it
  nurture((Math.abs(velY) + Math.abs(velX)) * 0.02);
  bloom = Math.max(0.18, bloom - dt * 0.0025);       // very slow rest
  if (restartLock > 0) restartLock -= dt;
  bloomS += (bloom - bloomS) * Math.min(1, dt * 0.8);   // petals unfold gently
  const b = bloomS;

  // Petals open and breathe
  petals.forEach((p) => {
    const L = p.L;
    p.mesh.rotation.x = lerp(L.open[0], L.open[1], b) + Math.sin(t * 0.8 + p.seed) * 0.025 * (1 + p.li);
  });
  lotus.scale.setScalar(1.25 + b * 0.4);
  petalMat.emissiveIntensity = 0.05 + b * 0.14;
  stamenMat.emissiveIntensity = 0.5 + b * 1.4;
  core.scale.setScalar(0.7 + b * 1.5 + Math.sin(t * 2) * 0.06);
  core.material.opacity = 0.35 + b * 0.65;
  innerLight.intensity = 0.3 + b * 1.1;
  halo.material.opacity = 0.25 + b * 0.45;

  // Visitor spin with inertia, plus a gentle idle turn
  spin.rotation.y += (0.12 * speed) * dt + velY;
  spin.rotation.x = 0.5 + Math.max(-0.35, Math.min(0.35, spin.userData.tilt || 0));
  spin.userData.tilt = (spin.userData.tilt || 0) * 0.96 + velX;
  velY *= 0.94; velX *= 0.9;

  hero.rotation.y = mouse.x * 0.25;
  hero.rotation.x = mouse.y * 0.15;

  // Rings sweep 360° around the lotus, faster and brighter as it blooms,
  // and widen smoothly as the petals open so they never cut through the flower
  const ringScale = (lotusReach(b) + RING_GAP) / FULL_REACH;
  spin.getWorldPosition(ringCenter).applyMatrix4(camera.matrixWorldInverse);
  const reachView = lotusReach(b) * hero.scale.x;
  rings.forEach((r) => {
    r.ring.rotateOnAxis(r.axis, r.turn * dt * speed * (1 + b * 0.8));
    r.ring.scale.setScalar(ringScale * (1 + (1 + Math.sin(t * 0.6 + r.wobble)) * 0.008));   // only breathes outward
    r.mats.forEach((m) => { m.uniforms.uTime.value = t * speed; m.uniforms.uB.value = b; m.uniforms.uReach.value = reachView; });
  });

  // Sparkles: more of them the more it is nurtured; a burst when it fully blooms
  const full = b > 0.97;
  if (full && !wasFull) for (let i = 0; i < SP; i++) spawnSparkle(i, true);
  wasFull = full;
  const rate = (b - 0.2) * 0.06;
  for (let i = 0; i < SP; i++) {
    if (spLife[i] > 0) {
      spLife[i] -= dt * 0.45;
      spPos[i * 3] += spVel[i * 3] * dt; spPos[i * 3 + 1] += spVel[i * 3 + 1] * dt; spPos[i * 3 + 2] += spVel[i * 3 + 2] * dt;
      if (spLife[i] <= 0) { spLife[i] = 0; spPos[i * 3 + 1] = -99; }
    } else if (Math.random() < rate) spawnSparkle(i, false);
  }
  spGeo.attributes.position.needsUpdate = true; spGeo.attributes.aLife.needsUpdate = true;

  // Drifting petals fall softly and loop
  drift.children.forEach((m) => {
    const u = m.userData;
    m.position.y -= u.fall * dt * speed;
    m.position.x += Math.sin(t * 0.5 + u.sway) * 0.004 * speed;
    m.rotation.x += u.spin * speed; m.rotation.z += u.spin * 0.7 * speed;
    if (m.position.y < -8) { m.position.y = 8; m.position.x = (Math.random() - 0.5) * 22; }
  });

  dustGold.material.uniforms.uTime.value = t * speed;
  dustViolet.material.uniforms.uTime.value = t * speed;
  dustGold.rotation.y = t * 0.01 * speed;
  dustViolet.rotation.y = -t * 0.015 * speed;

  const sp = scrollY / Math.max(1, document.body.scrollHeight - window.innerHeight);
  camera.position.x = mouse.x * 0.6;
  camera.position.y = -mouse.y * 0.4 - sp * 2;
  camera.lookAt(0, -sp * 2, 0);

  keyLight.position.x = Math.cos(t * 0.4) * 5;
  keyLight.position.z = Math.sin(t * 0.4) * 5;

  if (hint) {
    hint.style.setProperty('--b', b.toFixed(3));
    const narrow = window.innerWidth < 560;
    const msg = b > 0.97 ? (narrow ? 'Fully bloomed ✦' : 'Fully bloomed ✦ thank you for the care')
                         : (narrow ? 'Tap or swipe to nurture the bloom' : 'Move, click or drag to nurture the bloom');
    if (hintText.textContent !== msg) hintText.textContent = msg;
  }

  renderer.render(scene, camera);
  requestAnimationFrame(tick);
}
tick();
document.documentElement.classList.add('has-3d');
})();
