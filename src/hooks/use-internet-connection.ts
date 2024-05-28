'use client';

import { useState, useEffect } from 'react';

export const useInternetConnection = () => {
  const [isOnline, setIsOnline] = useState<boolean>(() => {
    if (typeof navigator !== 'undefined') {
      return navigator.onLine;
    }
    return true;
  });

  const updateOnlineStatus = () => {
    if (typeof navigator !== 'undefined') {
      setIsOnline(navigator.onLine);
    }
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.addEventListener('online', updateOnlineStatus);
      window.addEventListener('offline', updateOnlineStatus);

      return () => {
        window.removeEventListener('online', updateOnlineStatus);
        window.removeEventListener('offline', updateOnlineStatus);
      };
    }
  }, []);

  return { isOnline };
};
