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
    const ids = readIds(g.storageKey);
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
