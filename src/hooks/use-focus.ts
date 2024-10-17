import { useState, useEffect, useRef } from 'react';

const useFocus = <T extends HTMLElement>() => {
  const [isFocused, setIsFocused] = useState(false);
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const handleFocus = () => setIsFocused(true);
    const handleBlur = () => setIsFocused(false);

    const element = ref.current;
    if (element) {
      element.addEventListener('focus', handleFocus);
      element.addEventListener('blur', handleBlur);
    }

    return () => {
      if (element) {
        element.removeEventListener('focus', handleFocus);
        element.removeEventListener('blur', handleBlur);
      }
    };
  }, []);

  return { ref, isFocused };
};

export default useFocus;
