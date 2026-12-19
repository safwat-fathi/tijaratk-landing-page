"use client";

import { useEffect, useState } from "react";

/** useState persisted to localStorage. Keep images out of it (size); store settings only. */
export function useStoredState<T extends object>(key: string, init: T) {
  const [value, setValue] = useState<T>(init);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const s = localStorage.getItem(key);
      if (s) setValue({ ...init, ...JSON.parse(s) });
    } catch {}
    setLoaded(true);
  }, [key]);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }, [key, value, loaded]);

  return [value, setValue] as const;
}
