'use client';

import { useLocalStorage } from 'usehooks-ts';

export const useLayoutFolder = () => {
  const [layoutFolder, setLayoutFolder] = useLocalStorage<'grid' | 'rows'>('layout-folders', 'rows');
  const switchLayoutFolder = () => {
    layoutFolder === 'grid' ? setLayoutFolder('rows') : setLayoutFolder('grid');
  };

  return {
    layoutFolder,
    switchLayoutFolder,
  };
};
