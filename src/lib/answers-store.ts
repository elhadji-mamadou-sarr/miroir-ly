import { useSyncExternalStore } from "react";
import { EMPTY_ANSWERS, type Answers } from "./questionnaire";

const KEY = "miroir.answers";
let state: Answers = EMPTY_ANSWERS;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.sessionStorage.getItem(KEY);
    if (raw) state = { ...EMPTY_ANSWERS, ...(JSON.parse(raw) as Partial<Answers>) };
  } catch {
    /* ignore */
  }
}

function subscribe(cb: () => void) {
  load();
  listeners.add(cb);
  cb();
  return () => listeners.delete(cb);
}

export function setAnswer<K extends keyof Answers>(key: K, value: Answers[K]) {
  load();
  state = { ...state, [key]: value };
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* ignore */
  }
  listeners.forEach((l) => l());
}

export function resetAnswers() {
  state = EMPTY_ANSWERS;
  try {
    window.sessionStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
  listeners.forEach((l) => l());
}

/** Answers kept for this browser tab (sessionStorage); server render sees empty answers. */
export function useAnswers(): Answers {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => EMPTY_ANSWERS,
  );
}
