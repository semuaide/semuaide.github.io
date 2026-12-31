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
      return m;
    }
  };
  const glow = (color) => {
    if (basicSample) {
      const m = basicSample.material.clone();
      if (m.color) m.color.set(color);
      return m;
    }
    return mat({ color, emissive: color, emissiveIntensity: 2.4 });
  };
  return {
    Mesh, Group: game.corridor.plant.constructor,
    box(w, h, d, color, emissive) {
      const mesh = new Mesh(new boxSample.geometry.constructor(w, h, d), mat({ color, emissive: emissive ?? 0x000000, emissiveIntensity: emissive ? 0.35 : 0, roughness: 0.62 }));
      mesh.castShadow = true; mesh.receiveShadow = true; return mesh;
    },
    sphere(r, color, emissive) {
      const geo = sphereSample.geometry.type === "SphereGeometry"
        ? new sphereSample.geometry.constructor(r, 16, 12)
        : new boxSample.geometry.constructor(r * 1.6, r * 1.6, r * 1.6);
      const mesh = new Mesh(geo, mat({ color, emissive: emissive ?? 0x000000, emissiveIntensity: emissive ? 1.8 : 0, roughness: 0.5 }));
      mesh.castShadow = true; return mesh;
    },
    cyl(rt, rb, h, color) {
      const geo = cylSample.geometry.type === "CylinderGeometry"
        ? new cylSample.geometry.constructor(rt, rb, h, 14)
        : new boxSample.geometry.constructor(Math.max(rt, rb) * 2, h, Math.max(rt, rb) * 2);
      const mesh = new Mesh(geo, mat({ color, roughness: 0.66 }));
      mesh.castShadow = true; return mesh;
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
    glowSphere(r, color) {
      const geo = sphereSample.geometry.type === "SphereGeometry"
        ? new sphereSample.geometry.constructor(r, 12, 10)
        : new boxSample.geometry.constructor(r * 1.6, r * 1.6, r * 1.6);
      return new Mesh(geo, glow(color));
    },
  };
}

function addMesh(group, mesh, x, y, z) {
  mesh.position.set(x, y, z);
  group.add(mesh);
  return mesh;
}

function makePerson(F, opts = {}) {
  const g = new F.Group();
  const cloth = opts.cloth ?? 0x2a2420;
  const skin = opts.skin ?? 0xcbb6a4;
  const h = opts.scale ?? 1;
  const glow = opts.glow ?? 0x000000;
  addMesh(g, F.cyl(0.075 * h, 0.085 * h, 0.74 * h, cloth), -0.1 * h, 0.37 * h, 0);
  addMesh(g, F.cyl(0.075 * h, 0.085 * h, 0.74 * h, cloth), 0.1 * h, 0.37 * h, 0);
  addMesh(g, F.box(0.42 * h, 0.66 * h, 0.24 * h, cloth, glow), 0, 1.02 * h, 0);
  addMesh(g, F.cyl(0.055 * h, 0.06 * h, 0.52 * h, cloth), -0.28 * h, 0.98 * h, 0);
  addMesh(g, F.cyl(0.055 * h, 0.06 * h, 0.52 * h, cloth), 0.28 * h, 0.98 * h, 0);
  if (opts.face !== false) {
    addMesh(g, F.sphere(0.145 * h, skin, glow), 0, 1.48 * h, 0.02);
    addMesh(g, F.sphere(0.028 * h, 0x1a1210), -0.05 * h, 1.5 * h, 0.13 * h);
    addMesh(g, F.sphere(0.028 * h, 0x1a1210), 0.05 * h, 1.5 * h, 0.13 * h);
  } else addMesh(g, F.sphere(0.145 * h, 0x141210), 0, 1.48 * h, 0.02);
  if (opts.hair) {
    addMesh(g, F.box(0.34 * h, 1.05 * h, 0.16 * h, opts.hair), 0, 1.05 * h, -0.12 * h);
    addMesh(g, F.box(0.08 * h, 0.9 * h, 0.08 * h, opts.hair), -0.16 * h, 1.05 * h, 0.02);
    addMesh(g, F.box(0.08 * h, 0.9 * h, 0.08 * h, opts.hair), 0.16 * h, 1.05 * h, 0.02);
  }
  if (opts.dress) addMesh(g, F.cyl(0.18 * h, 0.38 * h, 1.02 * h, opts.dress), 0, 0.58 * h, 0);
  g.visible = false;
  return g;
}

function makePocong(F) {
  const g = new F.Group();
  addMesh(g, F.cyl(0.22, 0.28, 1.55, 0xf3efe4), 0, 0.82, 0);
  addMesh(g, F.sphere(0.2, 0xefe8da), 0, 1.62, 0);
  addMesh(g, F.cyl(0.05, 0.08, 0.28, 0xe7e0d2), 0, 1.88, 0);
  g.visible = false;
  return g;
}

function scare() {
  unlockAudio();
  try { window.__k404?.audio?.sting?.(); } catch {}
}

function makeWorld(game) {
  const F = makeFactory(game);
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

  place("guestwall", makePerson(F, { cloth: 0x3d4a62, skin: 0xd7c2ae }), 0.78, 0, -8.6, Math.PI / 2);
  place("childdoor", makePerson(F, { cloth: 0x7a3030, skin: 0xe2cbb8, scale: 0.68 }), -0.92, 0, -10.4, Math.PI / 2);
  place("bellboy", makePerson(F, { cloth: 0x8a2424, face: false }), -0.42, 0, -12.4, 0);
  place("floatghost", makePerson(F, { cloth: 0xe7eef4, skin: 0xf2f6f8, dress: 0xf4f7fa, glow: 0x8899aa }), 0.2, 0.7, -17.8, 0);
  place("kuntilanak", makePerson(F, { cloth: 0xf7f4ee, skin: 0xf0e6dc, dress: 0xf7f4ee, hair: 0x120e0c, glow: 0x665544 }), -0.38, 0, -10.8, 0);
  place("pocong", makePocong(F), 0.48, 0, -13.6, 0);
  place("blackdress", makePerson(F, { cloth: 0x16141c, skin: 0xd8cbbd, dress: 0x1c1824, hair: 0x0d0b10 }), 0.58, 0, -8.2, 0);
  place("farfigure", makePerson(F, { cloth: 0x16141a, skin: 0x3a322c, scale: 1.08 }), 0.15, 0, -18.8, 0);
  place("chasefigure", makePerson(F, { cloth: 0xf2efe8, skin: 0xf4efe6, dress: 0xf7f4ee, hair: 0x1a1210, glow: 0xaa9988, scale: 1.12 }), 0.05, 0, -17.6, 0);
  place("behindyou", makePerson(F, { cloth: 0xf2eee6, skin: 0xeee4d8, dress: 0xf6f2ea, hair: 0x14100e, glow: 0x554433 }), 0, 0, -0.4, Math.PI);
  place("peekdoor", makePerson(F, { cloth: 0x243044, skin: 0xd8c4b0 }), 0.95, 0, -6.2, Math.PI);
  const crawler = makePerson(F, { cloth: 0x2c2622, skin: 0xd2c2b0, scale: 1.05 });
  crawler.rotation.x = Math.PI / 2;
  place("ceilingcrawl", crawler, 0.05, 2.35, -9.6, 0);
  place("tallshadow", makePerson(F, { cloth: 0x050505, skin: 0x050505, scale: 1.55 }), 1.12, 0, -11.4, -Math.PI / 2);

  const chair = new F.Group();
  addMesh(chair, F.box(0.52, 0.08, 0.5, 0x2a2a2a), 0, 0.5, 0);
  addMesh(chair, F.box(0.52, 0.58, 0.07, 0x2a2a2a), 0, 0.8, -0.22);
  addMesh(chair, F.cyl(0.18, 0.18, 0.06, 0x111111), -0.3, 0.2, 0.06).rotation.z = Math.PI / 2;
  addMesh(chair, F.cyl(0.18, 0.18, 0.06, 0x111111), 0.3, 0.2, 0.06).rotation.z = Math.PI / 2;
  place("wheelchair", chair, 0.55, 0, -7.4, 0);

  const pergi = F.plane(2.15, 0.85, canvasTexture(game, (g) => {
    g.fillStyle = "#2a0505"; g.fillRect(0, 0, 512, 256);
    g.fillStyle = "#ff2a2a"; g.font = "bold 132px sans-serif"; g.textAlign = "center";
    g.fillText("PERGI", 256, 170);
  }));
  pergi.rotation.y = 0;
  place("pergi", pergi, 0, 2.05, -11.2);

  const shadow = makePerson(F, { cloth: 0x050505, skin: 0x050505, scale: 1.7 });
  place("shadowwall", shadow, 0.95, 0, -10.4, -Math.PI / 2);

  const eyes = new F.Group();
  addMesh(eyes, F.glowSphere(0.09, 0xff1a1a), -0.16, 0, 0);
  addMesh(eyes, F.glowSphere(0.09, 0xff1a1a), 0.16, 0, 0);
  place("redeyes", eyes, 0, 1.5, -20.2);

  const hands = new F.Group();
  for (let i = 0; i < 6; i++) {
    const hx = -0.42 + i * 0.16;
    addMesh(hands, F.box(0.11, 0.07, 0.42, 0xeadccb), hx, 0.06, 0.18);
    for (let f = 0; f < 4; f++) addMesh(hands, F.box(0.025, 0.025, 0.16, 0xeadccb), hx - 0.04 + f * 0.026, 0.05, 0.46);
  }
  hands.scale.set(1.45, 1.45, 1.45);
  place("handsdoor", hands, 0.35, 0, -11.6, Math.PI);

  const hang = makePerson(F, { cloth: 0x08080c, skin: 0x101014, scale: 1.15 });
  hang.rotation.z = 0.15;
  place("windowhang", hang, 1.12, 0.42, -18.2, -1.15);

  const ajarHand = new F.Group();
  addMesh(ajarHand, F.box(0.16, 0.08, 0.38, 0xeadccb), 0, 0, 0);
  for (let f = 0; f < 4; f++) addMesh(ajarHand, F.box(0.035, 0.03, 0.16, 0xeadccb), -0.06 + f * 0.04, 0, 0.24);
  place("ajarHand", ajarHand, 0.95, 0.85, -14.35, 0);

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
  const hand = new F.Group();
  addMesh(hand, F.box(0.28, 0.08, 0.55, 0xefe4d6), 0, 0, 0);
  for (let i = 0; i < 4; i++) addMesh(hand, F.box(0.06, 0.05, 0.28, 0xefe4d6), -0.12 + i * 0.08, -0.02, 0.38);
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
  const world = { figures, prints };

  world.hideAll = () => {
    for (const [name, obj] of Object.entries(figures)) obj.visible = always.includes(name);
    prints.forEach((p) => { p.visible = false; });
    phoneT = 0; chaseT = 0; chaseStart = 0;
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
    else if (id === "windowhang") show("windowhang");
    else if (id === "footprints") prints.forEach((p) => { p.visible = true; });
    else if (id === "ceilinghand") { hand.visible = true; hand.position.set(0.05, 2.15, -8.2); hand.scale.set(1.6, 1.6, 1.6); }
    else if (id === "doorslowopen") { door.visible = true; door.position.set(-HALF_W + 0.08, 1.1, -11); door.rotation.y = 0.15; }
    else if (id === "behindyou") figures.behindyou.visible = false;
    else if (id === "lightchase") { chaseT = 0.01; chaseStart = performance.now(); }
    else if (id === "ajar404") {
      if (game.corridor.door404?.group) game.corridor.door404.group.rotation.y = -0.85;
      show("ajarHand");
    }
    if (["kuntilanak", "pocong", "bellboy", "redeyes", "floatghost", "behindyou", "ceilingcrawl", "blackdress", "ajar404", "handsdoor"].includes(id)) scare();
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
      figures.shadowwall.position.z = -10.4 + Math.sin(g.time * 1.15) * 1.5;
    }
    if (id === "tallshadow" && figures.tallshadow.visible) {
      figures.tallshadow.position.z = -11.4 + Math.sin(g.time * 0.85) * 1.8;
    }
    if (id === "peekdoor" && figures.peekdoor.visible) {
      const out = (Math.sin(g.time * 1.5) + 1) * 0.5;
      figures.peekdoor.position.x = 1.28 - out * 0.42;
    }
    if (id === "ceilingcrawl" && figures.ceilingcrawl.visible) {
      figures.ceilingcrawl.position.z = -9.6 + Math.sin(g.time * 0.7) * 1.4;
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
        light.intensity = off ? 0.15 : 8;
        light.color.setRGB(off ? 0.15 : 1, off ? 0.12 : 0.9, off ? 0.1 : 0.7);
      });
      (g.corridor.tubes || []).forEach((tube, n) => {
        const i = Math.floor(n / 2);
        const off = chaseT > (lights.length - 1 - i) * 0.38;
        if (tube.material) {
          tube.material.emissiveIntensity = off ? 0.05 : 2.2;
          tube.material.emissive?.set(off ? 0x221810 : 0xfff0c8);
        }
      });
      if (chaseT > lights.length * 0.38 + 0.15) figures.chasefigure.visible = true;
    }
    if (id === "doorslowopen" && figures.slowDoor.visible) {
      figures.slowDoor.rotation.y = Math.min(1.05, figures.slowDoor.rotation.y + dt * 0.28);
    }
    if (id === "phonering") {
      phoneT -= dt;
      if (phoneT <= 0) {
        try { window.__k404.audio?.knock?.(); } catch {}
        phoneT = 1.35;
      }
    }
    if (id === "lightgreen") {
      for (const light of g.corridor.lights || []) {
        light.color.setRGB(0.25, 1, 0.38);
        light.intensity = 7;
      }
      for (const tube of g.corridor.tubes || []) {
        if (tube.material?.emissive) {
          tube.material.emissive.setRGB(0.3, 1, 0.4);
          tube.material.emissiveIntensity = 2.4;
        }
      }
    }
    if (id === "ajar404" && game.corridor.door404?.group) {
      game.corridor.door404.group.rotation.y = -0.85;
    }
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
    const solid = ["guestwall", "childdoor", "bellboy", "kuntilanak", "pocong", "blackdress", "farfigure", "chasefigure", "wheelchair", "tallshadow", "shadowwall"];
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
