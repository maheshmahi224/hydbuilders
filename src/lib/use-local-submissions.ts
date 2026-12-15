'use client';

import { useSyncExternalStore } from 'react';
import { getLocalSubmissions } from './static-forms';

const subscribe = (cb: () => void) => {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener('storage', cb);
  return () => window.removeEventListener('storage', cb);
};

const cache = new Map<string, { raw: string | null; parsed: unknown[] }>();

export function useLocalSubmissions<T = Record<string, unknown>>(table: string): T[] {
  return useSyncExternalStore(
    subscribe,
    () => {
      if (typeof window === 'undefined') return [] as T[];
      const key = `hydbuilders_local_${table}`;
      const raw = window.localStorage.getItem(key);
      const cached = cache.get(key);
      if (cached && cached.raw === raw) {
        return cached.parsed as T[];
      }
      const parsed = getLocalSubmissions<T>(table);
      cache.set(key, { raw, parsed });
      return parsed;
    },
    () => [] as T[]
  );
}
