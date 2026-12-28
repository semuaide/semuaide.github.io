/**
 * Katalog game portal.
 * Untuk menambah game baru: cukup tambahkan satu entri di GAMES.
 * Urutan entri = urutan kartu di beranda dan urutan pill progres gabungan.
 * storageKey harus sama dengan kunci localStorage yang dipakai game itu
 * untuk menyimpan daftar id buku yang sudah terbuka (array angka JSON).
 */
export interface GameInfo {
  id: string;
  name: string;
  shortName: string;
  url: string;
  storageKey: string;
  image: string;
  imageWebp: string;
  imageAlt: string;
  hook: string;
  pills: string[];
  accent: string;
  accentDeep: string;
  tint: string;
}

export const GAMES: GameInfo[] = [
  {
    id: "neo-tokyo-survivor",
    name: "Neo-Tokyo Survivor",
    shortName: "Neo-Tokyo",
    url: "https://semuaide.github.io/neo-tokyo-survivor/",
    storageKey: "neo-archive-v1",
    image: "./games/neo-tokyo-survivor.jpg",
    imageWebp: "./games/neo-tokyo-survivor.webp",
    imageAlt: "Cuplikan permainan Neo-Tokyo Survivor di arena neon",
    hook: "Bertahan dari monster siber bersama Mecha-Neko dan rebut kapsul data.",
    pills: ["Aksi", "Survivor", "Boss Rush"],
    accent: "#7b8cff",
    accentDeep: "#5563d6",
    tint: "#eef0ff",
  },
  {
    id: "kaze-pedang-angin",
    name: "KAZE: Pedang Angin",
    shortName: "KAZE",
    url: "https://semuaide.github.io/kaze-pedang-angin/",
    storageKey: "kaze-pustaka-v1",
    image: "./kaze-preview.jpg",
    imageWebp: "./kaze-preview.webp",
    imageAlt: "Cuplikan sling-dash KAZE: Pedang Angin di arena kuil senja",
    hook: "Tarik, incar dalam gerak lambat, lalu lepas untuk melesat menebas musuh di kuil senja 3D.",
    pills: ["Aksi", "Sling-Dash", "Kuil Senja"],
    accent: "#d4654a",
    accentDeep: "#a8432f",
    tint: "#fff1e6",
  },
  {
    id: "pulau-mini",
    name: "Pulau Mini",
    shortName: "Pulau Mini",
    url: "https://semuaide.github.io/pulau-mini/",
    storageKey: "pulau-pustaka-v1",
    image: "./pulau-mini-preview.jpg",
    imageWebp: "./pulau-mini-preview.webp",
    imageAlt: "Cuplikan diorama heksagon Pulau Mini di atas laut",
    hook: "Susun ubin heksagon, bangun desa dan hutan, dan jelajahi diorama pulau 3D yang santai.",
    pills: ["Santai", "Puzzle", "Diorama"],
    accent: "#3eaa8a",
    accentDeep: "#2b7d66",
    tint: "#e8f7f2",
  },
  {
    id: "sora-drift",
    name: "Sora Drift",
    shortName: "Sora Drift",
    url: "https://semuaide.github.io/sora-drift/",
    storageKey: "sora-pustaka-v1",
    image: "./sora-drift-preview.jpg",
    imageWebp: "./sora-drift-preview.webp",
    imageAlt: "Cuplikan terbang menembus Cincin Angin di lautan awan Sora Drift",
    hook: "Menyelam mengumpulkan kecepatan, lalu tarik naik menembus Cincin Angin di lautan awan 3D.",
    pills: ["Terbang", "Awan 3D", "Santai"],
    accent: "#c95b3c",
    accentDeep: "#9b3f27",
    tint: "#fff1eb",
  },
  {
    id: "galaksi-helix-3d",
    name: "Galaksi Helix 3D",
    shortName: "Galaksi Helix",
    url: "https://semuaide.github.io/galaksi-helix-3d/",
    storageKey: "galaksi-pustaka-v1",
    image: "./games/galaksi-helix-3d.jpg",
    imageWebp: "./games/galaksi-helix-3d.webp",
    imageAlt: "Cuplikan permainan Galaksi Helix 3D di menara orbit",
    hook: "Putar menara bintang, hancurkan cincin planet, dan raih buku kosmik.",
    pills: ["3D", "Menara Orbit", "Turbo"],
    accent: "#8b7cf0",
    accentDeep: "#6556c9",
    tint: "#f3efff",
  },
  {
    id: "arkade-awan",
    name: "Arkade Awan",
    shortName: "Arkade Awan",
    url: "https://semuaide.github.io/arkade-awan/",
    storageKey: "perpustakaan-awan-v1",
    image: "./games/arkade-awan.jpg",
    imageWebp: "./games/arkade-awan.webp",
    imageAlt: "Cuplikan permainan Arkade Awan di pulau langit",
    hook: "Lompati pulau awan, kumpulkan kristal, dan buka peti buku.",
    pills: ["Petualangan", "4 Mode", "Pulau Langit"],
    accent: "#ff9a76",
    accentDeep: "#e56b4e",
    tint: "#fff1ea",
  },
];
