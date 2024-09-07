'use client';

import { Button, Render } from '@/components';
import { useFolder, useOpenFolder } from '@/hooks';
import { cn } from '@/models';
import { Loader2 } from 'lucide-react';
import { useParams, usePathname, useRouter } from 'next/navigation';

export function LoaderFolder({ children }: cn) {
  const { folderData } = useFolder();
  const { closeFolder } = useOpenFolder();
  const { push } = useRouter();
  const { inventory_id, lang }: { lang: string; inventory_id: string } = useParams();
  const path = usePathname();

  const pathInventoryContent = `/${lang}/inventory/${inventory_id}`;
  const isPathInventoryContent = path === pathInventoryContent;
  let isErrors = folderData?.code === 401 || folderData?.code === 404;

  return (
    <Render
      condition={folderData !== undefined}
      failed={
        <div className="w-full h-[400px] flex justify-center items-center">
          <Loader2 className="stroke-1 animate-spin" />
        </div>
      }
    >
      <Render
        condition={!isErrors}
        failed={
          <div className="w-full h-[400px] flex-col gap-3 flex justify-center items-center">
            <span className="text-xl font-semibold">{folderData?.message}</span>
            <Button
              onClick={() => {
                if (isPathInventoryContent) {
                  push(pathInventoryContent);
                }
                closeFolder();
              }}
              variant="secondary"
            >
              Folders
            </Button>
          </div>
        }
      >
        {children}
      </Render>
    </Render>
  );
}
