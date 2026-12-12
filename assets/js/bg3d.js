// Primp & Coddle — 3D moving background (Three.js)
(function(){
if(!window.THREE){return;}

const canvas = document.getElementById('bg3d');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile = window.innerWidth < 760;

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: !mobile, alpha: true, powerPreference: 'high-performance' });
} catch (e) {
  canvas.remove();
  return;
}
renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.5 : 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
renderer.outputEncoding = THREE.sRGBEncoding;

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x12061f, 0.045);

const pmrem = new THREE.PMREMGenerator(renderer);
// Small hand-built studio for metal reflections
const envScene = new THREE.Scene();
envScene.add(new THREE.Mesh(new THREE.BoxGeometry(20, 20, 20), new THREE.MeshBasicMaterial({ color: 0x120620, side: THREE.BackSide })));
[[0, 9, 0, 0xfff1c1, 12, 12], [8, 2, 4, 0xffd36b, 5, 9], [-8, 0, 3, 0x8a4dff, 3, 6], [0, -3, -9, 0xffe29a, 10, 3]].forEach(([x, y, z, c, w, h]) => {
  const pl = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide }));
  pl.position.set(x, y, z); pl.lookAt(0, 0, 0); envScene.add(pl);
});
scene.environment = pmrem.fromScene(envScene, 0.04).texture;

const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 0, 9);

// ---------- Palette ----------
const GOLD = 0xe6c262, GOLD_DEEP = 0xb3852a, PURPLE = 0x6a3dbf, NEON = 0xb77cff, WHITE = 0xffffff;

// ---------- Lights ----------
scene.add(new THREE.AmbientLight(0x6a3dbf, 0.35));
const keyLight = new THREE.PointLight(GOLD, 2.4, 30); keyLight.position.set(4, 3, 5); scene.add(keyLight);
const rimLight = new THREE.PointLight(NEON, 3, 30); rimLight.position.set(-5, -2, 3); scene.add(rimLight);
const topLight = new THREE.DirectionalLight(WHITE, 0.9); topLight.position.set(0, 6, 4); scene.add(topLight);

// ---------- Hero group ----------
const hero = new THREE.Group();
scene.add(hero);

// Faceted gold gem
const goldMat = new THREE.MeshPhysicalMaterial({
  color: 0xe0b44c, metalness: 1, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.1, flatShading: true
});
const gem = new THREE.Mesh(new THREE.IcosahedronGeometry(1.35, 0), goldMat);
hero.add(gem);

// Wireframe shell in neon
const shell = new THREE.LineSegments(
  new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.9, 1)),
  new THREE.LineBasicMaterial({ color: NEON, transparent: true, opacity: 0.35 })
);
hero.add(shell);

// Neon & gold orbit rings
function ring(radius, tube, color, emissive, rx, ry) {
  const m = new THREE.MeshStandardMaterial({ color, emissive, emissiveIntensity: 2.2, metalness: 0.4, roughness: 0.3 });
  const r = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 16, 220), m);
  r.rotation.set(rx, ry, 0);
  hero.add(r);
  return r;
}
const ring1 = ring(2.7, 0.012, NEON, NEON, Math.PI / 2.3, 0.2);
const ring2 = ring(3.2, 0.018, GOLD, GOLD_DEEP, Math.PI / 1.7, -0.5);
const ring3 = ring(3.75, 0.008, WHITE, NEON, Math.PI / 2.0, 0.9);

// Orbiting pearls on ring2
const pearlMat = new THREE.MeshPhysicalMaterial({ color: WHITE, metalness: 0.1, roughness: 0.15, clearcoat: 1, sheen: 1, sheenColor: new THREE.Color(NEON) });
const pearls = [];
for (let i = 0; i < 3; i++) {
  const p = new THREE.Mesh(new THREE.SphereGeometry(0.09 + i * 0.02, 32, 32), pearlMat);
  pearls.push({ mesh: p, offset: (i / 3) * Math.PI * 2, ring: [ring1, ring2, ring3][i] });
  hero.add(p);
}

// ---------- Floating crystals ----------
const floaters = new THREE.Group();
scene.add(floaters);
const purpleGlass = new THREE.MeshPhysicalMaterial({
  color: PURPLE, metalness: 0.2, roughness: 0.05, transmission: 0.6, thickness: 1, ior: 1.6, flatShading: true, emissive: 0x2a0d55, emissiveIntensity: 0.4
});
const geos = [new THREE.OctahedronGeometry(0.35), new THREE.TetrahedronGeometry(0.32), new THREE.IcosahedronGeometry(0.28, 0)];
const count = mobile ? 10 : 22;
for (let i = 0; i < count; i++) {
  const mat = i % 3 === 0 ? goldMat : purpleGlass;
  const m = new THREE.Mesh(geos[i % geos.length], mat);
  const radius = 5 + Math.random() * 6;
  const angle = Math.random() * Math.PI * 2;
  m.position.set(Math.cos(angle) * radius, (Math.random() - 0.5) * 9, -Math.random() * 10 + 1);
  m.userData = { speed: 0.2 + Math.random() * 0.5, phase: Math.random() * 10, spin: (Math.random() - 0.5) * 0.02, baseY: m.position.y };
  const s = 0.6 + Math.random() * 1.1;
  m.scale.setScalar(s);
  floaters.add(m);
}

// ---------- Gold dust particles ----------
function makeDust(n, size, color, spread) {
  const g = new THREE.BufferGeometry();
  const pos = new Float32Array(n * 3);
  const rnd = new Float32Array(n);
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
    vertexShader: `
      uniform float uTime; uniform float uSize; attribute float aRnd; varying float vA;
      void main(){
        vec3 p = position;
        p.y += sin(uTime*0.3 + aRnd*20.0)*0.4;
        p.x += cos(uTime*0.2 + aRnd*15.0)*0.3;
        vec4 mv = modelViewMatrix * vec4(p,1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = uSize * (0.5 + aRnd) * (8.0 / -mv.z);
        vA = 0.35 + 0.65 * abs(sin(uTime*1.2 + aRnd*40.0));
      }`,
    fragmentShader: `
      uniform vec3 uColor; varying float vA;
      void main(){
        float d = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.0, d);
        gl_FragColor = vec4(uColor, a * vA);
      }`
  });
  const pts = new THREE.Points(g, mat);
  scene.add(pts);
  return pts;
}
const dustGold = makeDust(mobile ? 700 : 1600, 6, 0xf3d98b, 30);
const dustViolet = makeDust(mobile ? 300 : 700, 5, 0xb77cff, 30);

// ---------- Interaction ----------
const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
window.addEventListener('pointermove', (e) => {
  mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
  mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
}, { passive: true });

let scrollY = window.scrollY;
window.addEventListener('scroll', () => { scrollY = window.scrollY; }, { passive: true });

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  layout();
});

// Push the hero object aside on inner pages so text stays readable
const isHome = document.body.dataset.page === 'home';
function layout() {
  const w = window.innerWidth;
  if (isHome) { hero.position.set(0, -0.2, -3.2); hero.scale.setScalar(w < 760 ? 0.7 : 1); }
  else { hero.position.set(w < 760 ? 0 : 4.2, w < 760 ? 1.5 : 0.4, -3); hero.scale.setScalar(w < 760 ? 0.6 : 0.85); }
}
layout();

// ---------- Loop ----------
const clock = new THREE.Clock();
let running = true;
document.addEventListener('visibilitychange', () => { running = !document.hidden; if (running) tick(); });

function tick() {
  if (!running) return;
  const t = clock.getElapsedTime();
  const speed = reduce ? 0.15 : 1;

  mouse.x += (mouse.tx - mouse.x) * 0.04;
  mouse.y += (mouse.ty - mouse.y) * 0.04;

  const sp = scrollY / Math.max(1, document.body.scrollHeight - window.innerHeight);

  gem.rotation.x = t * 0.25 * speed + sp * 3;
  gem.rotation.y = t * 0.35 * speed;
  shell.rotation.y = -t * 0.12 * speed;
  shell.rotation.z = t * 0.08 * speed;
  ring1.rotation.z = t * 0.3 * speed;
  ring2.rotation.z = -t * 0.18 * speed;
  ring3.rotation.z = t * 0.1 * speed;

  pearls.forEach((p, i) => {
    const a = t * (0.5 + i * 0.15) * speed + p.offset;
    const r = p.ring.geometry.parameters.radius;
    const v = new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, 0);
    v.applyEuler(p.ring.rotation);
    p.mesh.position.copy(v);
  });

  hero.rotation.y = mouse.x * 0.35;
  hero.rotation.x = mouse.y * 0.25;

  floaters.children.forEach((m) => {
    const u = m.userData;
    m.rotation.x += u.spin * speed;
    m.rotation.y += u.spin * 1.3 * speed;
    m.position.y = u.baseY + Math.sin(t * u.speed * speed + u.phase) * 0.6;
  });
  floaters.rotation.y = t * 0.02 * speed + sp * 1.2;

  dustGold.material.uniforms.uTime.value = t * speed;
  dustViolet.material.uniforms.uTime.value = t * speed;
  dustGold.rotation.y = t * 0.01 * speed;
  dustViolet.rotation.y = -t * 0.015 * speed;

  camera.position.x = mouse.x * 0.6;
  camera.position.y = -mouse.y * 0.4 - sp * 2;
  camera.lookAt(0, -sp * 2, 0);

  keyLight.position.x = Math.cos(t * 0.4) * 5;
  keyLight.position.z = Math.sin(t * 0.4) * 5;
  rimLight.intensity = 2.6 + Math.sin(t * 2) * 0.6;

  renderer.render(scene, camera);
  requestAnimationFrame(tick);
}
tick();
document.documentElement.classList.add('has-3d');
})();
