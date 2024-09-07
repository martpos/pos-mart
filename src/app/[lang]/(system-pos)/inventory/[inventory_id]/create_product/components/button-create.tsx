'use client';

import { Button, Render } from '@/components';
import { useOpenFolder, useFolder, useInventory } from '@/hooks';
import { useDictionary } from '@/contexts';
import { cn } from '@/models';
import Link from 'next/link';

interface Props extends cn {
  slug: string;
  status: boolean;
}

export function ButtonCreate({ children = 'Create', status, slug }: Props) {
  const { isFolderOpen } = useOpenFolder();
  const { folderData } = useFolder();
  const { inventory } = useInventory();
  const { lang } = useDictionary();
  let isErrors = folderData?.code === 401 || folderData?.code === 404;

  return (
    <Render condition={isFolderOpen}>
      <Render condition={!isErrors}>
        <Button disabled={!status} className="shadow-none" variant="outline">
          <Link href={status ? `/${lang}/inventory/${inventory?.uuid}/create_product/${slug}` : ''}>{children}</Link>
        </Button>
      </Render>
    </Render>
  );
}
