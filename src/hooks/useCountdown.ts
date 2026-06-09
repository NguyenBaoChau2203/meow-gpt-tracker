import { useState, useEffect } from 'react';
import { getRemainingSeconds } from '../utils/dateCalculations';

type Listener = (remaining: number) => void;
const listeners = new Map<string, Set<Listener>>();
let globalTimer: ReturnType<typeof setInterval> | null = null;
const TICK_MS = 1000;

function notify(key: string, remaining: number) {
  listeners.get(key)?.forEach((fn) => fn(remaining));
}

function startGlobalTimer() {
  if (globalTimer) return;
  globalTimer = setInterval(() => {
    const now = Date.now();
    listeners.forEach((_, key) => {
      const rem = Math.max(0, Math.floor((Number(key) - now) / 1000));
      notify(key, rem);
      if (rem === 0) listeners.delete(key);
    });
    if (listeners.size === 0 && globalTimer) {
      clearInterval(globalTimer);
      globalTimer = null;
    }
  }, TICK_MS);
}

export function useCountdown(resetTimeStr: string): number {
  const resetMs = new Date(resetTimeStr).getTime();
  const [remaining, setRemaining] = useState(() => getRemainingSeconds(resetTimeStr));
  const [prevResetTime, setPrevResetTime] = useState(resetTimeStr);

  // Derived state pattern: update remaining immediately if resetTimeStr changes
  if (resetTimeStr !== prevResetTime) {
    setPrevResetTime(resetTimeStr);
    setRemaining(getRemainingSeconds(resetTimeStr));
  }

  useEffect(() => {
    const key = String(resetMs);
    if (!listeners.has(key)) {
      listeners.set(key, new Set());
    }
    
    const fn: Listener = (r) => setRemaining(r);
    listeners.get(key)!.add(fn);
    startGlobalTimer();

    return () => {
      listeners.get(key)?.delete(fn);
      if (listeners.get(key)?.size === 0) {
        listeners.delete(key);
      }
    };
  }, [resetTimeStr, resetMs]);

  return remaining;
}
