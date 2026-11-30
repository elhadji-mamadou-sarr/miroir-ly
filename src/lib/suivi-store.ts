import { useSyncExternalStore } from "react";
import type { FollowUps } from "./suivi";

const KEY = "miroir.suivi";
const EMPTY: FollowUps = {};
let state: FollowUps = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.sessionStorage.getItem(KEY);
    if (raw) state = JSON.parse(raw) as FollowUps;
  } catch {
    /* ignore */
  }
}

export function setFollowUp(id: string, index: number) {
  load();
  state = { ...state, [id]: index };
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* ignore */
  }
  listeners.forEach((l) => l());
}

/** Réponses complémentaires du suivi, gardées dans l'onglet comme les réponses du questionnaire. */
export function useFollowUps(): FollowUps {
  return useSyncExternalStore(
    (cb) => {
      load();
      listeners.add(cb);
      cb();
      return () => listeners.delete(cb);
    },
    () => state,
    () => EMPTY,
  );
}
