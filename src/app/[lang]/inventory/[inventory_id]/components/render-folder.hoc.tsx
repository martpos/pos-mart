'use client';

import { cn } from '@/models';
import { Render } from '@/components';
import { useOpenFolder } from '@/hooks';
import { ParallelFolderBrowser } from '../parallel-routes';

export function RenderFolderHoc({ children }: cn) {
  const { isFolderOpen } = useOpenFolder();

  return (
    <Render condition={isFolderOpen} failed={<ParallelFolderBrowser />}>
      {children}
    </Render>
  );
}
