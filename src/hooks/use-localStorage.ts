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
      if (config.json) {
        return item ? JSON.parse(item) : initial;
      } else {
        return initial;
      }
    }
    return initial;
  };

  const [state, setState] = useState<T>(getInitialValue);

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(state));
  }, [state, key]);

  return [state, setState];
}
