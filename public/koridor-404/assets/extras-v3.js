const INTRO_KEY = "koridor404-intro-v1";
const HALF_W = 1.45;

const CLASSIC_ANOMALIES = [
  { id: "ajar404", name: "Pintu 404 Terbuka", hint: "Pintu 404 sedikit terbuka." },
  { id: "painting", name: "Lukisan Berubah", hint: "Lukisan terbalik atau berubah." },
  { id: "redlight", name: "Lampu Merah", hint: "Lampu koridor menjadi merah." },
  { id: "mannequin", name: "Manekin di Sudut", hint: "Tanaman diganti manekin." },
  { id: "all404", name: "Semua Nomor 404", hint: "Semua nomor kamar menjadi 404." },
  { id: "sign", name: "Papan JANGAN MAJU", hint: "Papan gantung bertuliskan JANGAN MAJU." },
  { id: "door405", name: "Pintu 405", hint: "Muncul pintu bernomor 405." },
  { id: "wrongfloor", name: "Nomor Lantai Salah", hint: "Papan gantung dan indikator lift menunjukkan lantai yang salah." },
  { id: "window", name: "Sosok di Jendela", hint: "Ada sosok di balik jendela." },
  { id: "photochanged", name: "Foto Berubah", hint: "Foto di dinding menunjukkan wajah lain." },
  { id: "numbersorder", name: "Nomor Kacau", hint: "Nomor kamar tidak berurutan." },
  { id: "extinguishergone", name: "APAR Hilang", hint: "Tabung pemadam menghilang." },
  { id: "exitsign", name: "Tulisan Keluar Salah", hint: "Papan keluar bertuliskan MASUK." },
  { id: "extradoor", name: "Pintu Tambahan", hint: "Ada pintu ekstra di dinding." },
  { id: "missingdoor", name: "Pintu Hilang", hint: "Salah satu pintu kamar hilang." },
  { id: "traymoved", name: "Nampan Bergeser", hint: "Nampan room service berpindah." },
  { id: "carpetreverse", name: "Karpet Terbalik", hint: "Pola karpet terbalik." },
];

const NIGHT_ANOMALIES = [
  { id: "knock", name: "Ketukan di Pintu 404", hint: "Ada ketukan dari balik pintu 404." },
  { id: "shadow", name: "Bayangan Panjang", hint: "Bayangan manusia terjulur di lantai." },
  { id: "clock", name: "Jam Berputar Mundur", hint: "Jarum jam berputar mundur." },
  { id: "eyesfollow", name: "Mata Mengikuti", hint: "Mata lukisan mengikuti gerakmu." },
  { id: "clockwrong", name: "Jam Salah", hint: "Jam menunjukkan waktu yang mustahil." },
  { id: "handlewrong", name: "Gagang Terbalik", hint: "Gagang pintu di sisi yang salah." },
  { id: "lightgreen", name: "Lampu Dingin", hint: "Lampu koridor kehijauan." },
  { id: "windowday", name: "Jendela Siang", hint: "Jendela menampilkan siang hari." },
  { id: "footprints", name: "Jejak Basah", hint: "Jejak kaki basah di karpet." },
  { id: "mirrormismatch", name: "Cermin Bohong", hint: "Cermin tidak memantulkan dengan benar." },
  { id: "phonering", name: "Telepon Berdering", hint: "Telepon berdering dari salah satu kamar." },
  { id: "longerhall", name: "Lorong Memanjang", hint: "Koridor terasa lebih panjang." },
  { id: "lowceiling", name: "Langit-langit Turun", hint: "Langit-langit lebih rendah." },
  { id: "shadowalone", name: "Bayangan Tanpa Sumber", hint: "Bayangan di dinding tanpa pemilik." },
  { id: "doorslowopen", name: "Pintu Terbuka Pelan", hint: "Pintu terbuka sendiri secara perlahan." },
  { id: "farfigure", name: "Sosok di Ujung", hint: "Sosok di ujung lorong berpindah saat tidak dilihat." },
  { id: "ceilinghand", name: "Tangan di Plafon", hint: "Tangan pucat menempel di langit-langit." },
];

const POOLS = {
  klasik: CLASSIC_ANOMALIES,
  malam: NIGHT_ANOMALIES,
  pengamat: CLASSIC_ANOMALIES.concat(NIGHT_ANOMALIES),
};

function poolFor(mode) {
  return POOLS[mode] || CLASSIC_ANOMALIES;
}
function idsFor(mode) {
  return poolFor(mode).map((a) => a.id);
}
function foundKey(mode) {
  return `koridor404-found-${mode || "klasik"}`;
}
function loadFound(mode) {
  try {
    const raw = JSON.parse(localStorage.getItem(foundKey(mode)) || "[]");
    return Array.isArray(raw) ? raw.filter((id) => idsFor(mode).includes(id)) : [];
  } catch {
    return [];
  }
}
function saveFound(mode, id) {
  const next = Array.from(new Set(loadFound(mode).concat(id)));
  try { localStorage.setItem(foundKey(mode), JSON.stringify(next)); } catch {}
  return next;
}

function waitGame() {
  return new Promise((resolve) => {
    const tick = () => {
      if (window.__k404?.game?.corridor?.scene) resolve(window.__k404.game);
      else requestAnimationFrame(tick);
    };
    tick();
  });
}

function findSample(scene, geoType) {
  let sample = null;
  scene.traverse((obj) => {
    if (!sample && obj.isMesh && obj.geometry?.type === geoType) sample = obj;
  });
  return sample;
}

function canvasTexture(game, draw, w = 256, h = 256) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  draw(canvas.getContext("2d"), canvas);
  const src = game.corridor.windowPane.material.map;
  const Texture = src.constructor;
  const tex = new Texture(canvas);
  tex.needsUpdate = true;
  if (src.colorSpace) tex.colorSpace = src.colorSpace;
  return tex;
}

function makeFactory(game) {
  const scene = game.corridor.scene;
  const boxSample = findSample(scene, "BoxGeometry");
  const planeSample = findSample(scene, "PlaneGeometry");
  const Mesh = boxSample.constructor;
  const BoxGeo = boxSample.geometry.constructor;
  const PlaneGeo = planeSample.geometry.constructor;
  const Mat = boxSample.material.constructor;

  const mat = (opts) => {
    try { return new Mat(opts); }
    catch {
      const m = boxSample.material.clone();
      if (opts.color != null && m.color) m.color.set(opts.color);
      if (opts.map) { m.map = opts.map; m.needsUpdate = true; }
      return m;
    }
  };

  return {
    box(w, h, d, color) {
      const mesh = new Mesh(new BoxGeo(w, h, d), mat({ color, roughness: 0.62 }));
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      return mesh;
    },
    plane(w, h, map, color = 0xffffff) {
      const mesh = new Mesh(new PlaneGeo(w, h), mat({ map, color, roughness: 0.7 }));
      mesh.castShadow = false;
      return mesh;
    },
  };
}

function makeExtras(game) {
  const scene = game.corridor.scene;
  const F = makeFactory(game);
  const items = {};
  const add = (name, mesh, x, y, z, ry = 0) => {
    mesh.position.set(x, y, z);
    mesh.rotation.y = ry;
    scene.add(mesh);
    items[name] = mesh;
    return mesh;
  };

  add("extinguisher", F.box(0.16, 0.62, 0.16, 0xb3261e), HALF_W - 0.18, 0.55, -5.4);
  add("extinguisherCap", F.box(0.08, 0.1, 0.08, 0x222222), HALF_W - 0.18, 0.9, -5.4);
  add("exitSign", F.plane(0.9, 0.28, canvasTexture(game, (g) => {
    g.fillStyle = "#0d3b24"; g.fillRect(0, 0, 256, 256);
    g.fillStyle = "#d8ffe6"; g.font = "bold 54px sans-serif"; g.textAlign = "center";
    g.fillText("KELUAR", 128, 150);
  })), 0, 2.58, -3.15, Math.PI);
  add("exitSignBad", F.plane(0.9, 0.28, canvasTexture(game, (g) => {
    g.fillStyle = "#3b0d0d"; g.fillRect(0, 0, 256, 256);
    g.fillStyle = "#ffd0d0"; g.font = "bold 54px sans-serif"; g.textAlign = "center";
    g.fillText("MASUK", 128, 150);
  })), 0, 2.58, -3.15, Math.PI);
  add("photo", F.plane(0.52, 0.66, canvasTexture(game, (g) => {
    g.fillStyle = "#d9c7a2"; g.fillRect(0, 0, 256, 256);
    g.fillStyle = "#3a2a1c"; g.beginPath(); g.arc(128, 100, 42, 0, Math.PI * 2); g.fill();
    g.fillRect(78, 150, 100, 80);
  })), -HALF_W + 0.04, 1.55, -12.6, Math.PI / 2);
  add("photoBad", F.plane(0.52, 0.66, canvasTexture(game, (g) => {
    g.fillStyle = "#1a120e"; g.fillRect(0, 0, 256, 256);
    g.fillStyle = "#d8d0c4"; g.beginPath(); g.arc(128, 108, 48, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#111"; g.fillRect(108, 96, 12, 18); g.fillRect(140, 96, 12, 18);
  })), -HALF_W + 0.04, 1.55, -12.6, Math.PI / 2);
  add("mirror", F.plane(0.7, 1.05, canvasTexture(game, (g) => {
    g.fillStyle = "#9aa7b0"; g.fillRect(0, 0, 256, 256);
    g.fillStyle = "#e7eef2"; g.fillRect(16, 16, 224, 224);
  })), HALF_W - 0.04, 1.58, -9.7, -Math.PI / 2);
  add("mirrorBad", F.plane(0.7, 1.05, canvasTexture(game, (g) => {
    g.fillStyle = "#2a1010"; g.fillRect(0, 0, 256, 256);
    g.fillStyle = "#6a2020"; g.fillRect(16, 16, 224, 224);
    g.fillStyle = "#f2d0d0"; g.font = "bold 48px sans-serif"; g.fillText("404", 78, 140);
  })), HALF_W - 0.04, 1.58, -9.7, -Math.PI / 2);
  add("tray", F.box(0.46, 0.04, 0.3, 0xcfc3a4), -0.85, 0.05, -6.8);
  add("trayMoved", F.box(0.46, 0.04, 0.3, 0xcfc3a4), 0.9, 0.05, -16.4);
  add("extraDoor", F.box(0.06, 2.15, 1.02, 0x6a4528), -HALF_W + 0.07, 1.08, -16.8);
  add("handleWrong", F.box(0.08, 0.08, 0.22, 0xc9a256), HALF_W - 0.16, 1.05, -6.05);
  add("carpet", F.plane(2.6, 16, canvasTexture(game, (g) => {
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
      g.fillStyle = (x + y) % 2 ? "#8a907f" : "#e4d7b4";
      g.fillRect(x * 32, y * 32, 32, 32);
    }
  })), 0, 0.025, -11);
  items.carpet.rotation.x = -Math.PI / 2;
  add("windowDay", F.plane(0.82, 1.16, canvasTexture(game, (g) => {
    g.fillStyle = "#87c4ef"; g.fillRect(0, 0, 256, 256);
    g.fillStyle = "#f4e27a"; g.beginPath(); g.arc(190, 60, 28, 0, Math.PI * 2); g.fill();
  })), HALF_W - 0.09, 1.75, -18.3, -Math.PI / 2);
  const prints = [];
  for (let i = 0; i < 7; i++) {
    const p = F.plane(0.16, 0.28, null, 0x1a2428);
    p.rotation.x = -Math.PI / 2;
    add("print" + i, p, i % 2 ? 0.18 : -0.16, 0.03, -4.2 - i * 1.15);
    prints.push(p);
  }
  add("lowCeiling", F.box(2.8, 0.08, 20, 0x2a241c), 0, 2.42, -11);
  add("longHall", F.box(2.8, 2.9, 0.12, 0x1a1612), 0, 1.45, -23.2);
  add("shadowAlone", F.plane(0.55, 1.7, null, 0x050505), -HALF_W + 0.04, 1.05, -13.4, Math.PI / 2);
  add("slowDoor", F.box(0.06, 2.15, 1.02, 0x5a3a24), -HALF_W + 0.07, 1.08, -11);
  add("figure", F.box(0.38, 1.7, 0.28, 0x121014), 0.15, 0.85, -20.2);
  add("ceilingHand", F.box(0.16, 0.05, 0.34, 0xd9cfc0), 0.2, 2.86, -10.2);
  add("numberPlate", F.plane(0.28, 0.18, canvasTexture(game, (g) => {
    g.fillStyle = "#1c1408"; g.fillRect(0, 0, 256, 256);
    g.fillStyle = "#e2c27a"; g.font = "bold 90px serif"; g.textAlign = "center";
    g.fillText("399", 128, 160);
  })), HALF_W - 0.05, 1.85, -6.4, -Math.PI / 2);

  const always = ["extinguisher", "extinguisherCap", "exitSign", "photo", "mirror", "tray"];
  const root = { items, prints, phoneOn: false, phoneT: 0 };

  root.reset = () => {
    for (const [name, mesh] of Object.entries(items)) mesh.visible = always.includes(name);
    items.slowDoor.rotation.y = 0;
    items.figure.position.set(0.15, 0.85, -20.2);
    root.phoneOn = false;
    for (const door of game.corridor.doors || []) {
      if (door?.group) door.group.visible = true;
    }
    if (game.corridor.windowPane) game.corridor.windowPane.visible = true;
    if (game.corridor.chairs) game.corridor.chairs.visible = false;
  };

  root.apply = (id) => {
    root.reset();
    if (id === "photochanged") { items.photo.visible = false; items.photoBad.visible = true; }
    else if (id === "numbersorder") items.numberPlate.visible = true;
    else if (id === "extradoor") items.extraDoor.visible = true;
    else if (id === "missingdoor") {
      const door = game.corridor.doors?.[1];
      if (door?.group) door.group.visible = false;
    } else if (id === "handlewrong") items.handleWrong.visible = true;
    else if (id === "carpetreverse") items.carpet.visible = true;
    else if (id === "extinguishergone") {
      items.extinguisher.visible = false;
      items.extinguisherCap.visible = false;
    } else if (id === "exitsign") {
      items.exitSign.visible = false;
      items.exitSignBad.visible = true;
    } else if (id === "windowday") {
      items.windowDay.visible = true;
      if (game.corridor.windowPane) game.corridor.windowPane.visible = false;
    }
    else if (id === "footprints") prints.forEach((p) => { p.visible = true; });
    else if (id === "mirrormismatch") { items.mirror.visible = false; items.mirrorBad.visible = true; }
    else if (id === "traymoved") { items.tray.visible = false; items.trayMoved.visible = true; }
    else if (id === "phonering") root.phoneOn = true;
    else if (id === "longerhall") items.longHall.visible = true;
    else if (id === "lowceiling") items.lowCeiling.visible = true;
    else if (id === "shadowalone") items.shadowAlone.visible = true;
    else if (id === "doorslowopen") items.slowDoor.visible = true;
    else if (id === "farfigure") items.figure.visible = true;
    else if (id === "ceilinghand") items.ceilingHand.visible = true;
    else if (id === "clockwrong") {
      if (game.corridor.clockHour) game.corridor.clockHour.rotation.x = Math.PI * 0.15;
      if (game.corridor.clockMinute) game.corridor.clockMinute.rotation.x = Math.PI * 1.4;
    } else if (id === "wrongfloor") {
      const wrong = game.floor === 13 ? 4 : 13;
      game.corridor.setSign?.(wrong, false);
      game.corridor.setIndicator?.(wrong, false);
    }
    if (game.corridor.chairs) game.corridor.chairs.visible = false;
  };

  root.update = (dt, gameNow) => {
    const id = gameNow.anomaly;
    if (id === "eyesfollow") {
      for (const p of gameNow.corridor.paintings || []) {
        p.frame.rotation.y = Math.max(-0.28, Math.min(0.28, (gameNow.x || 0) * 0.35));
      }
    }
    if (id === "lightgreen") {
      for (const light of gameNow.corridor.lights || []) light.color.setRGB(0.55, 0.95, 0.62);
    }
    if (id === "doorslowopen" && items.slowDoor.visible) {
      items.slowDoor.rotation.y = Math.min(0.7, items.slowDoor.rotation.y + dt * 0.12);
    }
    if (id === "farfigure" && items.figure.visible) {
      const looking = Math.cos(gameNow.yaw) > 0.55 && gameNow.z < -12;
      if (!looking) {
        items.figure.position.z = Math.min(-8, items.figure.position.z + dt * 0.55);
        items.figure.position.x = Math.sin(gameNow.time * 0.7) * 0.35;
      }
    }
    if (root.phoneOn) {
      root.phoneT -= dt;
      if (root.phoneT <= 0) { beep(); root.phoneT = 1.6; }
    }
    const pill = document.getElementById("h-found");
    if (pill && gameNow.mode === "pengamat") {
      const pool = idsFor("pengamat");
      const found = new Set(loadFound("pengamat").concat([...gameNow.found]));
      pill.textContent = `Anomali ditemukan ${found.size}/${pool.length}`;
    }
  };

  root.reset();
  return root;
}

function beep() {
  try {
    const ctx = window.__k404Audio || (window.__k404Audio = new (window.AudioContext || window.webkitAudioContext)());
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.frequency.value = 880;
    g.gain.setValueAtTime(0.04, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
    o.connect(g).connect(ctx.destination);
    o.start(t);
    o.stop(t + 0.2);
  } catch {}
}

const PLAYER_R = 0.28;
const FORCED_FLOORS = new Set([2, 3, 5, 7]);

function box(x, z, hx, hz) {
  return { minX: x - hx, maxX: x + hx, minZ: z - hz, maxZ: z + hz };
}

function hitsBox(x, z, b) {
  const cx = Math.max(b.minX, Math.min(x, b.maxX));
  const cz = Math.max(b.minZ, Math.min(z, b.maxZ));
  const dx = x - cx;
  const dz = z - cz;
  return dx * dx + dz * dz < PLAYER_R * PLAYER_R;
}

function collidersFor(game, extras) {
  const boxes = [];
  const corridor = game.corridor;
  if (corridor.plant?.visible) boxes.push(box(-1.12, -19.6, 0.34, 0.34));
  if (corridor.mannequin?.visible) boxes.push(box(-1.12, -19.6, 0.32, 0.3));
  if (corridor.chairs) corridor.chairs.visible = false;
  boxes.push(box(1.33, -8.6, 0.12, 0.2));
  if (extras.items.extinguisher?.visible) boxes.push(box(1.27, -5.4, 0.15, 0.15));
  if (extras.items.tray?.visible) boxes.push(box(-0.85, -6.8, 0.28, 0.2));
  if (extras.items.trayMoved?.visible) boxes.push(box(0.9, -16.4, 0.28, 0.2));
  if (extras.items.extraDoor?.visible) boxes.push(box(-1.36, -16.8, 0.14, 0.56));
  if (extras.items.slowDoor?.visible) boxes.push(box(-1.36, -11, 0.14, 0.56));
  if (extras.items.figure?.visible) {
    boxes.push(box(extras.items.figure.position.x, extras.items.figure.position.z, 0.26, 0.22));
  }
  if (corridor.d405pivot?.visible) boxes.push(box(-1.39, -17.92, 0.14, 0.56));
  return boxes;
}

function blockedAt(x, z, boxes) {
  return boxes.some((b) => hitsBox(x, z, b));
}

function resolveMove(game, extras, nx, nz, dx, dz) {
  const boxes = collidersFor(game, extras);
  const limit = 1.45 - 0.34;
  const clamp = (x, z) => [
    Math.max(-limit, Math.min(limit, x)),
    Math.max(-21.38, Math.min(-0.55, z)),
  ];
  [nx, nz] = clamp(nx, nz);
  if (!blockedAt(nx, nz, boxes)) return { x: nx, z: nz, hit: false };
  const tryX = clamp(game.x + dx, game.z);
  if (!blockedAt(tryX[0], tryX[1], boxes)) return { x: tryX[0], z: tryX[1], hit: true };
  const tryZ = clamp(game.x, game.z + dz);
  if (!blockedAt(tryZ[0], tryZ[1], boxes)) return { x: tryZ[0], z: tryZ[1], hit: true };
  return { x: game.x, z: game.z, hit: true };
}

const STOP_ICON = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="1.5"/></svg>`;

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
    btn.setAttribute("aria-label", walking ? "Berhenti" : "Jalan");
  };
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    unlockAudio();
    if (game.state !== "play") return;
    setWalking(!game.holdWalk);
  });
  window.addEventListener("keydown", (e) => {
    if (game.state !== "play") return;
    if (e.key === "w" || e.key === "W") {
      e.preventDefault();
      setWalking(!game.toggleWalk);
    }
  });
  window.addEventListener("keyup", (e) => {
    if ((e.key === "w" || e.key === "W") && game.toggleWalk && game.state === "play") {
      game.holdWalk = true;
    }
  });
  window.__k404.setWalking = setWalking;
  window.__k404.stopWalking = () => setWalking(false);
  game._syncWalkButton = () => {
    if (game.state !== "play" && game.holdWalk) setWalking(false);
    else if (!game.holdWalk && btn.classList.contains("stop")) setWalking(false);
  };
}

function patchGame(game) {
  const extras = makeExtras(game);
  const origApply = game.corridor.apply.bind(game.corridor);
  game.corridor.apply = (anomaly, floor, subtle) => {
    origApply(anomaly, floor, subtle);
    extras.apply(anomaly);
  };
  const origUpdate = game.corridor.update.bind(game.corridor);
  game.corridor.update = (dt, t, z) => {
    origUpdate(dt, t, z);
    extras.update(dt, game);
  };
  game.pickAnomaly = function pickAnomaly() {
    this.loops += 1;
    if (this.loops === 1) return null;
    const forced = this.floor === 2 || this.floor === 3 || this.floor === 5 || this.floor === 7;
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
    const anomaly = this.anomaly;
    const mode = this.mode;
    const before = this.found.size;
    origDecide(go);
    if (anomaly && (this.found.has(anomaly) || this.found.size > before)) saveFound(mode, anomaly);
  };
  window.__k404.anomalies = idsFor("pengamat");
  window.__k404.pools = {
    klasik: idsFor("klasik"),
    malam: idsFor("malam"),
    pengamat: idsFor("pengamat"),
  };
  window.__k404.forceAnomaly = (id) => {
    game.anomaly = id;
    game.corridor.apply(id, game.floor, game.mode === "malam");
  };
  window.__k404.forcedFloors = [...FORCED_FLOORS];
  window.__k404.colliders = () => collidersFor(game, extras);

  const origMove = game.move.bind(game);
  game.move = function move(dt) {
    if (!this.walking || this.state !== "play") {
      this._syncWalkButton?.();
      return;
    }
    const speed = 1.35;
    const dx = -Math.sin(this.yaw) * speed * dt;
    const dz = -Math.cos(this.yaw) * speed * dt;
    const next = resolveMove(this, extras, this.x + dx, this.z + dz, dx, dz);
    const moved = Math.hypot(next.x - this.x, next.z - this.z);
    this.x = next.x;
    this.z = next.z;
    if (moved > 0.0004) {
      this.bob += dt * speed * 3.4;
      this.stepPhase += dt * speed * 3.4;
      if (this.stepPhase >= Math.PI) {
        this.stepPhase -= Math.PI;
        window.__k404?.audio?.footstep?.();
      }
    }
    if (this.z < -5) this.ventured = true;
    const limit = 1.45 - 0.34;
    const hitBound = Math.abs(this.x) >= limit - 0.002 || this.z <= -21.37 || this.z >= -0.56;
    const reachedEnd = this.z <= -20.85 || (this.ventured && this.z >= -0.72);
    if (next.hit || hitBound || reachedEnd || moved < 0.0002) {
      window.__k404.stopWalking?.();
    }
  };
  const origDecide2 = game.decide.bind(game);
  game.decide = function decide(go) {
    window.__k404.stopWalking?.();
    origDecide2(go);
  };
  const origQuit = game.quit?.bind(game);
  if (origQuit) {
    game.quit = function quit() {
      window.__k404.stopWalking?.();
      origQuit();
    };
  }
  setupWalkToggle(game);
}

function introSeen() {
  try { return localStorage.getItem(INTRO_KEY) === "1"; } catch { return false; }
}
function markIntro() {
  try { localStorage.setItem(INTRO_KEY, "1"); } catch {}
}

function buildIntro() {
  const el = document.createElement("div");
  el.className = "k404-intro hidden";
  el.id = "k404-intro";
  el.innerHTML = `
    <button class="k404-intro-skip" id="k404-skip" type="button">LEWATI</button>
    <div class="k404-intro-stage" id="k404-stage"></div>
    <button class="k404-intro-next" id="k404-next" type="button">LANJUT</button>
  `;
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
  let i = 0;
  let timer = 0;
  const render = () => {
    const step = INTRO_STEPS[i];
    stage.innerHTML = `<div class="k404-intro-kicker">${step.kicker}</div><h2>${step.title}</h2>${step.extra}<p>${step.body}</p>`;
    el.querySelector("#k404-next").textContent = i === INTRO_STEPS.length - 1 ? "MASUK LORONG" : "LANJUT";
  };
  const finish = () => {
    clearTimeout(timer);
    el.classList.add("hidden");
    markIntro();
    onDone();
  };
  const next = () => {
    if (i >= INTRO_STEPS.length - 1) finish();
    else {
      i += 1;
      render();
      timer = setTimeout(next, 4200);
    }
  };
  el.classList.remove("hidden");
  render();
  timer = setTimeout(next, 4200);
  el.querySelector("#k404-skip").onclick = finish;
  el.querySelector("#k404-next").onclick = next;
}

function unlockAudio() {
  try { window.__k404?.audio?.unlock?.(); } catch {}
  try {
    const ctx = window.__k404?.audio?.ctx;
    if (ctx && ctx.state === "suspended") ctx.resume();
  } catch {}
}

function hookAudio() {
  const resume = () => unlockAudio();
  window.addEventListener("pointerdown", resume, true);
  window.addEventListener("touchstart", resume, true);
  window.addEventListener("click", resume, true);
  window.addEventListener("keydown", resume, true);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") unlockAudio();
  });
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
    playIntro(() => {
      bypass = true;
      btn.click();
      bypass = false;
    });
  }, true);
}

waitGame().then((game) => {
  patchGame(game);
  hookAudio();
  hookStart();
  const hint = document.getElementById("hint");
  if (hint) hint.textContent = "Geser layar untuk melihat sekeliling · Ketuk JALAN untuk berjalan, BERHENTI untuk berhenti";
  window.__k404.playIntro = playIntro;
}).catch((err) => {
  console.error("koridor extras", err);
});
