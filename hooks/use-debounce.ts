import { useEffect, useState } from "react";

/**
 * Custom hook to debounce any rapidly changing value (e.g. search input).
 * @param value The value to be debounced
 * @param delay Delay in milliseconds (defaults to 300ms)
 * @returns The debounced value after delay
 */
export function useDebounce<T>(value: T, delay: number = 300): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  return debouncedValue;
}
