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
