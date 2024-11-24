/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Skeleton } from '@/components/ui/skeleton';
import { useFoldersStore, useFolderStore } from '@/store';
import clsx from 'clsx';
import { FolderClosed, FolderOpen, MoreHorizontal } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect } from 'react';

export function HeaderFolder() {
  const { folder, getFolder, refreshFolder } = useFolderStore();
  const { updateLocalFolder } = useFoldersStore();
  const {
    folder_id,
    inventory_id,
    lang,
  }: { folder_id: string; inventory_id: string; lang: string } = useParams();

  useEffect(() => {
    if (folder === undefined) {
      getFolder(folder_id);
    } else {
      refreshFolder(folder_id, (res) => {
        if (res.data) {
          updateLocalFolder(res.data.document, folder_id);
        }
      });
    }
  }, [folder_id]);

  return (
    <div className="flex gap-5 w-full relative justify-between">
      <div className="flex gap-1 items-center w-[calc(100%-64px)]">
        {folder ? (
          <FolderOpen className="min-w-9 w-9 h-9 stroke-folder-border stroke-[1px] fill-folder-background" />
        ) : (
          <FolderClosed className="min-w-9 w-9 h-9 stroke-folder-border stroke-[1px] fill-folder-background" />
        )}
        <div className="flex flex-col w-full justify-center">
          {folder ? (
            <h4 className="m-0 p-0 text-ellipsis overflow-hidden whitespace-nowrap pr-8 leading-none">
              {folder?.name || 'Folder'}
            </h4>
          ) : (
            <Skeleton className="w-full max-w-32 h-4" />
          )}
          <p
            className={clsx('text-xs m-0', {
              'text-muted-foreground': !folder,
              'text-green-500': folder,
            })}
          >
            {folder ? 'Open' : 'Opening...'}
          </p>
        </div>
      </div>
      <div className="flex gap-5 items-center">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button disabled={!folder} className="bg-card" variant="outline" size={'icon'}>
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Edit Folder</DropdownMenuItem>
            <DropdownMenuItem>Delete Folder</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href={`/${lang}/inventories/${inventory_id}`}>Close Folder</Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
