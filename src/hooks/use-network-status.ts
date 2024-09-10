'use client';

import { useEffect, useState } from 'react';
import { toast } from 'sonner';

export const useNetworkStatus = () => {
  const [isOnline, setNetwork] = useState(typeof window !== 'undefined' ? window.navigator.onLine : true);

  const toastNetwork = () => {
    !isOnline && toast.info('You are not connected to the internet');
  };

  useEffect(() => {
    const updateNetwork = () => {
      setNetwork(window.navigator.onLine);
    };

    window.addEventListener('offline', updateNetwork);
    window.addEventListener('online', updateNetwork);

    return () => {
      window.removeEventListener('offline', updateNetwork);
      window.removeEventListener('online', updateNetwork);
    };
  }, []);

  return { isOnline, toastNetwork };
};
