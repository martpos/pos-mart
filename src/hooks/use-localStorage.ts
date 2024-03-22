import { useState, useEffect } from "react";

interface LocalStorageValue<T> {
  key: string;
  value: T;
}

export function useLocalStorage<T>(
  key: string,
  initial: T
): [T, React.Dispatch<React.SetStateAction<T>>] {
  const getInitialValue = (): T => {
    if (typeof window !== "undefined") {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : initial;
    }
    return initial;
  };

  const [state, setState] = useState<T>(getInitialValue);

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(state));
  }, [state, key]);

  return [state, setState];
}
