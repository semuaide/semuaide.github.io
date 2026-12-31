const INTRO_KEY = "koridor404-intro-v1";
const HALF_W = 1.45;
const FORCED_FLOORS = new Set([2, 3, 5, 7]);
const PLAYER_R = 0.28;

const CLASSIC_ANOMALIES = [
  { id: "redlight", name: "Lampu Merah", hint: "Seluruh koridor menyala merah." },
  { id: "ajar404", name: "Pintu 404 Terbuka", hint: "Pintu 404 terbuka lebar dan ada tangan di celahnya." },
  { id: "mannequin", name: "Manekin di Sudut", hint: "Manekin berdiri menggantikan tanaman." },
  { id: "window", name: "Sosok di Jendela", hint: "Sosok menatap dari balik jendela." },
  { id: "guestwall", name: "Tamu Menghadap Dinding", hint: "Seorang tamu berdiri diam menghadap dinding." },
  { id: "childdoor", name: "Anak di Depan Pintu", hint: "Seorang anak berdiri diam di depan pintu." },
  { id: "bellboy", name: "Bellboy Tanpa Wajah", hint: "Bellboy berdiri di lorong tanpa wajah." },
  { id: "wheelchair", name: "Kursi Roda Bergerak", hint: "Kursi roda meluncur sendiri di lorong." },
  { id: "pergi", name: "Tulisan PERGI", hint: "Tulisan merah PERGI memenuhi dinding." },
  { id: "lightchase", name: "Lampu Padam Berurutan", hint: "Lampu padam satu per satu menuju kamu." },
  { id: "shadowwall", name: "Bayangan Raksasa", hint: "Bayangan besar bergerak di dinding." },
  { id: "redeyes", name: "Mata Merah di Ujung", hint: "Sepasang mata merah menyala di ujung lorong." },
  { id: "floatghost", name: "Hantu Melayang", hint: "Sosok pucat melayang di ujung lorong." },
  { id: "peekdoor", name: "Sosok Mengintip", hint: "Seseorang mengintip dari balik pintu lalu bersembunyi." },
  { id: "handsdoor", name: "Tangan dari Bawah Pintu", hint: "Banyak tangan keluar dari bawah pintu." },
];

const NIGHT_ANOMALIES = [
  { id: "knock", name: "Ketukan di Pintu 404", hint: "Ketukan keras dari balik pintu 404." },
  { id: "shadow", name: "Bayangan Panjang", hint: "Bayangan manusia terjulur di lantai." },
  { id: "lightgreen", name: "Lampu Hijau", hint: "Koridor berubah hijau dan redup." },
  { id: "footprints", name: "Jejak Merah", hint: "Jejak kaki merah basah memenuhi lantai." },
  { id: "farfigure", name: "Sosok di Ujung", hint: "Sosok gelap berdiri di depan lift." },
  { id: "ceilinghand", name: "Tangan di Plafon", hint: "Tangan pucat besar menempel di langit-langit." },
  { id: "doorslowopen", name: "Pintu Terbuka Sendiri", hint: "Pintu terbuka pelan tanpa ada orang." },
  { id: "phonering", name: "Telepon Berdering", hint: "Telepon berdering dari kamar yang gelap." },
  { id: "kuntilanak", name: "Hantu Bergaun Putih", hint: "Perempuan bergaun putih berdiri di tengah lorong." },
  { id: "pocong", name: "Sosok Terbungkus", hint: "Sosok terbungkus kain berdiri kaku." },
  { id: "ceilingcrawl", name: "Sosok di Langit-langit", hint: "Seseorang merayap di langit-langit." },
  { id: "behindyou", name: "Hantu di Belakang", hint: "Saat berbalik, ada hantu di belakangmu." },
  { id: "windowhang", name: "Siluet di Jendela", hint: "Siluet tergantung di balik kaca jendela." },
  { id: "tallshadow", name: "Bayangan Tinggi", hint: "Bayangan tinggi berjalan di dinding." },
  { id: "blackdress", name: "Perempuan Bergaun Hitam", hint: "Perempuan bergaun hitam berdiri tanpa bergerak." },
];

const POOLS = {
  klasik: CLASSIC_ANOMALIES,
  malam: NIGHT_ANOMALIES,
  pengamat: CLASSIC_ANOMALIES.concat(NIGHT_ANOMALIES),
};

function poolFor(mode) { return POOLS[mode] || CLASSIC_ANOMALIES; }
function idsFor(mode) { return poolFor(mode).map((a) => a.id); }
function foundKey(mode) { return `koridor404-found-${mode || "klasik"}`; }
function loadFound(mode) {
  try {
    const raw = JSON.parse(localStorage.getItem(foundKey(mode)) || "[]");
    return Array.isArray(raw) ? raw.filter((id) => idsFor(mode).includes(id)) : [];
  } catch { return []; }
}
function saveFound(mode, id) {
  if (!idsFor(mode).includes(id)) return loadFound(mode);
  const next = Array.from(new Set(loadFound(mode).concat(id)));
  try { localStorage.setItem(foundKey(mode), JSON.stringify(next)); } catch {}
  return next;
}
function migrateFound() {
  for (const mode of ["klasik", "malam", "pengamat"]) {
    try { localStorage.setItem(foundKey(mode), JSON.stringify(loadFound(mode))); } catch {}
  }
}

function waitGame() {
  return new Promise((resolve) => {
    const tick = () => window.__k404?.game?.corridor?.scene ? resolve(window.__k404.game) : requestAnimationFrame(tick);
    tick();
  });
}
function findSample(scene, pred) {
  let sample = null;
  scene.traverse((obj) => { if (!sample && pred(obj)) sample = obj; });
  return sample;
}
function hairTexture(game) {
  return canvasTexture(game, (g, c) => {
    g.clearRect(0, 0, c.width, c.height);
    for (let i = 0; i < 70; i++) {
      const x = 6 + Math.random() * (c.width - 12);
      const top = Math.random() * 36;
      const len = c.height * (0.58 + Math.random() * 0.4);
      const shade = 8 + Math.floor(Math.random() * 26);
      g.strokeStyle = `rgba(${shade},${shade + 1},${shade + 8},${0.72 + Math.random() * 0.28})`;
      g.lineWidth = 1.4 + Math.random() * 2.6;
      g.beginPath();
      g.moveTo(x, top);
      g.bezierCurveTo(x + (Math.random() - 0.5) * 16, len * 0.35, x + (Math.random() - 0.5) * 22, len * 0.7, x + (Math.random() - 0.5) * 18, top + len);
      g.stroke();
    }
    for (let i = 0; i < 28; i++) {
      const x = 10 + Math.random() * (c.width - 20);
      g.strokeStyle = `rgba(70,78,92,${0.18 + Math.random() * 0.22})`;
      g.lineWidth = 1;
      g.beginPath();
      g.moveTo(x, 6);
      g.quadraticCurveTo(x + 6, c.height * 0.5, x - 4, c.height * (0.7 + Math.random() * 0.25));
      g.stroke();
    }
    const fade = g.createLinearGradient(0, c.height * 0.72, 0, c.height);
    fade.addColorStop(0, "rgba(0,0,0,0)");
    fade.addColorStop(1, "rgba(0,0,0,0.15)");
    g.globalCompositeOperation = "destination-out";
    g.fillStyle = fade;
    g.fillRect(0, c.height * 0.78, c.width, c.height * 0.22);
    g.globalCompositeOperation = "source-over";
  }, 256, 512);
}

function canvasTexture(game, draw, w = 512, h = 256) {
  const canvas = document.createElement("canvas");
  canvas.width = w; canvas.height = h;
  draw(canvas.getContext("2d"), canvas);
  const src = game.corridor.windowPane.material.map;
  const tex = new src.constructor(canvas);
  tex.needsUpdate = true;
  if (src.colorSpace) tex.colorSpace = src.colorSpace;
  return tex;
}
function makeFactory(game) {
  const scene = game.corridor.scene;
  const boxSample = findSample(scene, (o) => o.isMesh && o.geometry?.type === "BoxGeometry");
  const planeSample = findSample(scene, (o) => o.isMesh && o.geometry?.type === "PlaneGeometry");
  const sphereSample = findSample(scene, (o) => o.isMesh && o.geometry?.type === "SphereGeometry") || boxSample;
  const cylSample = findSample(scene, (o) => o.isMesh && o.geometry?.type === "CylinderGeometry") || boxSample;
  const capSample = findSample(scene, (o) => o.isMesh && o.geometry?.type === "CapsuleGeometry");
  const torusSample = findSample(scene, (o) => o.isMesh && o.geometry?.type === "TorusGeometry");
  const basicSample = findSample(scene, (o) => o.isMesh && o.material?.isMeshBasicMaterial);
  const Mesh = boxSample.constructor;
  const Mat = boxSample.material.constructor;
  const mat = (opts) => {
    try { return new Mat(opts); }
    catch {
      const m = boxSample.material.clone();
      if (opts.color != null && m.color) m.color.set(opts.color);
      if (opts.map) { m.map = opts.map; m.needsUpdate = true; }
      if (opts.emissive != null && m.emissive) m.emissive.set(opts.emissive);
      if (opts.emissiveIntensity != null) m.emissiveIntensity = opts.emissiveIntensity;
      if (opts.transparent != null) m.transparent = opts.transparent;
      if (opts.opacity != null) m.opacity = opts.opacity;
      if (opts.depthWrite != null) m.depthWrite = opts.depthWrite;
      if (opts.alphaTest != null) m.alphaTest = opts.alphaTest;
      if (opts.side != null) m.side = opts.side;
      if (opts.roughness != null) m.roughness = opts.roughness;
      if (opts.metalness != null) m.metalness = opts.metalness;
      return m;
    }
  };
  const glow = (color, opacity = 1) => {
    if (basicSample) {
      const m = basicSample.material.clone();
      if (m.color) m.color.set(color);
      m.transparent = opacity < 1;
      m.opacity = opacity;
      m.depthWrite = opacity >= 1;
      m.blending = opacity < 1 ? 2 : m.blending;
      return m;
    }
    return mat({ color, emissive: color, emissiveIntensity: 2.4, transparent: opacity < 1, opacity });
  };
  const finish = (mesh, shadow = true) => {
    mesh.castShadow = shadow;
    mesh.receiveShadow = shadow;
    return mesh;
  };
  return {
    Mesh, Group: game.corridor.plant.constructor,
    box(w, h, d, color, emissive, opts = {}) {
      const mesh = new Mesh(new boxSample.geometry.constructor(w, h, d), mat({
        color, emissive: emissive ?? 0x000000, emissiveIntensity: emissive ? 0.28 : 0, roughness: opts.roughness ?? 0.72,
        transparent: !!opts.transparent, opacity: opts.opacity ?? 1, depthWrite: opts.depthWrite ?? !opts.transparent,
      }));
      return finish(mesh, opts.shadow !== false);
    },
    sphere(r, color, emissive, opts = {}) {
      const geo = sphereSample.geometry.type === "SphereGeometry"
        ? new sphereSample.geometry.constructor(r, opts.seg ?? 12, opts.seg ?? 10)
        : new boxSample.geometry.constructor(r * 1.6, r * 1.6, r * 1.6);
      const mesh = new Mesh(geo, mat({
        color, emissive: emissive ?? 0x000000, emissiveIntensity: emissive ? (opts.glow ?? 0.55) : 0, roughness: opts.roughness ?? 0.62,
        transparent: !!opts.transparent, opacity: opts.opacity ?? 1, depthWrite: opts.depthWrite ?? !opts.transparent,
      }));
      return finish(mesh, opts.shadow !== false);
    },
    cyl(rt, rb, h, color, emissive, opts = {}) {
      const geo = cylSample.geometry.type === "CylinderGeometry"
        ? new cylSample.geometry.constructor(rt, rb, h, opts.seg ?? 10)
        : new boxSample.geometry.constructor(Math.max(rt, rb) * 2, h, Math.max(rt, rb) * 2);
      const mesh = new Mesh(geo, mat({
        color, emissive: emissive ?? 0x000000, emissiveIntensity: emissive ? 0.32 : 0, roughness: 0.7,
        transparent: !!opts.transparent, opacity: opts.opacity ?? 1, depthWrite: opts.depthWrite ?? !opts.transparent, side: opts.side ?? 0,
      }));
      return finish(mesh, opts.shadow !== false);
    },
    capsule(r, len, color, opts = {}) {
      const geo = capSample
        ? new capSample.geometry.constructor(r, len, 3, 7)
        : new cylSample.geometry.constructor(r, r, len + r * 2, 8);
      const mesh = new Mesh(geo, mat({
        color, emissive: opts.emissive ?? 0x000000, emissiveIntensity: opts.emissive ? 0.22 : 0, roughness: 0.68,
        transparent: !!opts.transparent, opacity: opts.opacity ?? 1, depthWrite: opts.depthWrite ?? !opts.transparent,
      }));
      return finish(mesh, opts.shadow !== false);
    },
    torus(r, tube, color) {
      const geo = torusSample
        ? new torusSample.geometry.constructor(r, tube, 6, 12)
        : new cylSample.geometry.constructor(r, r, tube * 2, 8);
      return finish(new Mesh(geo, mat({ color, roughness: 0.8 })), false);
    },
    plane(w, h, map, color = 0xffffff, cutout = false) {
      const mesh = new Mesh(new planeSample.geometry.constructor(w, h), mat({
        map, color, roughness: 0.75, transparent: cutout || !map, opacity: map && !cutout ? 1 : 0.94, alphaTest: cutout ? 0.35 : 0, side: 2,
      }));
      if (cutout && mesh.material) {
        mesh.material.transparent = true;
        mesh.material.alphaTest = 0.35;
        mesh.material.side = 2;
        mesh.material.needsUpdate = true;
      }
      return mesh;
    },
    card(w, h, color, opacity = 1) {
      const mesh = new Mesh(new planeSample.geometry.constructor(w, h), mat({
        color, roughness: 0.9, transparent: opacity < 1, opacity, side: 2, depthWrite: opacity > 0.85,
      }));
      mesh.castShadow = false;
      return mesh;
    },
    hairCard(w, h, map) {
      const mesh = new Mesh(new planeSample.geometry.constructor(w, h), mat({
        map, color: 0xffffff, roughness: 0.28, metalness: 0.22,
        emissive: 0x10141c, emissiveIntensity: 0.22,
        transparent: true, alphaTest: 0.22, side: 2, depthWrite: false,
      }));
      mesh.castShadow = false;
      return mesh;
    },
    glowPlane(w, h, color) {
      const material = basicSample ? basicSample.material.clone() : mat({ color, emissive: color, emissiveIntensity: 1.4 });
      if (material.color) material.color.set(color);
      const mesh = new Mesh(new planeSample.geometry.constructor(w, h), material);
      mesh.castShadow = false;
      return mesh;
    },
    ink(w, h, d) {
      const material = basicSample ? basicSample.material.clone() : mat({ color: 0x020204 });
      if (material.color) material.color.set(0x030306);
      material.map = null;
      material.needsUpdate = true;
      const mesh = new Mesh(new boxSample.geometry.constructor(w, h, d), material);
      mesh.castShadow = false;
      return mesh;
    },
    glowSphere(r, color, opacity = 1) {
      const geo = sphereSample.geometry.type === "SphereGeometry"
        ? new sphereSample.geometry.constructor(r, 10, 8)
        : new boxSample.geometry.constructor(r * 1.6, r * 1.6, r * 1.6);
      const mesh = new Mesh(geo, glow(color, opacity));
      mesh.castShadow = false;
      return mesh;
    },
  };
}

function addMesh(group, mesh, x, y, z) {
  mesh.position.set(x, y, z);
  group.add(mesh);
  return mesh;
}

function shadeCloth(mesh, amp) {
  const mat = mesh.material;
  if (!mat) return mesh;
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = { value: 0 };
    shader.uniforms.uAmp = { value: amp };
    shader.vertexShader = `uniform float uTime;\nuniform float uAmp;\n${shader.vertexShader}`.replace(
      "#include <begin_vertex>",
      `#include <begin_vertex>
      float hem = smoothstep(0.15, -0.55, position.y);
      transformed.x += sin(uTime * 1.35 + position.y * 4.0) * uAmp * hem;
      transformed.z += cos(uTime * 1.1 + position.x * 3.0) * uAmp * 0.55 * hem;`
    );
    mesh.userData.shader = shader;
  };
  mat.customProgramCacheKey = () => `k404-sway-${amp}`;
  mat.needsUpdate = true;
  return mesh;
}

function hollowEyes(F, head, h, y, z) {
  addMesh(head, F.sphere(0.028 * h, 0x070605, 0, { shadow: false }), -0.038 * h, y, z);
  addMesh(head, F.sphere(0.028 * h, 0x070605, 0, { shadow: false }), 0.038 * h, y, z);
  addMesh(head, F.sphere(0.016 * h, 0x010101, 0, { shadow: false }), -0.038 * h, y, z + 0.012 * h);
  addMesh(head, F.sphere(0.016 * h, 0x010101, 0, { shadow: false }), 0.038 * h, y, z + 0.012 * h);
}

function makePerson(F, opts = {}) {
  const g = new F.Group();
  const cloth = opts.cloth ?? 0x2a2420;
  const skin = opts.skin ?? 0xb7b1aa;
  const h = opts.scale ?? 1;
  const glow = opts.glow ?? 0x000000;
  const pants = opts.pants ?? cloth;
  const sleeve = opts.sleeve ?? cloth;
  const thin = opts.thin ? 0.82 : 1;
  if (!opts.float) {
    addMesh(g, F.box(0.09 * h, 0.045 * h, 0.2 * h, opts.shoe ?? 0x14110e), -0.075 * h, 0.03 * h, 0.03 * h);
    addMesh(g, F.box(0.09 * h, 0.045 * h, 0.2 * h, opts.shoe ?? 0x14110e), 0.075 * h, 0.03 * h, 0.03 * h);
  }
  if (!opts.dress) {
    addMesh(g, F.capsule(0.048 * h * thin, 0.52 * h, pants), -0.075 * h, 0.4 * h, 0);
    addMesh(g, F.capsule(0.048 * h * thin, 0.52 * h, pants), 0.075 * h, 0.4 * h, 0);
  }
  const torso = new F.Group();
  torso.position.y = 0.78 * h;
  g.add(torso);
  addMesh(torso, F.capsule(0.11 * h * thin, 0.28 * h, cloth, { emissive: glow }), 0, 0.22 * h, 0);
  addMesh(torso, F.box(0.28 * h * thin, 0.1 * h, 0.12 * h, cloth, glow), 0, 0.4 * h, 0);
  addMesh(g, F.capsule(0.032 * h, 0.08 * h, skin), 0, 1.28 * h, 0.01);
  const armL = addMesh(g, F.capsule(0.028 * h * thin, 0.42 * h, sleeve), -0.2 * h, 0.98 * h, 0.01);
  const armR = addMesh(g, F.capsule(0.028 * h * thin, 0.42 * h, sleeve), 0.2 * h, 0.98 * h, 0.01);
  armL.rotation.z = 0.08;
  armR.rotation.z = -0.08;
  addMesh(g, F.sphere(0.032 * h, skin, glow, { shadow: false }), -0.22 * h, 0.7 * h, 0.03);
  addMesh(g, F.sphere(0.032 * h, skin, glow, { shadow: false }), 0.22 * h, 0.7 * h, 0.03);
  const panels = [];
  if (opts.dress) {
    const dress = shadeCloth(F.cyl(0.13 * h, 0.28 * h, 0.92 * h, opts.dress, glow, { side: 2, transparent: !!opts.sheer, opacity: opts.sheer ? 0.88 : 1 }), 0.035 * h);
    addMesh(g, dress, 0, 0.52 * h, 0);
    panels.push(dress);
    for (let i = 0; i < 5; i++) {
      const rag = shadeCloth(F.card(0.07 * h, 0.28 * h, opts.dress, opts.sheer ? 0.8 : 0.96), 0.05);
      const a = -0.7 + i * 0.35;
      rag.position.set(Math.sin(a) * 0.2 * h, 0.16 * h, Math.cos(a) * 0.16 * h);
      rag.rotation.y = a;
      g.add(rag);
      panels.push(rag);
    }
  }
  const head = new F.Group();
  head.position.set(0, 1.4 * h, 0.01);
  g.add(head);
  if (opts.flatFace) {
    const face = addMesh(head, F.sphere(0.1 * h, 0xd9d3cb, 0x221c18, { glow: 0.18 }), 0, 0.12 * h, 0.01);
    face.scale.set(0.92, 1.18, 0.42);
  } else if (opts.face !== false) {
    const skull = addMesh(head, F.sphere(0.092 * h, skin, glow, { glow: 0.2 }), 0, 0.12 * h, 0.01);
    skull.scale.set(0.86, 1.22, 0.9);
    addMesh(head, F.box(0.11 * h, 0.018 * h, 0.03 * h, skin), 0, 0.16 * h, 0.07 * h);
    hollowEyes(F, head, h, 0.13 * h, 0.075 * h);
    addMesh(head, F.box(0.028 * h, 0.01 * h, 0.012 * h, 0x3a3030), 0, 0.055 * h, 0.08 * h);
  } else {
    const skull = addMesh(head, F.sphere(0.09 * h, 0x0c0c10), 0, 0.12 * h, 0.01);
    skull.scale.set(0.86, 1.2, 0.9);
  }
  const hair = [];
  if (opts.hair && opts.veilFace && opts.hairMap) {
    const mass = new F.Group();
    head.add(mass);
    addMesh(mass, F.sphere(0.1 * h, 0x07080c, 0x10141c, { glow: 0.18, shadow: false }), 0, 0.17 * h, -0.02 * h).scale.set(1.02, 0.72, 0.92);
    for (let i = 0; i < 22; i++) {
      const card = F.hairCard((0.085 + (i % 4) * 0.01) * h, (1.05 + (i % 5) * 0.04) * h, opts.hairMap);
      const t = i / 21;
      const ang = -1.35 + t * 2.7;
      card.position.set(Math.sin(ang) * 0.09 * h, -0.34 * h, Math.cos(ang) * 0.07 * h);
      card.rotation.y = ang;
      card.rotation.z = Math.sin(ang) * 0.08;
      mass.add(card);
      hair.push(card);
    }
    for (let i = 0; i < 8; i++) {
      const veil = F.hairCard(0.07 * h, (0.7 + (i % 3) * 0.06) * h, opts.hairMap);
      const x = (-0.12 + i * 0.034) * h;
      if (i === 4) continue;
      veil.position.set(x, -0.14 * h, 0.1 * h);
      veil.rotation.y = x * 1.4;
      veil.rotation.z = (i - 3.5) * 0.03;
      mass.add(veil);
      hair.push(veil);
    }
    mass.userData.sway = true;
    hair.mass = mass;
  } else if (opts.hair) {
    addMesh(head, F.sphere(0.1 * h, opts.hair, 0, { shadow: false }), 0, 0.16 * h, -0.02 * h).scale.set(0.95, 0.7, 0.9);
    addMesh(g, F.card(0.18 * h, 0.62 * h, opts.hair, 0.96), 0, 1.08 * h, -0.08 * h);
  }
  if (opts.cap) {
    addMesh(head, F.cyl(0.1 * h, 0.105 * h, 0.045 * h, opts.cap), 0, 0.24 * h, 0);
    addMesh(head, F.box(0.16 * h, 0.016 * h, 0.1 * h, opts.cap), 0, 0.21 * h, 0.06 * h);
  }
  g.userData.rig = { head, torso, panels, hair, hairMass: hair.mass || null, arms: [armL, armR] };
  g.userData.looked = false;
  g.userData.jitter = 0;
  g.visible = false;
  return g;
}

function makeShadow(F, scale = 1.6) {
  const g = makePerson(F, { cloth: 0x050507, skin: 0x050507, face: false, scale, thin: true, shoe: 0x050507 });
  g.traverse((obj) => {
    if (!obj.material) return;
    obj.material = obj.material.clone();
    obj.material.transparent = true;
    obj.material.opacity = 0.96;
    if (obj.material.color) obj.material.color.set(0x07070c);
    if (obj.material.emissive) { obj.material.emissive.set(0x2a3140); obj.material.emissiveIntensity = 0.55; }
    obj.material.depthWrite = false;
    obj.material.roughness = 1;
  });
  const shell = makePerson(F, { cloth: 0x020203, skin: 0x020203, face: false, scale: scale * 1.06, thin: true, shoe: 0x020203 });
  shell.traverse((obj) => {
    if (!obj.material) return;
    obj.material = obj.material.clone();
    obj.material.transparent = true;
    obj.material.opacity = 0.16;
    obj.material.depthWrite = false;
  });
  shell.visible = true;
  g.add(shell);
  g.visible = false;
  return g;
}

function makeKuntilanak(F, hairMap) {
  const g = makePerson(F, {
    cloth: 0xe7e2da, skin: 0xd5d0c8, dress: 0xefeae2, hair: 0x0b0908, hairMap, glow: 0x3a332c,
    veilFace: true, sheer: true, thin: true, float: true,
  });
  g.position.y = 0.1;
  return g;
}

function inkify(mesh) {
  const src = mesh.material;
  if (src?.clone) {
    mesh.material = src.clone();
    mesh.material.color?.set(0x020204);
    if (mesh.material.emissive) mesh.material.emissive.set(0x000000);
    mesh.material.map = null;
    mesh.material.roughness = 1;
  }
  mesh.castShadow = false;
  return mesh;
}

function makeHangSilhouette(F) {
  const g = new F.Group();
  addMesh(g, inkify(F.cyl(0.012, 0.012, 0.72, 0x020204, 0, { shadow: false })), 0, 1.95, 0);
  const body = new F.Group();
  g.add(body);
  const head = inkify(F.sphere(0.11, 0x020204, 0, { shadow: false }));
  head.scale.set(0.85, 1.15, 0.8);
  addMesh(body, head, 0, 1.48, 0);
  addMesh(body, inkify(F.capsule(0.11, 0.42, 0x020204)), 0, 1.05, 0);
  const armL = addMesh(body, inkify(F.capsule(0.035, 0.5, 0x020204)), -0.16, 1.02, 0);
  const armR = addMesh(body, inkify(F.capsule(0.035, 0.5, 0x020204)), 0.16, 1.02, 0);
  armL.rotation.z = 0.12;
  armR.rotation.z = -0.12;
  addMesh(body, inkify(F.capsule(0.04, 0.55, 0x020204)), -0.06, 0.42, 0);
  addMesh(body, inkify(F.capsule(0.04, 0.55, 0x020204)), 0.06, 0.42, 0);
  g.userData.rig = { head: body, torso: body, panels: [], hair: [], arms: [] };
  g.userData.looked = false;
  g.userData.jitter = 0;
  g.visible = false;
  return g;
}

function makePocong(F) {
  const g = new F.Group();
  const shroud = shadeCloth(F.cyl(0.16, 0.24, 1.22, 0xe7e1d4, 0, { side: 2 }), 0.02);
  addMesh(g, shroud, 0, 0.68, 0);
  addMesh(g, F.torus(0.2, 0.018, 0x5c4a32), 0, 0.18, 0).rotation.x = Math.PI / 2;
  addMesh(g, F.torus(0.17, 0.016, 0x5c4a32), 0, 1.18, 0).rotation.x = Math.PI / 2;
  const head = new F.Group();
  head.position.set(0, 1.38, 0.01);
  g.add(head);
  addMesh(head, F.sphere(0.15, 0xefe8dc), 0, 0.08, 0).scale.set(0.92, 1.05, 0.9);
  addMesh(head, F.sphere(0.09, 0x1a1614, 0, { shadow: false }), 0, 0.06, 0.1).scale.set(1.05, 0.85, 0.45);
  const face = addMesh(head, F.sphere(0.07, 0xcfc6ba, 0x2a2420, { glow: 0.15, shadow: false }), 0, 0.06, 0.12);
  face.scale.set(0.9, 1.05, 0.4);
  hollowEyes(F, head, 0.85, 0.08, 0.145);
  addMesh(g, F.cyl(0.045, 0.07, 0.28, 0xd9d0c0), 0, 1.62, 0);
  addMesh(g, F.sphere(0.055, 0xcbbfae), 0, 1.78, 0);
  g.userData.rig = { head, torso: shroud, panels: [shroud], hair: [], arms: [] };
  g.userData.looked = false;
  g.userData.jitter = 0;
  g.visible = false;
  return g;
}

function makeCrawler(F) {
  const g = new F.Group();
  const cloth = 0x1c1816;
  const skin = 0xc9c2ba;
  addMesh(g, F.capsule(0.11, 0.42, cloth), 0, 0, 0).rotation.x = Math.PI / 2;
  const head = new F.Group();
  head.position.set(0, -0.06, 0.42);
  g.add(head);
  const skull = addMesh(head, F.sphere(0.09, skin, 0x2a2420, { glow: 0.16 }), 0, -0.02, 0.04);
  skull.scale.set(0.85, 1.15, 0.9);
  hollowEyes(F, head, 0.85, -0.02, 0.1);
  const limb = (x, z, back) => {
    const upper = addMesh(g, F.capsule(0.028, 0.28, cloth), x, 0.02, z);
    upper.rotation.z = x < 0 ? 1.15 : -1.15;
    upper.rotation.x = back ? -0.9 : 0.85;
    const lower = addMesh(g, F.capsule(0.022, 0.26, cloth), x * 1.35, -0.02, z + (back ? -0.16 : 0.16));
    lower.rotation.z = x < 0 ? -0.7 : 0.7;
    lower.rotation.x = back ? 1.15 : -1.05;
    addMesh(g, F.sphere(0.03, skin, 0, { shadow: false }), x * 1.45, -0.08, z + (back ? -0.28 : 0.28));
  };
  limb(-0.22, 0.16, false);
  limb(0.22, 0.16, false);
  limb(-0.16, -0.28, true);
  limb(0.16, -0.28, true);
  g.userData.rig = { head, torso: g, panels: [], hair: [], arms: [] };
  g.userData.looked = false;
  g.userData.jitter = 0;
  g.visible = false;
  return g;
}

function makeHand(F, scale = 1) {
  const hand = new F.Group();
  addMesh(hand, F.box(0.11 * scale, 0.04 * scale, 0.16 * scale, 0xe7ddd2), 0, 0.03 * scale, 0);
  for (let f = 0; f < 4; f++) {
    addMesh(hand, F.box(0.024 * scale, 0.024 * scale, 0.15 * scale, 0xe7ddd2), (-0.036 + f * 0.024) * scale, 0.028 * scale, 0.14 * scale);
  }
  addMesh(hand, F.box(0.026 * scale, 0.024 * scale, 0.08 * scale, 0xe7ddd2), 0.07 * scale, 0.028 * scale, 0.02 * scale);
  return hand;
}

const LOOK_FIGURES = ["guestwall", "childdoor", "bellboy", "kuntilanak", "pocong", "blackdress", "farfigure", "chasefigure", "floatghost", "peekdoor", "ceilingcrawl", "behindyou", "windowhang", "tallshadow", "shadowwall", "mannequin"];

function lookingAt(game, obj) {
  if (!obj?.visible) return false;
  const dx = obj.position.x - game.x;
  const dz = obj.position.z - game.z;
  const dist = Math.hypot(dx, dz);
  if (dist < 0.35 || dist > 16) return false;
  const fx = -Math.sin(game.yaw);
  const fz = -Math.cos(game.yaw);
  return (dx * fx + dz * fz) / dist > 0.74;
}

function tickFigure(fig, dt, time, game) {
  if (!fig?.visible || !fig.userData?.rig) return;
  const rig = fig.userData.rig;
  const breath = 1 + Math.sin(time * 1.6 + fig.position.z) * 0.018;
  if (rig.torso?.scale) rig.torso.scale.y = breath;
  fig.rotation.z = Math.sin(time * 0.7 + fig.position.x) * 0.015;
  if (rig.panels) rig.panels.forEach((panel, i) => {
    panel.rotation.z = Math.sin(time * 1.3 + i) * 0.05;
    if (panel.userData.shader) panel.userData.shader.uniforms.uTime.value = time;
  });
  if (rig.hairMass) {
    rig.hairMass.rotation.z = Math.sin(time * 1.05) * 0.045;
    rig.hairMass.rotation.x = Math.sin(time * 0.8) * 0.02;
  }
  if (rig.hair) rig.hair.forEach((strand, i) => { strand.rotation.z = Math.sin(time * 1.15 + i * 0.35) * 0.03; });
  if (Math.sin(time * 0.37 + fig.position.z) > 0.992 && rig.head) rig.head.rotation.z = 0.08;
  else if (rig.head) rig.head.rotation.z *= 0.9;
  const seen = lookingAt(game, fig);
  if (seen && rig.head) {
    const want = Math.atan2(game.x - fig.position.x, game.z - fig.position.z) - fig.rotation.y;
    let delta = want - rig.head.rotation.y;
    while (delta > Math.PI) delta -= Math.PI * 2;
    while (delta < -Math.PI) delta += Math.PI * 2;
    rig.head.rotation.y += delta * Math.min(1, dt * 1.15);
  }
  if (seen && !fig.userData.looked) {
    fig.userData.looked = true;
    fig.userData.jitter = 0.42;
    scare();
  }
  if (fig.userData.jitter > 0) {
    fig.userData.jitter -= dt;
    fig.rotation.y += Math.sin(fig.userData.jitter * 70) * 0.03;
    if (rig.head) rig.head.rotation.x = Math.sin(fig.userData.jitter * 55) * 0.08;
  } else if (rig.head) rig.head.rotation.x *= 0.85;
}

function scare() {
  unlockAudio();
  try { window.__k404?.audio?.sting?.(); } catch {}
}

function applyMood(game, id, hemi, ambient) {
  const scene = game.corridor.scene;
  const time = game.time || 0;
  const flicker = 0.94 + Math.sin(time * 13.5) * 0.035 + Math.sin(time * 29.0) * 0.018;
  if (scene.fog) {
    scene.fog.density = id === "redeyes" ? 0.085 : 0.062;
    scene.fog.color?.set(id === "redlight" ? 0x1a0808 : id === "lightgreen" ? 0x08140c : 0x0b0908);
  }
  if (scene.background?.set) scene.background.set(id === "redeyes" ? 0x050404 : 0x080706);
  if (game.renderer) game.renderer.toneMappingExposure = id === "redeyes" ? 0.62 : 0.76;
  if (hemi) hemi.intensity = id === "redeyes" ? 0.06 : 0.14;
  if (ambient) ambient.intensity = id === "redeyes" ? 0.03 : 0.07;
  if (id === "lightchase") return;
  const lights = game.corridor.lights || [];
  lights.forEach((light) => {
    if (id === "redlight") {
      light.color.setRGB(1, 0.28, 0.16);
      light.intensity = 3.5 * flicker;
    } else if (id === "lightgreen") {
      light.color.setRGB(0.28, 0.85, 0.36);
      light.intensity = 3.2 * flicker;
    } else if (id === "redeyes") {
      light.color.setRGB(0.55, 0.42, 0.32);
      light.intensity = 0.85 * flicker;
    } else {
      light.color.setHex(0xffd2a0);
      light.intensity = 3.45 * flicker;
      light.distance = 7.4;
    }
  });
  (game.corridor.tubes || []).forEach((tube) => {
    if (!tube.material) return;
    if (id === "redlight") {
      tube.material.emissive?.setRGB(1, 0.22, 0.12);
      tube.material.emissiveIntensity = 0.7;
    } else if (id === "lightgreen") {
      tube.material.emissive?.setRGB(0.3, 0.9, 0.38);
      tube.material.emissiveIntensity = 0.75;
    } else if (id === "redeyes") {
      tube.material.emissiveIntensity = 0.08;
    } else {
      tube.material.emissive?.set(0xffe0b4);
      tube.material.emissiveIntensity = 0.78;
    }
  });
}

function makeWorld(game) {
  const F = makeFactory(game);
  const hairMap = hairTexture(game);
  const scene = game.corridor.scene;
  const figures = {};
  const place = (id, obj, x, y, z, ry = 0) => {
    obj.position.set(x, y, z);
    obj.rotation.y = ry;
    obj.visible = false;
    scene.add(obj);
    figures[id] = obj;
    return obj;
  };

  const always = [];
  const keep = (name, mesh, x, y, z, ry = 0) => {
    mesh.position.set(x, y, z);
    mesh.rotation.y = ry;
    mesh.visible = true;
    scene.add(mesh);
    figures[name] = mesh;
    always.push(name);
    return mesh;
  };
  keep("extinguisher", F.box(0.16, 0.62, 0.16, 0xb3261e), HALF_W - 0.18, 0.55, -5.4);
  keep("extinguisherCap", F.box(0.08, 0.1, 0.08, 0x222222), HALF_W - 0.18, 0.9, -5.4);
  keep("exitSign", F.plane(0.9, 0.28, canvasTexture(game, (g) => {
    g.fillStyle = "#0d3b24"; g.fillRect(0, 0, 512, 256);
    g.fillStyle = "#d8ffe6"; g.font = "bold 92px sans-serif"; g.textAlign = "center";
    g.fillText("KELUAR", 256, 160);
  })), 0, 2.58, -3.15, Math.PI);
  keep("photo", F.plane(0.52, 0.66, canvasTexture(game, (g) => {
    g.fillStyle = "#d9c7a2"; g.fillRect(0, 0, 256, 256);
    g.fillStyle = "#3a2a1c"; g.beginPath(); g.arc(128, 100, 42, 0, Math.PI * 2); g.fill();
    g.fillRect(78, 150, 100, 80);
  })), -HALF_W + 0.04, 1.55, -12.6, Math.PI / 2);
  keep("mirror", F.plane(0.7, 1.05, canvasTexture(game, (g) => {
    g.fillStyle = "#9aa7b0"; g.fillRect(0, 0, 256, 256);
    g.fillStyle = "#e7eef2"; g.fillRect(16, 16, 224, 224);
  })), HALF_W - 0.04, 1.58, -9.7, -Math.PI / 2);
  keep("tray", F.box(0.46, 0.04, 0.3, 0xcfc3a4), -0.85, 0.05, -6.8);

  place("guestwall", makePerson(F, { cloth: 0x2c3344, skin: 0xb7b1aa, pants: 0x232836 }), 0.72, 0, -7.4, Math.PI / 2);
  place("childdoor", makePerson(F, { cloth: 0x5a2828, skin: 0xc4beb6, pants: 0x2a2422, scale: 0.68, hair: 0x1a1412 }), -0.5, 0, -6.5, 0);
  place("bellboy", makePerson(F, { cloth: 0x7a1e1e, flatFace: true, cap: 0x641818, pants: 0x541616 }), -0.28, 0, -9.2, 0);
  place("floatghost", makePerson(F, { cloth: 0xd5dde4, skin: 0xd5dbe0, dress: 0xe4ebf0, hair: 0x1c2228, glow: 0x6d7c88, scale: 1.05, sheer: true, thin: true, float: true }), 0.05, 0.55, -16.8, 0);
  place("kuntilanak", makeKuntilanak(F, hairMap), -0.32, 0.08, -9.4, 0);
  place("pocong", makePocong(F), 0.38, 0, -11.6, 0);
  place("blackdress", makePerson(F, { cloth: 0x121016, skin: 0xbdb6ae, dress: 0x16141c, hair: 0x0c0a0e, sheer: true, thin: true }), 0.42, 0, -8.8, 0);
  place("farfigure", makePerson(F, { cloth: 0x141218, skin: 0x8d8680, scale: 1.08 }), 0.12, 0, -18.4, 0);
  place("chasefigure", makePerson(F, { cloth: 0xe4dfd6, skin: 0xd8d2ca, dress: 0xece7df, hair: 0x14100e, hairMap, glow: 0x6a5e52, scale: 1.12, veilFace: true, thin: true }), 0.02, 0, -17.2, 0);
  place("behindyou", makeKuntilanak(F, hairMap), 0, 0.06, -0.4, Math.PI);
  place("peekdoor", makePerson(F, { cloth: 0x243044, skin: 0xe4ddd4, pants: 0x1a2230, glow: 0x6a6258, scale: 1.12 }), 0.7, 0, -6.2, -0.4);
  place("ceilingcrawl", makeCrawler(F), 0.02, 2.18, -8.2, Math.PI);
  place("tallshadow", makeShadow(F, 1.9), 0.7, 0, -10.0, 0);

  const chair = new F.Group();
  addMesh(chair, F.box(0.5, 0.07, 0.46, 0x2c2c2c), 0, 0.52, 0);
  addMesh(chair, F.box(0.5, 0.62, 0.07, 0x242424), 0, 0.86, -0.22);
  addMesh(chair, F.box(0.46, 0.05, 0.18, 0x3a3a3a), 0, 0.28, 0.28);
  addMesh(chair, F.cyl(0.22, 0.22, 0.05, 0x111111), -0.3, 0.22, 0.02).rotation.z = Math.PI / 2;
  addMesh(chair, F.cyl(0.22, 0.22, 0.05, 0x111111), 0.3, 0.22, 0.02).rotation.z = Math.PI / 2;
  addMesh(chair, F.cyl(0.08, 0.08, 0.04, 0x1a1a1a), -0.22, 0.1, 0.28).rotation.z = Math.PI / 2;
  addMesh(chair, F.cyl(0.08, 0.08, 0.04, 0x1a1a1a), 0.22, 0.1, 0.28).rotation.z = Math.PI / 2;
  place("wheelchair", chair, 0.48, 0, -7.2, 0);

  const pergi = F.plane(2.15, 0.85, canvasTexture(game, (g) => {
    g.fillStyle = "#2a0505"; g.fillRect(0, 0, 512, 256);
    g.fillStyle = "#ff2a2a"; g.font = "bold 132px sans-serif"; g.textAlign = "center";
    g.fillText("PERGI", 256, 170);
  }));
  pergi.rotation.y = 0;
  place("pergi", pergi, 0, 2.05, -11.2);

  const shadow = makeShadow(F, 2.05);
  place("shadowwall", shadow, 0.62, 0, -8.6, 0);

  const eyes = new F.Group();
  addMesh(eyes, F.sphere(0.22, 0x070709, 0, { shadow: false }), 0, 0.02, -0.08);
  addMesh(eyes, F.glowSphere(0.07, 0xff2a22), -0.12, 0.04, 0.14);
  addMesh(eyes, F.glowSphere(0.07, 0xff2a22), 0.12, 0.04, 0.14);
  addMesh(eyes, F.glowSphere(0.16, 0xff1a14, 0.28), -0.12, 0.04, 0.14);
  addMesh(eyes, F.glowSphere(0.16, 0xff1a14, 0.28), 0.12, 0.04, 0.14);
  addMesh(eyes, F.glowSphere(0.28, 0xaa100c, 0.12), -0.12, 0.04, 0.12);
  addMesh(eyes, F.glowSphere(0.28, 0xaa100c, 0.12), 0.12, 0.04, 0.12);
  eyes.userData.looked = false;
  eyes.userData.jitter = 0;
  place("redeyes", eyes, 0, 1.52, -20.15);

  const hands = new F.Group();
  for (let i = 0; i < 6; i++) {
    const hx = -0.42 + i * 0.16;
    addMesh(hands, F.box(0.11, 0.07, 0.42, 0xf0e6da, 0x6a5848), hx, 0.06, 0.18);
    for (let f = 0; f < 4; f++) addMesh(hands, F.box(0.025, 0.025, 0.16, 0xf0e6da, 0x6a5848), hx - 0.04 + f * 0.026, 0.05, 0.46);
  }
  hands.scale.set(1.9, 1.9, 1.9);
  hands.userData.looked = false;
  hands.userData.jitter = 0;
  place("handsdoor", hands, 0.35, 0, -11.6, Math.PI);

  const hang = new F.Group();
  const glow = F.glowPlane(1.85, 2.45, 0xe7f4ff);
  glow.rotation.y = -Math.PI / 2;
  glow.position.set(0.05, 1.58, 0);
  hang.add(glow);
  addMesh(hang, F.box(0.07, 2.6, 0.07, 0x1a140f), 0.0, 1.58, -0.96);
  addMesh(hang, F.box(0.07, 2.6, 0.07, 0x1a140f), 0.0, 1.58, 0.96);
  addMesh(hang, F.box(0.07, 0.07, 2.0, 0x1a140f), 0.0, 2.84, 0);
  addMesh(hang, F.box(0.07, 0.07, 2.0, 0x1a140f), 0.0, 0.32, 0);
  const sil = makeHangSilhouette(F);
  sil.rotation.y = Math.PI / 2;
  sil.position.set(-0.06, 0.02, 0);
  sil.scale.set(1.25, 1.2, 1.25);
  sil.visible = true;
  hang.add(sil);
  hang.userData.hangBody = sil;
  hang.userData.looked = false;
  hang.userData.jitter = 0;
  place("windowhang", hang, 0.92, 0, -13.6, 0.72);

  const ajarHand = makeHand(F, 2.4);
  place("ajarHand", ajarHand, 1.02, 0.92, -14.7, -Math.PI / 2);
  const ajarFace = new F.Group();
  const ajarSkull = addMesh(ajarFace, F.sphere(0.12, 0xd2cbc2, 0x3a332c, { glow: 0.2 }), 0, 0, 0);
  ajarSkull.scale.set(0.86, 1.18, 0.8);
  hollowEyes(F, ajarFace, 1, 0.02, 0.09);
  place("ajarFace", ajarFace, 1.18, 1.45, -15.05, -Math.PI / 2);

  const phone = new F.Group();
  addMesh(phone, F.box(0.16, 0.08, 0.22, 0x1a1a1a), 0, 0.04, 0);
  addMesh(phone, F.box(0.05, 0.05, 0.16, 0x2a2a2a), 0, 0.1, 0);
  const phoneGlow = F.glowSphere(0.045, 0xffcc66);
  addMesh(phone, phoneGlow, 0.08, 0.12, 0.08);
  phone.scale.set(2.2, 2.2, 2.2);
  place("phone", phone, -0.55, 0.02, -10.8, 0.4);
  figures.phoneGlow = phoneGlow;

  const printTex = canvasTexture(game, (g, c) => {
    g.clearRect(0, 0, c.width, c.height);
    g.fillStyle = "rgba(120,8,8,0.95)";
    g.beginPath(); g.ellipse(128, 150, 46, 78, 0, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(128, 58, 34, 28, 0, 0, Math.PI * 2); g.fill();
  }, 256, 256);
  const prints = [];
  for (let i = 0; i < 9; i++) {
    const p = F.plane(0.42, 0.7, printTex, 0xffffff, true);
    p.rotation.x = -Math.PI / 2;
    p.position.set(i % 2 ? 0.28 : -0.26, 0.035, -4.6 - i * 1.15);
    p.visible = false;
    scene.add(p);
    prints.push(p);
  }
  const hand = makeHand(F, 2.4);
  hand.rotation.x = Math.PI;
  hand.visible = false;
  scene.add(hand);
  figures.ceilinghand = hand;

  const door = F.box(0.1, 2.2, 1.08, 0x6a4528);
  door.visible = false;
  scene.add(door);
  figures.slowDoor = door;

  let phoneT = 0;
  let chaseT = 0;
  let chaseStart = 0;
  const pane = game.corridor.windowPane;
  const paneSaved = pane ? {
    map: pane.material.map,
    transparent: pane.material.transparent,
    opacity: pane.material.opacity,
    depthWrite: pane.material.depthWrite,
  } : null;
  const world = { figures, prints };
  let hemi = null;
  let ambient = null;
  scene.traverse((obj) => {
    if (obj.isHemisphereLight) hemi = obj;
    if (obj.isAmbientLight) ambient = obj;
  });
  const rim = game.corridor.lights[0].clone();
  rim.castShadow = false;
  rim.intensity = 0;
  rim.distance = 4.2;
  rim.decay = 1.7;
  rim.color.set(0xffe0bc);
  scene.add(rim);
  const under = rim.clone();
  under.color.set(0x8eabc4);
  under.distance = 3.1;
  scene.add(under);
  world.rim = rim;
  world.under = under;

  const restorePane = () => {
    if (!pane || !paneSaved) return;
    pane.material.map = paneSaved.map;
    pane.material.transparent = paneSaved.transparent;
    pane.material.opacity = paneSaved.opacity;
    pane.material.depthWrite = paneSaved.depthWrite;
    pane.material.needsUpdate = true;
  };

  world.hideAll = () => {
    for (const [name, obj] of Object.entries(figures)) {
      if (name === "phoneGlow") continue;
      obj.visible = always.includes(name);
      if (obj.userData) { obj.userData.looked = false; obj.userData.jitter = 0; }
    }
    prints.forEach((p) => { p.visible = false; });
    rim.intensity = 0;
    under.intensity = 0;
    phoneT = 0; chaseT = 0; chaseStart = 0;
    restorePane();
    if (game.corridor.chairs) game.corridor.chairs.visible = false;
  };

  world.apply = (id) => {
    world.hideAll();
    const show = (key) => { if (figures[key]) figures[key].visible = true; };
    if (id === "guestwall") show("guestwall");
    else if (id === "childdoor") show("childdoor");
    else if (id === "bellboy") show("bellboy");
    else if (id === "wheelchair") { show("wheelchair"); figures.wheelchair.position.set(0.55, 0, -7.4); }
    else if (id === "pergi") show("pergi");
    else if (id === "shadowwall") show("shadowwall");
    else if (id === "redeyes") show("redeyes");
    else if (id === "floatghost") show("floatghost");
    else if (id === "peekdoor") show("peekdoor");
    else if (id === "handsdoor") show("handsdoor");
    else if (id === "kuntilanak") show("kuntilanak");
    else if (id === "pocong") show("pocong");
    else if (id === "ceilingcrawl") show("ceilingcrawl");
    else if (id === "tallshadow") show("tallshadow");
    else if (id === "blackdress") show("blackdress");
    else if (id === "farfigure") { show("farfigure"); figures.farfigure.position.set(0.15, 0, -18.8); }
    else if (id === "windowhang") {
      show("windowhang");
      if (pane) pane.material.needsUpdate = true;
    }
    else if (id === "footprints") prints.forEach((p) => { p.visible = true; });
    else if (id === "ceilinghand") { hand.visible = true; hand.position.set(0.02, 2.28, -7.6); hand.rotation.x = Math.PI; }
    else if (id === "doorslowopen") { door.visible = true; door.position.set(-HALF_W + 0.08, 1.1, -11.5); door.rotation.y = 0.15; }
    else if (id === "behindyou") figures.behindyou.visible = false;
    else if (id === "lightchase") { chaseT = 0.01; chaseStart = performance.now(); }
    else if (id === "phonering") show("phone");
    else if (id === "ajar404") {
      if (game.corridor.door404?.group) game.corridor.door404.group.rotation.y = -1.05;
      show("ajarHand");
      show("ajarFace");
    }
  };

  world.update = (dt, g) => {
    const id = g.anomaly;
    if (id === "wheelchair" && figures.wheelchair.visible) {
      figures.wheelchair.position.z -= dt * 0.7;
      figures.wheelchair.rotation.y = Math.sin(g.time * 2) * 0.08;
      if (figures.wheelchair.position.z < -16.5) figures.wheelchair.position.z = -7.2;
    }
    if (id === "floatghost" && figures.floatghost.visible) {
      figures.floatghost.position.y = 0.7 + Math.sin(g.time * 2.2) * 0.16;
      figures.floatghost.position.x = 0.2 + Math.sin(g.time * 0.8) * 0.4;
    }
    if (id === "shadowwall" && figures.shadowwall.visible) {
      figures.shadowwall.position.z = -8.6 + Math.sin(g.time * 1.15) * 1.15;
    }
    if (id === "tallshadow" && figures.tallshadow.visible) {
      figures.tallshadow.position.z = -10.0 + Math.sin(g.time * 0.85) * 1.2;
    }
    if (id === "peekdoor" && figures.peekdoor.visible) {
      const out = (Math.sin(g.time * 1.5) + 1) * 0.5;
      figures.peekdoor.position.x = 0.92 - out * 0.38;
    }
    if (id === "ceilingcrawl" && figures.ceilingcrawl.visible) {
      figures.ceilingcrawl.position.z = -8.4 + Math.sin(g.time * 0.7) * 1.1;
      figures.ceilingcrawl.position.y = 2.22 + Math.sin(g.time * 2.4) * 0.03;
    }
    if (id === "pocong" && figures.pocong.visible) {
      figures.pocong.position.y = Math.abs(Math.sin(g.time * 2.1)) * 0.08;
    }
    if (id === "windowhang" && figures.windowhang.visible && figures.windowhang.userData.hangBody) {
      figures.windowhang.userData.hangBody.rotation.z = Math.sin(g.time * 1.15) * 0.07;
    }
    if (id === "behindyou") {
      figures.behindyou.visible = Math.cos(g.yaw) < -0.2;
      figures.behindyou.position.set(g.x * 0.3, 0, Math.min(-0.45, g.z + 1.55));
    }
    if (id === "farfigure" && figures.farfigure.visible) {
      const looking = Math.cos(g.yaw) > 0.45 && g.z < -11;
      if (!looking) figures.farfigure.position.z = Math.min(-9.5, figures.farfigure.position.z + dt * 0.7);
    }
    if (id === "lightchase") {
      if (!chaseStart) chaseStart = performance.now();
      chaseT = (performance.now() - chaseStart) / 1000;
      const lights = g.corridor.lights || [];
      lights.forEach((light, i) => {
        const off = chaseT > (lights.length - 1 - i) * 0.38;
        light.intensity = off ? 0.08 : 4.1;
        light.color.setRGB(off ? 0.12 : 1, off ? 0.1 : 0.86, off ? 0.08 : 0.68);
      });
      (g.corridor.tubes || []).forEach((tube, n) => {
        const i = Math.floor(n / 2);
        const off = chaseT > (lights.length - 1 - i) * 0.38;
        if (tube.material) {
          tube.material.emissiveIntensity = off ? 0.04 : 0.9;
          tube.material.emissive?.set(off ? 0x221810 : 0xffe0b4);
        }
      });
      if (chaseT > lights.length * 0.38 + 0.15) figures.chasefigure.visible = true;
    }
    if (id === "doorslowopen" && figures.slowDoor.visible) {
      figures.slowDoor.rotation.y = Math.min(1.05, figures.slowDoor.rotation.y + dt * 0.28);
    }
    if (id === "phonering") {
      phoneT -= dt;
      if (figures.phoneGlow) figures.phoneGlow.visible = Math.sin(g.time * 10) > 0;
      if (phoneT <= 0) {
        try { window.__k404.audio?.knock?.(); } catch {}
        phoneT = 1.35;
      }
    }
    if (id === "kuntilanak" && figures.kuntilanak.visible) {
      figures.kuntilanak.position.y = 0.1 + Math.sin(g.time * 1.5) * 0.045;
    }
    if (id === "behindyou" && figures.behindyou.visible) {
      figures.behindyou.position.y = 0.08 + Math.sin(g.time * 1.7) * 0.03;
    }
    if (id === "ajar404" && game.corridor.door404?.group) {
      game.corridor.door404.group.rotation.y = -1.05;
    }
    for (const key of LOOK_FIGURES) {
      const fig = key === "mannequin" ? g.corridor.mannequin : figures[key];
      if (key === "mannequin" && fig?.visible) {
        if (!fig.userData) fig.userData = {};
        if (lookingAt(g, fig) && !fig.userData.looked) {
          fig.userData.looked = true;
          scare();
        }
      } else tickFigure(fig, dt, g.time, g);
    }
    if (id === "redeyes" && figures.redeyes.visible && lookingAt(g, figures.redeyes) && !figures.redeyes.userData.looked) {
      figures.redeyes.userData.looked = true;
      scare();
    }
    if (id === "handsdoor" && figures.handsdoor.visible && lookingAt(g, figures.handsdoor) && !figures.handsdoor.userData.looked) {
      figures.handsdoor.userData.looked = true;
      scare();
    }
    const focus = (id === "lightchase" && figures.chasefigure.visible) ? figures.chasefigure
      : (id === "behindyou" && figures.behindyou.visible) ? figures.behindyou
      : figures[id];
    const lit = !!(focus && focus.visible && LOOK_FIGURES.includes(id === "lightchase" ? "chasefigure" : id));
    rim.intensity = lit ? 2.4 : 0;
    under.intensity = lit ? 0.28 : 0;
    if (lit) {
      rim.position.set(focus.position.x + 0.35, focus.position.y + 1.7, focus.position.z + 0.55);
      under.position.set(focus.position.x, Math.max(0.12, focus.position.y + 0.08), focus.position.z + 0.15);
    }
    applyMood(g, id, hemi, ambient);
  };

  world.colliders = () => {
    const boxes = [];
    const add = (x, z, hx, hz) => boxes.push({ minX: x - hx, maxX: x + hx, minZ: z - hz, maxZ: z + hz });
    if (game.corridor.plant?.visible) add(-1.12, -19.6, 0.34, 0.34);
    if (game.corridor.mannequin?.visible) add(-1.12, -19.6, 0.32, 0.3);
    add(1.33, -8.6, 0.12, 0.2);
    if (figures.extinguisher?.visible) add(1.27, -5.4, 0.15, 0.15);
    if (figures.tray?.visible) add(-0.85, -6.8, 0.28, 0.2);
    if (figures.slowDoor?.visible) add(-1.36, -11, 0.14, 0.56);
    const solid = ["guestwall", "childdoor", "bellboy", "kuntilanak", "pocong", "blackdress", "farfigure", "chasefigure", "wheelchair", "tallshadow", "shadowwall", "peekdoor"];
    for (const key of solid) {
      const obj = figures[key];
      if (obj?.visible) add(obj.position.x, obj.position.z, 0.3, 0.3);
    }
    if (figures.behindyou?.visible) add(figures.behindyou.position.x, figures.behindyou.position.z, 0.26, 0.26);
    return boxes;
  };

  world.hideAll();
  return world;
}

function boxHit(x, z, b) {
  const cx = Math.max(b.minX, Math.min(x, b.maxX));
  const cz = Math.max(b.minZ, Math.min(z, b.maxZ));
  const dx = x - cx, dz = z - cz;
  return dx * dx + dz * dz < PLAYER_R * PLAYER_R;
}
function resolveMove(game, world, nx, nz, dx, dz) {
  const boxes = world.colliders();
  const limit = 1.45 - 0.34;
  const clamp = (x, z) => [Math.max(-limit, Math.min(limit, x)), Math.max(-21.38, Math.min(-0.55, z))];
  [nx, nz] = clamp(nx, nz);
  if (!boxes.some((b) => boxHit(nx, nz, b))) return { x: nx, z: nz, hit: false };
  const tryX = clamp(game.x + dx, game.z);
  if (!boxes.some((b) => boxHit(tryX[0], tryX[1], b))) return { x: tryX[0], z: tryX[1], hit: true };
  const tryZ = clamp(game.x, game.z + dz);
  if (!boxes.some((b) => boxHit(tryZ[0], tryZ[1], b))) return { x: tryZ[0], z: tryZ[1], hit: true };
  return { x: game.x, z: game.z, hit: true };
}

const STOP_ICON = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="1.5"/></svg>`;
function unlockAudio() {
  try { window.__k404?.audio?.unlock?.(); } catch {}
  try {
    const ctx = window.__k404?.audio?.ctx;
    if (ctx && ctx.state === "suspended") ctx.resume();
  } catch {}
}
function setupWalkToggle(game) {
  const old = document.getElementById("walk");
  if (!old) return;
  const btn = old.cloneNode(true);
  old.replaceWith(btn);
  const goHtml = btn.innerHTML;
  const setWalking = (on) => {
    const walking = !!on && game.state === "play";
    game.holdWalk = walking;
    game.toggleWalk = walking;
    btn.classList.toggle("on", walking);
    btn.classList.toggle("stop", walking);
    btn.innerHTML = walking ? `${STOP_ICON}<span>BERHENTI</span>` : goHtml;
  };
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    unlockAudio();
    if (game.state !== "play") return;
    setWalking(!game.holdWalk);
  });
  window.addEventListener("keydown", (e) => {
    if (game.state === "play" && (e.key === "w" || e.key === "W")) { e.preventDefault(); setWalking(!game.toggleWalk); }
  });
  window.addEventListener("keyup", (e) => {
    if ((e.key === "w" || e.key === "W") && game.toggleWalk && game.state === "play") game.holdWalk = true;
  });
  window.__k404.setWalking = setWalking;
  window.__k404.stopWalking = () => setWalking(false);
  game._syncWalkButton = () => { if (!game.holdWalk && btn.classList.contains("stop")) setWalking(false); };
}

function refreshFoundPill(game) {
  const pill = document.getElementById("h-found");
  if (!pill || game.mode !== "pengamat") return;
  const found = new Set(loadFound("pengamat").concat([...game.found].filter((id) => idsFor("pengamat").includes(id))));
  pill.textContent = `Anomali ditemukan ${found.size}/${idsFor("pengamat").length}`;
}

function patchGame(game) {
  const world = makeWorld(game);
  const origApply = game.corridor.apply.bind(game.corridor);
  game.corridor.apply = (anomaly, floor, subtle) => {
    origApply(anomaly, floor, subtle);
    world.apply(anomaly);
  };
  const origUpdate = game.corridor.update.bind(game.corridor);
  game.corridor.update = (dt, t, z) => { origUpdate(dt, t, z); world.update(dt, game); };
  game.pickAnomaly = function pickAnomaly() {
    this.loops += 1;
    if (this.loops === 1) return null;
    const forced = FORCED_FLOORS.has(this.floor);
    if (!forced) {
      const chance = this.mode === "pengamat" ? 0.55 : 0.5;
      if (Math.random() > chance) return null;
    }
    const pool = idsFor(this.mode).filter((id) => id !== this._lastAnomaly);
    const id = pool[Math.floor(Math.random() * pool.length)];
    this._lastAnomaly = id;
    return id;
  };
  const origDecide = game.decide.bind(game);
  game.decide = function decide(go) {
    window.__k404.stopWalking?.();
    const anomaly = this.anomaly;
    const mode = this.mode;
    origDecide(go);
    if (anomaly && this.found.has(anomaly)) saveFound(mode, anomaly);
  };
  game.move = function move(dt) {
    if (!this.walking || this.state !== "play") { this._syncWalkButton?.(); return; }
    const speed = 1.35;
    const dx = -Math.sin(this.yaw) * speed * dt;
    const dz = -Math.cos(this.yaw) * speed * dt;
    const next = resolveMove(this, world, this.x + dx, this.z + dz, dx, dz);
    const moved = Math.hypot(next.x - this.x, next.z - this.z);
    this.x = next.x; this.z = next.z;
    if (moved > 0.0004) {
      this.bob += dt * speed * 3.4;
      this.stepPhase += dt * speed * 3.4;
      if (this.stepPhase >= Math.PI) { this.stepPhase -= Math.PI; window.__k404?.audio?.footstep?.(); }
    }
    if (this.z < -5) this.ventured = true;
    const limit = 1.11;
    const hitBound = Math.abs(this.x) >= limit - 0.002 || this.z <= -21.37 || this.z >= -0.56;
    const reachedEnd = this.z <= -20.85 || (this.ventured && this.z >= -0.72);
    if (next.hit || hitBound || reachedEnd || moved < 0.0002) window.__k404.stopWalking?.();
  };
  const origGameUpdate = game.update.bind(game);
  game.update = function update(dt) {
    origGameUpdate(dt);
    refreshFoundPill(this);
  };
  window.__k404.pools = { klasik: idsFor("klasik"), malam: idsFor("malam"), pengamat: idsFor("pengamat") };
  window.__k404.anomalies = idsFor("pengamat");
  window.__k404.names = {
    klasik: CLASSIC_ANOMALIES.map((a) => a.name),
    malam: NIGHT_ANOMALIES.map((a) => a.name),
  };
  window.__k404.forceAnomaly = (id) => { game.anomaly = id; game.corridor.apply(id, game.floor, game.mode === "malam"); };
  window.__k404.forcedFloors = [...FORCED_FLOORS];
  window.__k404.colliders = () => world.colliders();
  setupWalkToggle(game);
}

function introSeen() { try { return localStorage.getItem(INTRO_KEY) === "1"; } catch { return false; } }
function markIntro() { try { localStorage.setItem(INTRO_KEY, "1"); } catch {} }
function buildIntro() {
  const el = document.createElement("div");
  el.className = "k404-intro hidden";
  el.id = "k404-intro";
  el.innerHTML = `<button class="k404-intro-skip" id="k404-skip" type="button">LEWATI</button><div class="k404-intro-stage" id="k404-stage"></div><button class="k404-intro-next" id="k404-next" type="button">LANJUT</button>`;
  document.getElementById("ui").appendChild(el);
  return el;
}
const INTRO_STEPS = [
  { kicker: "Hotel Koridor", title: "Lobi tengah malam", body: "Resepsionis menyerahkan kunci. Lantai ini sunyi, terlalu sunyi.", extra: "" },
  { kicker: "Kunci kamar", title: "Kartu 404", body: "Ambil kartu kamar 404. Jangan tertukar dengan kamar lain.", extra: `<div class="k404-keycard"><small>KORIDOR HOTEL</small><b>404</b><span>Tamu malam</span></div>` },
  { kicker: "Lift", title: "Naik ke lantai", body: "Pintu lift menutup. Denting pelan, lalu sunyi lagi.", extra: `<div class="k404-elev"><i></i><em></em><span>4</span></div>` },
  { kicker: "Aturan", title: "Periksa lorong", body: "Kalau semuanya normal, LANJUT. Kalau ada yang janggal, BALIK BADAN. Geser layar untuk melihat sekeliling. Ketuk JALAN untuk berjalan, lalu ketuk BERHENTI untuk berhenti.", extra: "" },
];
function playIntro(onDone) {
  const el = document.getElementById("k404-intro") || buildIntro();
  const stage = el.querySelector("#k404-stage");
  let i = 0, timer = 0;
  const render = () => {
    const step = INTRO_STEPS[i];
    stage.innerHTML = `<div class="k404-intro-kicker">${step.kicker}</div><h2>${step.title}</h2>${step.extra}<p>${step.body}</p>`;
    el.querySelector("#k404-next").textContent = i === INTRO_STEPS.length - 1 ? "MASUK LORONG" : "LANJUT";
  };
  const finish = () => { clearTimeout(timer); el.classList.add("hidden"); markIntro(); onDone(); };
  const next = () => { if (i >= INTRO_STEPS.length - 1) finish(); else { i += 1; render(); timer = setTimeout(next, 4200); } };
  el.classList.remove("hidden"); render(); timer = setTimeout(next, 4200);
  el.querySelector("#k404-skip").onclick = finish;
  el.querySelector("#k404-next").onclick = next;
}
function hookAudio() {
  const resume = () => unlockAudio();
  window.addEventListener("pointerdown", resume, true);
  window.addEventListener("touchstart", resume, true);
  window.addEventListener("click", resume, true);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") unlockAudio(); });
  window.__k404.unlockAudio = unlockAudio;
}
function hookStart() {
  let bypass = false;
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("#t-start, #r-again");
    if (!btn || bypass) return;
    unlockAudio();
    if (introSeen()) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    playIntro(() => { bypass = true; btn.click(); bypass = false; });
  }, true);
}

waitGame().then((game) => {
  migrateFound();
  patchGame(game);
  hookAudio();
  hookStart();
  const hint = document.getElementById("hint");
  if (hint) hint.textContent = "Geser layar untuk melihat sekeliling · Ketuk JALAN untuk berjalan, BERHENTI untuk berhenti";
  window.__k404.playIntro = playIntro;
}).catch((err) => console.error("koridor extras", err));
