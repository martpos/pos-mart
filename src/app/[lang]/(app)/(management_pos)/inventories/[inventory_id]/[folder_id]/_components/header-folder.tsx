/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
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
import { useDeleteFolderStore, useFoldersStore, useFolderStore } from '@/store';
import { FolderClosed, FolderOpen, MoreHorizontal } from 'lucide-react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ModalUpdateFolder } from './modal-edit-folder';

export function HeaderFolder() {
  const { folder, getFolder, refreshFolder } = useFolderStore();
  const { updateLocalFolder, deleteLocalFolder } = useFoldersStore();
  const [isOpenDialogDelete, setIsOpenDialogDelete] = useState(false);
  const [isOpenDialogUpdate, setIsOpenDialogUpdate] = useState(false);
  const { deleteFolder, isDeletingFolder } = useDeleteFolderStore();
  const router = useRouter();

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
  }, []);

  return (
    <div className="flex gap-5 w-full relative justify-between">
      <div className="flex gap-1 items-center w-[calc(100%-64px)]">
        {folder ? (
          <FolderOpen className="min-w-9 w-9 h-9 stroke-folder-border !stroke-[1px] fill-folder-background" />
        ) : (
          <FolderClosed className="min-w-9 w-9 h-9 stroke-folder-border !stroke-[1px] fill-folder-background" />
        )}
        <div className="flex flex-col w-full justify-center">
          {folder ? (
            <h4 className="m-0 p-0 text-ellipsis overflow-hidden whitespace-nowrap pr-8 leading-none">
              {folder?.name || 'Folder'}
            </h4>
          ) : (
            <Skeleton className="w-full max-w-32 h-4" />
          )}
          {folder ? (
            <p className="text-xs m-0 text-ellipsis overflow-hidden whitespace-nowrap pr-8 leading-none text-muted-foreground ">
              {folder.description || 'No description'}
            </p>
          ) : (
            <Skeleton className="w-full relative top-1 max-w-20 p" />
          )}
        </div>
      </div>
      <div className="flex gap-5 items-center">
        <AlertDialog open={isOpenDialogDelete} onOpenChange={setIsOpenDialogDelete}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure you want to delete this folder?</AlertDialogTitle>
              <AlertDialogDescription>
                By deleting this folder all products created in this folder will be permanently
                deleted.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <Button asChild variant="destructive">
                <AlertDialogAction
                  onClick={() => {
                    deleteFolder(folder_id, (res) => {
                      if (res.code === 200 && res.data) {
                        deleteLocalFolder(res.data.document.mmid);
                        router.push(`/${lang}/inventories/${inventory_id}`);
                      }
                    });
                  }}
                >
                  Yes, delete
                </AlertDialogAction>
              </Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        <ModalUpdateFolder
          isOpenDialog={isOpenDialogUpdate}
          setIsOpenDialog={setIsOpenDialogUpdate}
        />

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button disabled={!folder} className="bg-card" variant="outline" size={'icon'}>
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => setIsOpenDialogUpdate(true)}>
              Edit Folder
            </DropdownMenuItem>
            <DropdownMenuItem
              disabled={isDeletingFolder}
              onClick={() => setIsOpenDialogDelete(true)}
            >
              Delete Folder
            </DropdownMenuItem>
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
