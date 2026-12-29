import { useCallback, useEffect, useState } from "react";
import { GAMES } from "./data/games";
import { BOOKS } from "./data/books";

const VALID_IDS = new Set(BOOKS.map((b) => b.id));

/** Each game stores a JSON array of unlocked book ids, e.g. [1, 4, 12]. */
export function readIds(key: string): number[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const ids = parsed
      .map((x) => (typeof x === "string" && /^\d+$/.test(x) ? Number(x) : x))
      .filter((x): x is number => typeof x === "number" && VALID_IDS.has(x));
    return [...new Set(ids)];
  } catch {
    return [];
  }
}

/** ELEMORA keeps unlocked books inside its own save object, with its own book ids. */
const ELEMORA_BOOK_MAP: Record<number, number> = {"1": 37, "2": 38, "3": 39, "4": 40, "5": 41, "6": 18, "7": 42, "8": 43, "9": 44, "10": 45, "11": 46, "12": 47, "13": 48, "14": 17, "15": 49, "16": 50, "17": 51, "18": 52, "19": 53, "20": 54};

function readElemoraIds(): number[] {
  try {
    const raw = localStorage.getItem("elemora_save_v1");
    if (!raw) return [];
    const save = JSON.parse(raw) as { unlockedBookIds?: unknown; consolationBookIds?: unknown };
    const all = [
      ...(Array.isArray(save?.unlockedBookIds) ? save.unlockedBookIds : []),
      ...(Array.isArray(save?.consolationBookIds) ? save.consolationBookIds : []),
    ];
    return [...new Set(all.map((x) => ELEMORA_BOOK_MAP[Number(x)]).filter((x): x is number => VALID_IDS.has(x)))];
  } catch {
    return [];
  }
}

/** BOMBGO keeps unlocked books, including consolation rewards, in unlockedBooks. */
const BOMBGO_BOOK_MAP: Record<number, number> = {"1": 1, "2": 4, "3": 5, "4": 11, "5": 55, "6": 56, "7": 6, "8": 2, "9": 9, "10": 24, "11": 12, "12": 14, "13": 26, "14": 3, "15": 7, "16": 15, "17": 57, "18": 58, "19": 36, "20": 34};
function readBombgoIds(): number[] {
  try {
    const raw = localStorage.getItem("bombgo_save_v1");
    if (!raw) return [];
    const save = JSON.parse(raw) as { unlockedBooks?: unknown };
    const all = Array.isArray(save?.unlockedBooks) ? save.unlockedBooks : [];
    return [...new Set(all.map((x) => BOMBGO_BOOK_MAP[Number(x)]).filter((x): x is number => VALID_IDS.has(x)))];
  } catch {
    return [];
  }
}

export interface Progress {
  /** game id -> unlocked book ids */
  byGame: Record<string, number[]>;
  /** book id -> game ids that unlocked it */
  sources: Record<number, string[]>;
  unique: number[];
}

export function readProgress(): Progress {
  const byGame: Record<string, number[]> = {};
  const sources: Record<number, string[]> = {};
  for (const g of GAMES) {
    const ids = g.id === "elemora" ? readElemoraIds() : g.id === "bombgo" ? readBombgoIds() : readIds(g.storageKey);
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
