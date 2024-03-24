import { useState, useEffect } from "react";

interface LocalStorageValue<T> {
  key: string;
  value: T;
  config?: {
    json?: boolean;
  };
}

export function useLocalStorage<T>(
  key: string,
  initial: T,
  config = { json: true }
): [T, React.Dispatch<React.SetStateAction<T>>] {
  const getInitialValue = (): T => {
    if (typeof window !== "undefined") {
      const item = localStorage.getItem(key);
      if (config.json && item) {
        return JSON.parse(item);
      } else {
        return item ? (item as unknown as T) : initial;
      }
    }
    return initial;
  };

  const [state, setState] = useState<T>(getInitialValue);

  useEffect(() => {
    if (config.json) {
      localStorage.setItem(key, JSON.stringify(state));
    } else {
      localStorage.setItem(key, state as string);
    }
  }, [state, key, config.json]);

  return [state, setState];
}
