'use client';

import { cn } from '@/models';
import { Render } from '@/components';
import { useOpenFolder } from '@/hooks';
import { useParams, useRouter } from 'next/navigation';
import { LoaderFolder } from '../parallel-routes/folder/loader';

export function ValidateFolder({ children }: cn) {
  const { isFolderOpen } = useOpenFolder();
  const { push } = useRouter();
  const params = useParams();
  const url_back = `/${params.lang}/inventory/${params.inventory_id}`;

  return (
    <Render
      condition={isFolderOpen}
      dependencies={[isFolderOpen]}
      fn={() => {
        if (!isFolderOpen) {
          push(url_back);
        }
      }}
    >
      <LoaderFolder>{children}</LoaderFolder>
    </Render>
  );
}
