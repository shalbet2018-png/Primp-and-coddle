// Primp & Coddle — 3D background
// A polished gold crown (after the one in their logo) with amethyst jewels and pearls,
// ringed by slowly orbiting medallions, one for each service collection.
(function () {
if (!window.THREE) return;

const canvas = document.getElementById('bg3d');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile = window.innerWidth < 760;

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
} catch (e) { canvas.remove(); return; }
renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.75 : 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
renderer.outputEncoding = THREE.sRGBEncoding;

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x12061f, 0.035);

// ---------- Studio reflections (what makes the gold look like gold) ----------
const pmrem = new THREE.PMREMGenerator(renderer);
const envScene = new THREE.Scene();
envScene.add(new THREE.Mesh(new THREE.BoxGeometry(20, 20, 20), new THREE.MeshBasicMaterial({ color: 0x2b1a12, side: THREE.BackSide })));
[
  [0, 9, 0, 0xfff2d0, 14, 14, 2.2], [9, 3, 3, 0xffd98a, 5, 12, 3], [-9, 2, 4, 0xfff4e0, 4, 10, 2.4],
  [-6, -2, -7, 0x9a5cff, 6, 4, 1.2], [6, -4, -6, 0xffc060, 10, 3, 2], [0, 1, 10, 0xffe7b8, 12, 3, 2.6], [0, -9, 0, 0x3a2414, 14, 14, 1]
].forEach(([x, y, z, c, w, h, k]) => {
  const pl = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide }));
  pl.position.set(x, y, z); pl.lookAt(0, 0, 0); envScene.add(pl);
});
scene.environment = pmrem.fromScene(envScene, 0.02).texture;

const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 0.6, 9);

// ---------- Lights ----------
scene.add(new THREE.AmbientLight(0x6a3dbf, 0.2));
const keyLight = new THREE.PointLight(0xffe2a0, 2.2, 30); keyLight.position.set(4, 4, 5); scene.add(keyLight);
const rimLight = new THREE.PointLight(0xb77cff, 3.2, 30); rimLight.position.set(-5, 1, -3); scene.add(rimLight);
const topLight = new THREE.DirectionalLight(0xffffff, 1.1); topLight.position.set(1, 8, 4); scene.add(topLight);

// ---------- Materials ----------
const gold = new THREE.MeshPhysicalMaterial({ color: 0xf2c35a, metalness: 1, roughness: 0.2, clearcoat: 0.5, clearcoatRoughness: 0.15, envMapIntensity: 1.6 });
const goldSatin = new THREE.MeshPhysicalMaterial({ color: 0xe0ae48, metalness: 1, roughness: 0.32, envMapIntensity: 1.4 });
const amethyst = new THREE.MeshPhysicalMaterial({
  color: 0x8a3cff, metalness: 0.1, roughness: 0.04, clearcoat: 1, clearcoatRoughness: 0.02, flatShading: true,
  emissive: new THREE.Color(0x4a0fa8), emissiveIntensity: 0.45, envMapIntensity: 2.2
});
const pearl = new THREE.MeshPhysicalMaterial({
  color: 0xfff4ea, metalness: 0, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.2,
  iridescence: 0.8, iridescenceIOR: 1.6, sheen: 0.6, sheenColor: new THREE.Color(0xffd6f2), envMapIntensity: 1.2
});
const velvet = new THREE.MeshLambertMaterial({ color: 0x14042a, emissive: new THREE.Color(0x0a0116) });

// ---------- Helpers ----------
function glowTexture(inner, outer) {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, inner); grd.addColorStop(0.35, outer); grd.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grd; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; return t;
}
const glowViolet = glowTexture('rgba(220,170,255,1)', 'rgba(140,70,255,.35)');
const glowGold = glowTexture('rgba(255,236,180,1)', 'rgba(230,180,80,.3)');

// A filigree crown point: an outline shape with an open centre, like the logo's linework
function pointShape(w, h, fleur) {
  const s = new THREE.Shape();
  if (fleur) {
    s.moveTo(-w, 0);
    s.bezierCurveTo(-w * 1.25, h * 0.32, -w * 0.15, h * 0.42, -w * 0.32, h * 0.62);
    s.bezierCurveTo(-w * 0.5, h * 0.8, -w * 0.12, h * 0.9, 0, h);
    s.bezierCurveTo(w * 0.12, h * 0.9, w * 0.5, h * 0.8, w * 0.32, h * 0.62);
    s.bezierCurveTo(w * 0.15, h * 0.42, w * 1.25, h * 0.32, w, 0);
  } else {
    s.moveTo(-w, 0);
    s.bezierCurveTo(-w * 0.9, h * 0.45, -w * 0.25, h * 0.7, 0, h);
    s.bezierCurveTo(w * 0.25, h * 0.7, w * 0.9, h * 0.45, w, 0);
  }
  s.lineTo(-w, 0);
  // open centre
  const k = 0.42, oy = h * 0.16;
  const hole = new THREE.Path();
  hole.moveTo(-w * k, oy);
  hole.bezierCurveTo(-w * k * 0.9, oy + h * k * 0.45, -w * k * 0.25, oy + h * k * 0.7, 0, oy + h * k);
  hole.bezierCurveTo(w * k * 0.25, oy + h * k * 0.7, w * k * 0.9, oy + h * k * 0.45, w * k, oy);
  hole.lineTo(-w * k, oy);
  s.holes.push(hole);
  return s;
}
const extrude = (shape, depth) => new THREE.ExtrudeGeometry(shape, {
  depth, bevelEnabled: true, bevelThickness: 0.018, bevelSize: 0.014, bevelSegments: 3, curveSegments: 28
});

// ---------- The crown ----------
const hero = new THREE.Group();      // positioned per page
const spin = new THREE.Group();      // turned by the visitor
const crown = new THREE.Group();
hero.add(spin); spin.add(crown); scene.add(hero);
crown.position.y = -0.75; crown.scale.setScalar(1.32);

const R = 1.12, BAND = 0.5;
// Band
const band = new THREE.Mesh(new THREE.CylinderGeometry(R, R * 0.94, BAND, 128, 1, true), gold);
band.material.side = THREE.DoubleSide;
band.position.y = BAND / 2; crown.add(band);
[0.0, BAND].forEach((y) => {
  const rim = new THREE.Mesh(new THREE.TorusGeometry(y ? R : R * 0.94, 0.05, 20, 160), gold);
  rim.rotation.x = Math.PI / 2; rim.position.y = y; crown.add(rim);
});
// Fine bead rows along both rims
const beadGeo = new THREE.SphereGeometry(0.026, 12, 10);
[[0.085, R * 0.955 + 0.02, 64], [BAND - 0.085, R * 0.995 + 0.02, 64]].forEach(([y, r, n]) => {
  const inst = new THREE.InstancedMesh(beadGeo, gold, n); const m = new THREE.Matrix4();
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; m.makeTranslation(Math.sin(a) * r, y, Math.cos(a) * r); inst.setMatrixAt(i, m); }
  crown.add(inst);
});

// Jewels set into the band: amethyst ovals in gold bezels, pearls between
const gemGeo = new THREE.IcosahedronGeometry(0.1, 1);
const bezelGeo = new THREE.TorusGeometry(0.115, 0.022, 12, 40);
const JEWELS = 8;
for (let i = 0; i < JEWELS * 2; i++) {
  const a = (i / (JEWELS * 2)) * Math.PI * 2;
  const holder = new THREE.Group();
  holder.position.set(Math.sin(a) * (R * 0.975), BAND / 2, Math.cos(a) * (R * 0.975));
  holder.rotation.y = a;
  if (i % 2 === 0) {
    const gem = new THREE.Mesh(gemGeo, amethyst); gem.scale.set(1, 1.25, 0.55); gem.position.z = 0.03; holder.add(gem);
    const bezel = new THREE.Mesh(bezelGeo, gold); bezel.scale.set(1, 1.25, 1); bezel.position.z = 0.02; holder.add(bezel);
  } else {
    const p = new THREE.Mesh(new THREE.SphereGeometry(0.045, 20, 16), pearl); p.position.z = 0.03; holder.add(p);
  }
  crown.add(holder);
}

// Points around the top: tall fleurs alternating with shorter arches, each tipped with a pearl
const tallGeo = extrude(pointShape(0.36, 1.0, true), 0.04);
const shortGeo = extrude(pointShape(0.27, 0.62, false), 0.04);
const tipPearl = new THREE.SphereGeometry(0.062, 24, 18);
const POINTS = 8;
for (let i = 0; i < POINTS; i++) {
  const a = (i / POINTS) * Math.PI * 2, tall = i % 2 === 0, h = tall ? 1.0 : 0.62;
  const holder = new THREE.Group();
  holder.position.set(Math.sin(a) * R, BAND - 0.02, Math.cos(a) * R);
  holder.rotation.set(-0.13, a, 0, 'YXZ');            // lean slightly outward
  const m = new THREE.Mesh(tall ? tallGeo : shortGeo, gold); m.position.z = -0.0175; holder.add(m);
  const p = new THREE.Mesh(tipPearl, pearl); p.position.y = h + 0.05; holder.add(p);
  if (tall) { const g = new THREE.Mesh(gemGeo, amethyst); g.scale.setScalar(0.7); g.position.set(0, h * 0.3, 0.03); holder.add(g); }
  crown.add(holder);
}

// Velvet cap inside the arches
const cap = new THREE.Mesh(new THREE.SphereGeometry(R * 0.93, 64, 32, 0, Math.PI * 2, 0, Math.PI / 2), velvet);
cap.scale.y = 0.72; cap.position.y = BAND - 0.02; crown.add(cap);

// Four arches meeting at the top, studded with pearls
const TOP = 1.78;
const archPearl = new THREE.InstancedMesh(new THREE.SphereGeometry(0.038, 14, 12), pearl, 8 * 9);
const mtx = new THREE.Matrix4(); let ap = 0;
for (let i = 0; i < 8; i++) {
  const a = (i / 8) * Math.PI * 2;
  if (i % 2) continue;                                  // arches rise from the tall fleurs
  const s = Math.sin(a), c = Math.cos(a);
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(s * R * 1.0, BAND + 0.62, c * R * 1.0),
    new THREE.Vector3(s * R * 0.88, BAND + 0.98, c * R * 0.88),
    new THREE.Vector3(s * R * 0.5, BAND + 1.2, c * R * 0.5),
    new THREE.Vector3(s * 0.12, TOP - 0.04, c * 0.12),
    new THREE.Vector3(0, TOP, 0)
  ]);
  crown.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 80, 0.045, 14, false), gold));
  // the mirrored half on the opposite side is drawn by the arch from a + PI
  for (let k = 1; k <= 9; k++) {
    const p = curve.getPoint(k / 10.5);
    mtx.makeTranslation(p.x * 1.035, p.y + 0.045, p.z * 1.035); archPearl.setMatrixAt(ap++, mtx);
  }
}
archPearl.count = ap; crown.add(archPearl);

// Orb and fleur on top
const orb = new THREE.Mesh(new THREE.SphereGeometry(0.14, 40, 28), gold); orb.position.y = TOP + 0.1; crown.add(orb);
const orbBand = new THREE.Mesh(new THREE.TorusGeometry(0.142, 0.018, 12, 60), goldSatin); orbBand.position.y = TOP + 0.1; crown.add(orbBand);
const finial = new THREE.Group(); finial.position.y = TOP + 0.22; crown.add(finial);
const finGeo = extrude(pointShape(0.13, 0.42, true), 0.03);
[0, Math.PI / 2].forEach((r) => { const f = new THREE.Mesh(finGeo, gold); f.rotation.y = r; f.position.set(Math.sin(r) * 0.015, 0, Math.cos(r) * -0.015); finial.add(f); });
const topGem = new THREE.Mesh(gemGeo, amethyst); topGem.scale.setScalar(0.8); topGem.position.y = TOP + 0.72; crown.add(topGem);

// Star glints that twinkle across the jewels and pearls
function starTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 20); grd.addColorStop(0, 'rgba(255,255,255,1)'); grd.addColorStop(1, 'rgba(255,240,210,0)');
  g.fillStyle = grd; g.fillRect(0, 0, 128, 128);
  g.globalCompositeOperation = 'lighter';
  [[64, 2, 3], [2, 64, 3]].forEach(([w, h]) => {
    const l = g.createLinearGradient(64 - (w > h ? 64 : 0), 64 - (h > w ? 64 : 0), 64 + (w > h ? 64 : 0), 64 + (h > w ? 64 : 0));
    l.addColorStop(0, 'rgba(255,240,200,0)'); l.addColorStop(0.5, 'rgba(255,250,235,1)'); l.addColorStop(1, 'rgba(255,240,200,0)');
    g.fillStyle = l; w > h ? g.fillRect(0, 62, 128, 4) : g.fillRect(62, 0, 4, 128);
  });
  const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; return t;
}
const starTex = starTexture();
const glintSpots = [];
crown.updateMatrixWorld(true);
crown.traverse((o) => { if (o.isMesh && (o.material === amethyst || o.material === pearl) && !o.isInstancedMesh) glintSpots.push(o); });
const glints = [];
for (let i = 0; i < (mobile ? 8 : 14); i++) {
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: starTex, color: 0xfff3d6, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false }));
  scene.add(sp); glints.push({ sp, target: null, life: -Math.random() * 3 });
}
const tmpV = new THREE.Vector3();

// A ring of light the crown floats above
const plinth = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.018, 12, 200), new THREE.MeshBasicMaterial({ color: 0xffd98a }));
plinth.rotation.x = Math.PI / 2; plinth.position.y = -0.18; crown.add(plinth);
const plinth2 = new THREE.Mesh(new THREE.TorusGeometry(1.8, 0.008, 8, 200), new THREE.MeshBasicMaterial({ color: 0xb77cff, transparent: true, opacity: 0.7 }));
plinth2.rotation.x = Math.PI / 2; plinth2.position.y = -0.22; crown.add(plinth2);
const pool = new THREE.Mesh(new THREE.CircleGeometry(2.1, 64), new THREE.MeshBasicMaterial({ map: glowGold, color: 0xffc870, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false }));
pool.rotation.x = -Math.PI / 2; pool.position.y = -0.2; crown.add(pool);

// Gold sparkles drifting up around the crown
const SP = mobile ? 70 : 140;
const spGeo = new THREE.BufferGeometry();
const spPos = new Float32Array(SP * 3), spLife = new Float32Array(SP), spVel = new Float32Array(SP);
for (let i = 0; i < SP; i++) { spLife[i] = 0; spPos[i * 3 + 1] = -99; }
spGeo.setAttribute('position', new THREE.BufferAttribute(spPos, 3));
spGeo.setAttribute('aLife', new THREE.BufferAttribute(spLife, 1));
const sparkles = new THREE.Points(spGeo, new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  uniforms: { uSize: { value: 8 * renderer.getPixelRatio() } },
  vertexShader: `uniform float uSize; attribute float aLife; varying float vL;
    void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mv;
      gl_PointSize = uSize * sin(aLife*3.14159) * (8.0 / -mv.z); vL = aLife; }`,
  fragmentShader: `varying float vL; void main(){ float d = length(gl_PointCoord - 0.5);
      gl_FragColor = vec4(mix(vec3(1.0,0.86,0.5), vec3(0.85,0.7,1.0), vL), smoothstep(0.5,0.0,d) * sin(vL*3.14159)); }`
}));
crown.add(sparkles);
function spawnSparkle(i) {
  const a = Math.random() * Math.PI * 2, r = 0.6 + Math.random() * 1.2;
  spPos[i * 3] = Math.cos(a) * r; spPos[i * 3 + 1] = -0.1 + Math.random() * 0.4; spPos[i * 3 + 2] = Math.sin(a) * r;
  spVel[i] = 0.25 + Math.random() * 0.45; spLife[i] = 0.001;
}

// Inner glow, halo and a soft light from within
const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowViolet, color: 0xb77cff, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }));
halo.scale.set(9, 9, 1); halo.position.set(0, 0.2, -2.2); hero.add(halo);
const crownGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowGold, color: 0xffe0a0, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false }));
crownGlow.scale.set(5, 5, 1); crownGlow.position.set(0, 0.3, -1.9); hero.add(crownGlow);
const innerLight = new THREE.PointLight(0xffd68a, 0.6, 4); innerLight.position.set(0, 0.6, 1.6); crown.add(innerLight);

// ---------- Orbiting service medallions ----------
const SERVICES = [
  ['Facials', drawFacial], ['Massage', drawStones], ['Hammam', drawSteam], ['Nails', drawPolish],
  ['Nail Art', drawNailArt], ['Lashes', drawLashes], ['Brows', drawBrows], ['Waxing', drawWax],
  ['Vajacial', drawTulip], ['Laser', drawLaser], ['Tattoo Removal', drawTattoo]
];
function medallionTexture(label, draw) {
  const S = 256, c = document.createElement('canvas'); c.width = c.height = S;
  const g = c.getContext('2d');
  const paint = () => {
    g.clearRect(0, 0, S, S);
    const cx = S / 2, cy = S / 2, r = 112;
    const bg = g.createRadialGradient(cx, cy - 30, 10, cx, cy, r);
    bg.addColorStop(0, 'rgba(84,34,140,.96)'); bg.addColorStop(1, 'rgba(24,8,44,.96)');
    g.fillStyle = bg; g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill();
    const ring = g.createLinearGradient(0, 0, S, S);
    ring.addColorStop(0, '#fff1c4'); ring.addColorStop(0.45, '#e6c262'); ring.addColorStop(1, '#9a6f1e');
    g.strokeStyle = ring; g.lineWidth = 7; g.beginPath(); g.arc(cx, cy, r - 4, 0, Math.PI * 2); g.stroke();
    g.lineWidth = 1.5; g.globalAlpha = 0.6; g.beginPath(); g.arc(cx, cy, r - 15, 0, Math.PI * 2); g.stroke(); g.globalAlpha = 1;
    // icon in a 100×100 box
    g.save(); g.translate(cx - 52, cy - 70); g.scale(1.04, 1.04);
    g.strokeStyle = ring; g.fillStyle = ring; g.lineWidth = 4.2; g.lineCap = 'round'; g.lineJoin = 'round';
    g.shadowColor = 'rgba(255,214,120,.55)'; g.shadowBlur = 8;
    draw(g); g.restore();
    g.fillStyle = '#f7e6b0'; g.textAlign = 'center'; g.textBaseline = 'middle';
    const fs = label.length > 9 ? 19 : 23;
    g.font = `600 ${fs}px Cinzel, "Cormorant Garamond", serif`;
    g.fillText(label.toUpperCase(), cx, cy + 62);
  };
  paint();
  const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = 4;
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { paint(); t.needsUpdate = true; });
  return t;
}
const ring = new THREE.Group(); hero.add(ring);
const medals = SERVICES.map(([label, draw], i) => {
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: medallionTexture(label, draw), transparent: true, depthWrite: false }));
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowViolet, color: 0xb77cff, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false }));
  ring.add(glow); ring.add(sp);
  // Spread the orbit planes evenly over a sphere so every medallion takes a different path
  const n = SERVICES.length, inc = Math.acos(1 - 2 * (i + 0.5) / n), az = i * 2.39996;
  const normal = new THREE.Vector3(Math.sin(inc) * Math.cos(az), Math.cos(inc), Math.sin(inc) * Math.sin(az)).normalize();
  const u = new THREE.Vector3().crossVectors(normal, Math.abs(normal.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0)).normalize();
  const w = new THREE.Vector3().crossVectors(normal, u).normalize();
  return { sp, glow, u, w, phase: (i / n) * Math.PI * 2 * 3, rr: 1 + (i % 3) * 0.07, speed: 0.11 + (i % 4) * 0.018 };
});
const ORBIT = 3.7;

// Icon drawings (gold line art)
function star(g, x, y, r) { g.beginPath(); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, rr = k % 2 ? r * 0.3 : r; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); g.fill(); }
function drawFacial(g) {
  g.beginPath(); g.ellipse(48, 54, 25, 32, 0, 0, Math.PI * 2); g.stroke();
  g.beginPath(); g.arc(39, 48, 6, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
  g.beginPath(); g.arc(57, 48, 6, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
  g.beginPath(); g.arc(48, 64, 8, 0.2 * Math.PI, 0.8 * Math.PI); g.stroke();
  star(g, 82, 20, 11); star(g, 90, 44, 6);
}
function drawStones(g) {
  [[50, 82, 34, 11], [50, 63, 27, 10], [50, 46, 20, 8]].forEach(([x, y, a, b]) => { g.beginPath(); g.ellipse(x, y, a, b, 0, 0, Math.PI * 2); g.stroke(); });
  g.beginPath(); g.moveTo(50, 37); g.quadraticCurveTo(52, 22, 66, 12); g.stroke();
  g.beginPath(); g.ellipse(60, 20, 10, 5, -0.7, 0, Math.PI * 2); g.stroke();
}
function drawSteam(g) {
  g.beginPath(); g.moveTo(16, 58); g.lineTo(84, 58); g.arc(50, 58, 34, 0, Math.PI); g.stroke();
  [34, 50, 66].forEach((x) => { g.beginPath(); g.moveTo(x, 48); g.bezierCurveTo(x - 10, 38, x + 10, 28, x, 14); g.stroke(); });
}
function drawPolish(g) {
  g.beginPath(); g.roundRect ? g.roundRect(40, 8, 20, 28, 4) : g.rect(40, 8, 20, 28); g.stroke();
  g.beginPath(); g.moveTo(36, 36); g.lineTo(64, 36); g.stroke();
  g.beginPath(); g.roundRect ? g.roundRect(26, 40, 48, 52, 12) : g.rect(26, 40, 48, 52); g.stroke();
  g.beginPath(); g.moveTo(36, 54); g.lineTo(36, 76); g.stroke();
}
function drawNailArt(g) {
  g.beginPath(); g.moveTo(32, 94); g.lineTo(32, 46); g.quadraticCurveTo(32, 8, 50, 8); g.quadraticCurveTo(68, 8, 68, 46); g.lineTo(68, 94); g.stroke();
  for (let k = 0; k < 5; k++) { const a = k * Math.PI * 2 / 5 - Math.PI / 2; g.beginPath(); g.arc(50 + Math.cos(a) * 9, 44 + Math.sin(a) * 9, 5, 0, Math.PI * 2); g.stroke(); }
  g.beginPath(); g.arc(50, 44, 3, 0, Math.PI * 2); g.fill();
}
function drawLashes(g) {
  g.beginPath(); g.moveTo(14, 44); g.quadraticCurveTo(50, 76, 86, 44); g.stroke();
  for (let k = 0; k < 7; k++) {
    const t = (k + 0.5) / 7, x = 14 + 72 * t, y = 44 + 32 * 4 * t * (1 - t) * 0.5, ang = Math.PI / 2 + (t - 0.5) * 1.6;
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(ang) * 9 + (t - 0.5) * 8, y + 12, x + Math.cos(ang) * 16, y + Math.sin(ang) * 18); g.stroke();
  }
  star(g, 84, 18, 9);
}
function drawBrows(g) {
  g.lineWidth = 7; g.beginPath(); g.moveTo(14, 36); g.quadraticCurveTo(48, 10, 88, 30); g.stroke(); g.lineWidth = 4.2;
  g.beginPath(); g.moveTo(18, 66); g.quadraticCurveTo(50, 42, 82, 66); g.quadraticCurveTo(50, 88, 18, 66); g.stroke();
  g.beginPath(); g.arc(50, 65, 9, 0, Math.PI * 2); g.stroke();
  g.beginPath(); g.arc(50, 65, 3.5, 0, Math.PI * 2); g.fill();
}
function drawWax(g) {
  g.beginPath(); g.moveTo(18, 50); g.lineTo(18, 82); g.quadraticCurveTo(18, 92, 30, 92); g.lineTo(70, 92); g.quadraticCurveTo(82, 92, 82, 82); g.lineTo(82, 50); g.stroke();
  g.beginPath(); g.moveTo(12, 50); g.lineTo(88, 50); g.stroke();
  g.beginPath(); g.moveTo(34, 50); g.lineTo(34, 62); g.stroke(); g.beginPath(); g.arc(34, 66, 4, 0, Math.PI * 2); g.fill();
  g.lineWidth = 6; g.beginPath(); g.moveTo(58, 46); g.lineTo(80, 10); g.stroke();
}
function drawTulip(g) {
  g.beginPath(); g.moveTo(50, 70); g.quadraticCurveTo(22, 58, 26, 22); g.quadraticCurveTo(40, 34, 50, 18);
  g.quadraticCurveTo(60, 34, 74, 22); g.quadraticCurveTo(78, 58, 50, 70); g.stroke();
  g.beginPath(); g.moveTo(50, 70); g.lineTo(50, 96); g.stroke();
  g.beginPath(); g.moveTo(50, 86); g.quadraticCurveTo(66, 84, 72, 72); g.stroke();
}
function drawLaser(g) {
  g.save(); g.translate(50, 30); g.rotate(-0.35);
  g.beginPath(); g.roundRect ? g.roundRect(-12, -26, 24, 48, 6) : g.rect(-12, -26, 24, 48); g.stroke();
  g.restore();
  [[44, 58, 30, 92], [50, 58, 50, 96], [56, 58, 70, 92]].forEach(([a, b, c, d]) => { g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); });
  star(g, 84, 70, 8);
}
function drawTattoo(g) {
  g.setLineDash([7, 7]);
  g.beginPath(); g.moveTo(50, 88); g.bezierCurveTo(10, 60, 14, 22, 36, 20); g.bezierCurveTo(44, 20, 50, 28, 50, 34);
  g.bezierCurveTo(50, 28, 56, 20, 64, 20); g.bezierCurveTo(86, 22, 90, 60, 50, 88); g.stroke();
  g.setLineDash([]); star(g, 82, 16, 11); star(g, 18, 82, 7);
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

// ---------- Interaction ----------
const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
window.addEventListener('pointermove', (e) => {
  mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
  mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
}, { passive: true });

// Drag on empty space to turn the crown (mouse/pen); touch keeps normal scrolling
let dragging = false, velY = 0, velX = 0, dragX = 0, dragY = 0, tilt = 0;
const blocked = 'a,button,input,select,textarea,label,form,.card,.item,.chip,.ftag,.btn,.photo,.blend-photo,p,h1,h2,h3,h4,li,span,img,iframe,.nav-links,.menu-tools';
window.addEventListener('pointerdown', (e) => {
  if (e.pointerType === 'touch' || e.button !== 0 || (e.target.closest && e.target.closest(blocked))) return;
  dragging = true; dragX = e.clientX; dragY = e.clientY;
  document.body.style.cursor = 'grabbing'; document.body.style.userSelect = 'none';
});
window.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  velY += (e.clientX - dragX) * 0.0022; velX += (e.clientY - dragY) * 0.0012;
  dragX = e.clientX; dragY = e.clientY;
});
const endDrag = () => { if (!dragging) return; dragging = false; document.body.style.cursor = ''; document.body.style.userSelect = ''; };
window.addEventListener('pointerup', endDrag); window.addEventListener('pointercancel', endDrag);

let scrollY = window.scrollY, lastScroll = scrollY;
window.addEventListener('scroll', () => {
  scrollY = window.scrollY;
  velY += (scrollY - lastScroll) * 0.0003;
  lastScroll = scrollY;
}, { passive: true });

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  layout();
});

// Centre stage on the home page; pushed aside on inner pages so text stays readable
const isHome = document.body.dataset.page === 'home';
let orbitR = ORBIT;
function layout() {
  const w = window.innerWidth;
  if (isHome) { hero.position.set(0, w < 760 ? -0.1 : -0.35, -2.2); hero.scale.setScalar(w < 760 ? 0.62 : 1); }
  else { hero.position.set(w < 760 ? 0 : 4.4, w < 760 ? 1.4 : 0.1, -3.4); hero.scale.setScalar(w < 760 ? 0.55 : 0.8); }
  orbitR = w < 760 ? ORBIT * 0.92 : ORBIT;
}
layout();

// ---------- Loop ----------
const clock = new THREE.Clock();
let running = true;
document.addEventListener('visibilitychange', () => { running = !document.hidden; if (running) { clock.getDelta(); tick(); } });
const v = new THREE.Vector3();

function tick() {
  if (!running) return;
  const dt = Math.min(clock.getDelta(), 0.05);
  const t = clock.elapsedTime;
  const speed = reduce ? 0.15 : 1;

  mouse.x += (mouse.tx - mouse.x) * 0.04;
  mouse.y += (mouse.ty - mouse.y) * 0.04;

  // Crown turns slowly, visitor can spin it with inertia
  spin.rotation.y += 0.16 * speed * dt + velY;
  tilt = tilt * 0.95 + velX;
  spin.rotation.x = 0.12 + Math.max(-0.3, Math.min(0.3, tilt));
  velY *= 0.94; velX *= 0.9;
  crown.position.y = -0.75 + Math.sin(t * 0.9) * 0.06 * speed;

  hero.rotation.y = mouse.x * 0.22;
  hero.rotation.x = mouse.y * 0.1;

  amethyst.emissiveIntensity = 0.38 + Math.sin(t * 1.6) * 0.12;
  innerLight.intensity = 0.55 + Math.sin(t * 1.3) * 0.15;
  crownGlow.material.opacity = 0.18 + Math.sin(t * 1.1) * 0.05;

  // Glints hop between jewels and pearls
  glints.forEach((g) => {
    g.life += dt * speed;
    if (g.life >= 1) { g.life = -Math.random() * 2.5; g.target = null; }
    if (g.life >= 0 && !g.target) g.target = glintSpots[(Math.random() * glintSpots.length) | 0];
    if (g.target) {
      g.target.getWorldPosition(tmpV); g.sp.position.copy(tmpV);
      const k = Math.sin(g.life * Math.PI), sc = 0.55 * k * hero.scale.x;
      g.sp.scale.set(sc, sc, 1); g.sp.material.rotation = g.life * 1.2; g.sp.material.opacity = k;
    } else g.sp.material.opacity = 0;
  });

  // Sparkles rise and fade
  for (let i = 0; i < SP; i++) {
    if (spLife[i] > 0 && spLife[i] < 1) {
      spLife[i] += dt * 0.32 * speed; spPos[i * 3 + 1] += spVel[i] * dt * speed;
      if (spLife[i] >= 1) { spLife[i] = 0; spPos[i * 3 + 1] = -99; }
    } else if (Math.random() < 0.02) spawnSparkle(i);
  }
  spGeo.attributes.position.needsUpdate = true; spGeo.attributes.aLife.needsUpdate = true;
  pool.material.opacity = 0.28 + Math.sin(t * 1.4) * 0.07;
  plinth2.rotation.z = t * 0.2;

  // Medallions orbit the crown, dimming and shrinking as they pass behind it
  medals.forEach((m) => {
    const a = m.phase + t * m.speed * speed, R2 = orbitR * m.rr;
    const x = (Math.cos(a) * m.u.x + Math.sin(a) * m.w.x) * R2;
    const y = (Math.cos(a) * m.u.y + Math.sin(a) * m.w.y) * R2 * 0.82 + 0.25;
    const z = (Math.cos(a) * m.u.z + Math.sin(a) * m.w.z) * R2;
    m.sp.position.set(x, y, z); m.glow.position.set(x, y, z - 0.05);
    const front = (z / orbitR + 1) / 2;                 // 0 behind → 1 in front
    const s = 0.55 + front * 0.33;
    m.sp.scale.set(s, s, 1); m.glow.scale.setScalar(s * 1.9);
    m.sp.material.opacity = 0.35 + front * 0.65;
    m.glow.material.opacity = 0.08 + front * 0.3;
    m.sp.renderOrder = front > 0.5 ? 3 : 0;
  });

  dustGold.material.uniforms.uTime.value = t * speed;
  dustViolet.material.uniforms.uTime.value = t * speed;
  dustGold.rotation.y = t * 0.01 * speed;
  dustViolet.rotation.y = -t * 0.015 * speed;

  const sp = scrollY / Math.max(1, document.body.scrollHeight - window.innerHeight);
  camera.position.x = mouse.x * 0.6;
  camera.position.y = 0.6 - mouse.y * 0.4 - sp * 2;
  camera.lookAt(0, -sp * 2, 0);

  keyLight.position.x = Math.cos(t * 0.4) * 5;
  keyLight.position.z = Math.sin(t * 0.4) * 5;

  renderer.render(scene, camera);
  requestAnimationFrame(tick);
}
tick();
document.documentElement.classList.add('has-3d');
})();
