/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { useBoxesStore } from '@/store';
import { useEffect } from 'react';

export function InitialStateBoxes({ children }: { children: React.ReactNode }) {
  const { getBoxes, boxes } = useBoxesStore();

  useEffect(() => {
    if (boxes === undefined) {
      getBoxes();
    }
  }, [boxes]);

  return children;
}
