import { useCallback, useEffect, useState } from "react";
import { VISIBLE_GAMES } from "./data/games";
import { BOOKS } from "./data/books";
import { GAME_BOOK_MAP } from "./data/gameBooks";

const VALID_IDS = new Set(BOOKS.map((b) => b.id));

/**
 * Setiap game menyimpan buku yang terbuka dengan kunci dan formatnya sendiri.
 * Adapter di bawah membaca format asli tiap game dan mengembalikan id buku
 * milik game itu sendiri (angka atau teks). Id tersebut lalu dipetakan ke rak
 * gabungan lewat GAME_BOOK_MAP, yang disusun berdasarkan judul dan penulis.
 */
type LocalId = string;
type Adapter = () => LocalId[];

function readJson(key: string): unknown {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as unknown;
  } catch {
    return null;
  }
}

/** Ubah daftar id (angka atau teks) menjadi daftar teks yang unik. */
function toIds(value: unknown): LocalId[] {
  if (!Array.isArray(value)) return [];
  const out: LocalId[] = [];
  for (const x of value) {
    if (typeof x === "number" && Number.isFinite(x)) out.push(String(x));
    else if (typeof x === "string" && x.trim() !== "") out.push(x.trim());
  }
  return [...new Set(out)];
}

/** Simpanan berupa array id langsung, mis. [1, 4] atau ["01", "02"]. */
function arrayAdapter(key: string): Adapter {
  return () => toIds(readJson(key));
}

/** Simpanan berupa objek dengan satu properti berisi daftar id. */
function objectAdapter(key: string, field: string): Adapter {
  return () => {
    const save = readJson(key);
    if (!save || typeof save !== "object" || Array.isArray(save)) return [];
    return toIds((save as Record<string, unknown>)[field]);
  };
}

/** Pemburu Bayangan menyimpan array id teks; versi lama memakai objek { unlockedIds }. */
function pemburuAdapter(): LocalId[] {
  const save = readJson("pemburu-bayangan-books-v1");
  if (Array.isArray(save)) return toIds(save);
  if (save && typeof save === "object") return toIds((save as Record<string, unknown>).unlockedIds);
  return [];
}

/** ELEMORA menyimpan buku kemenangan dan buku hiburan (saat kalah) secara terpisah. */
function elemoraAdapter(): LocalId[] {
  const save = readJson("elemora_save_v1");
  if (!save || typeof save !== "object" || Array.isArray(save)) return [];
  const s = save as Record<string, unknown>;
  return [...new Set([...toIds(s.unlockedBookIds), ...toIds(s.consolationBookIds)])];
}

/**
 * BOMBGO memberi buku awal (id 1) sejak awal, bahkan sebelum ada simpanan.
 * Jika daftar unlockedBooks kosong, game juga memakai buku awal itu.
 */
function bombgoAdapter(): LocalId[] {
  const save = readJson("bombgo_save_v1");
  if (!save || typeof save !== "object" || Array.isArray(save)) return ["1"];
  const ids = toIds((save as Record<string, unknown>).unlockedBooks);
  return ids.length ? ids : ["1"];
}

const ADAPTERS: Record<string, Adapter> = {
  "neo-tokyo-survivor": arrayAdapter("neo-archive-v1-tema"),
  "kaze-pedang-angin": arrayAdapter("kaze-pustaka-v1-tema"),
  elemora: elemoraAdapter,
  bombgo: bombgoAdapter,
  "sora-drift": arrayAdapter("sora-pustaka-v1-tema"),
  "galaksi-helix-3d": arrayAdapter("galaksi-pustaka-v1-tema"),
  "arkade-awan": arrayAdapter("perpustakaan-awan-v1-tema"),
  "ronin-neon": arrayAdapter("ronin-neon-books-v1"),
  "kapal-samudra": arrayAdapter("kapal-samudra-pustaka-v1"),
  "lonceng-batu": arrayAdapter("lonceng-pustaka-v1"),
  "pemburu-bayangan": pemburuAdapter,
  "koridor-404": arrayAdapter("koridor404-pustaka-v1"),
  "petualangan-angka": arrayAdapter("angka-pustaka-v1"),
  "stasiun-terakhir": arrayAdapter("stasiun-pustaka-v1"),
  duel: objectAdapter("jagoan-nusantara-save-v1", "unlockedBooks"),
  "kaset-99": arrayAdapter("kaset99-pustaka-v1"),
  "lantai-b3": arrayAdapter("lantaib3-pustaka-v1"),
  "loper-koran": objectAdapter("semuaide_loper_koran_v1", "portalBookIds"),
  "pasukan-mini": objectAdapter("semuaide_pasukan_mini_v1", "portalBookIds"),
  "gasing-tempur": objectAdapter("semuaide_gasing_tempur_v1", "portalBookIds"),
  "kursi-panas": objectAdapter("semuaide_kursi_panas_v1", "portalBookIds"),
};

/** Id buku game -> id rak portal. Id teks angka seperti "01" juga dicoba sebagai "1". */
function mapLocalId(gameId: string, local: LocalId): number | undefined {
  const map = GAME_BOOK_MAP[gameId];
  if (!map) return undefined;
  if (local in map) return map[local];
  if (/^\d+$/.test(local)) {
    const n = String(Number(local));
    if (n in map) return map[n];
  }
  return undefined;
}

export function readGameBooks(gameId: string): number[] {
  const adapter = ADAPTERS[gameId];
  if (!adapter) return [];
  let local: LocalId[] = [];
  try {
    local = adapter();
  } catch {
    return [];
  }
  const ids = local
    .map((x) => mapLocalId(gameId, x))
    .filter((x): x is number => typeof x === "number" && VALID_IDS.has(x));
  return [...new Set(ids)];
}

export interface Progress {
  /** game id -> unlocked portal book ids */
  byGame: Record<string, number[]>;
  /** book id -> game ids that unlocked it */
  sources: Record<number, string[]>;
  unique: number[];
}

export function readProgress(): Progress {
  const byGame: Record<string, number[]> = {};
  const sources: Record<number, string[]> = {};
  for (const g of VISIBLE_GAMES) {
    const ids = readGameBooks(g.id);
    byGame[g.id] = ids;
    for (const id of ids) {
      (sources[id] ||= []).push(g.id);
    }
  }
  const unique = Object.keys(sources)
    .map(Number)
    .sort((a, b) => a - b);
  return { byGame, sources, unique };
}

function same(a: Progress, b: Progress) {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function useProgress(): Progress {
  const [progress, setProgress] = useState<Progress>(readProgress);

  const refresh = useCallback(() => {
    const next = readProgress();
    setProgress((prev) => (same(prev, next) ? prev : next));
  }, []);

  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState === "visible") refresh();
    };
    window.addEventListener("storage", refresh);
    window.addEventListener("focus", refresh);
    window.addEventListener("pageshow", refresh);
    document.addEventListener("visibilitychange", onVisible);
    // Returning via back/forward cache or in-app navigation can skip events.
    const timer = window.setInterval(refresh, 1500);
    refresh();
    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("focus", refresh);
      window.removeEventListener("pageshow", refresh);
      document.removeEventListener("visibilitychange", onVisible);
      window.clearInterval(timer);
    };
  }, [refresh]);

  return progress;
}
