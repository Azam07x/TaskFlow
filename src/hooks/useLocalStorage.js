import { useEffect, useState } from 'react';

/**
 * Custom React hook that synchronizes state with browser Local Storage.
 * Uses lazy initialization to read existing data on mount without overwriting
 * stored values, and supports an optional sanitizer/validator function.
 *
 * @template T
 * @param {string} key - Local Storage key
 * @param {T | (() => T)} initialValue - Fallback value when storage is empty or invalid
 * @param {(parsed: unknown) => T} [validator] - Optional validator/sanitizer for parsed JSON
 * @returns {[T, import('react').Dispatch<import('react').SetStateAction<T>>]}
 */
export function useLocalStorage(key, initialValue, validator) {
  const [storedValue, setStoredValue] = useState(() => {
    const fallback = typeof initialValue === 'function' ? initialValue() : initialValue;

    if (typeof window === 'undefined' || !window.localStorage) {
      return fallback;
    }

    try {
      const raw = window.localStorage.getItem(key);
      if (raw === null) {
        return fallback;
      }
      const parsed = JSON.parse(raw);
      return typeof validator === 'function' ? validator(parsed) : parsed;
    } catch (error) {
      console.warn(`Failed to read "${key}" from Local Storage:`, error);
      return fallback;
    }
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.localStorage) {
      return;
    }

    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.warn(`Failed to save "${key}" to Local Storage:`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}
