import { useState, useEffect, useCallback } from 'react';

const STORAGE_VERSION = 1;

/**
 * A hook that syncs React state with localStorage safely.
 * Includes versioning, cross-tab synchronization, and error recovery.
 */
export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T | ((val: T) => T)) => void] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) return initialValue;
      
      const parsed = JSON.parse(raw);
      // Data migration schema check
      if (parsed?.version !== STORAGE_VERSION) {
        console.warn(`Storage version mismatch for ${key}, resetting to default.`);
        return initialValue;
      }
      return parsed.data;
    } catch (error) {
      console.error(`localStorage parse error for "${key}":`, error);
      // Backup corrupted data before reset
      const corrupted = window.localStorage.getItem(key);
      if (corrupted) {
        window.localStorage.setItem(`${key}.corrupt.${Date.now()}`, corrupted);
      }
      return initialValue;
    }
  });

  const setValue = useCallback((value: T | ((val: T) => T)) => {
    try {
      const newValue = value instanceof Function ? value(storedValue) : value;
      setStoredValue(newValue);
      
      const payload = JSON.stringify({ version: STORAGE_VERSION, data: newValue });
      window.localStorage.setItem(key, payload);
      
      // Cross-tab sync dispatch
      window.dispatchEvent(new StorageEvent('storage', { key, newValue: payload }));
    } catch (error) {
      console.error(`localStorage set error for "${key}":`, error);
    }
  }, [key, storedValue]);

  // Listen for changes from other tabs
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === key && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue);
          if (parsed.version === STORAGE_VERSION) {
            setStoredValue(parsed.data);
          }
        } catch { 
          // Ignore parsing errors from other tabs
        }
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [key]);

  return [storedValue, setValue];
}
