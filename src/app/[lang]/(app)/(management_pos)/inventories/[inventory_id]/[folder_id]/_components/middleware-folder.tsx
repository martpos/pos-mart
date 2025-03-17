/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useFoldersStore, useFolderStore } from '@/store';
import { FolderX } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect } from 'react';

export function MiddlewareFolder({ children }: { children: React.ReactNode }) {
  const { dataFolder } = useFolderStore();
  const { deleteLocalFolder } = useFoldersStore();
  const {
    lang,
    folder_id,
    inventory_id,
  }: { lang: string; folder_id: string; inventory_id: string } = useParams();

  useEffect(() => {
    if (dataFolder?.code === 404) {
      deleteLocalFolder(folder_id);
    }
  }, [dataFolder, folder_id]);

  if (dataFolder?.code === 404) {
    return (
      <div className="flex items-center justify-center">
        <div className="w-full">
          <Card className="flex items-center flex-col justify-center">
            <CardHeader className="text-center">
              <FolderX className="w-12 stroke-1 h-12 stroke-folder-border fill-folder-background mx-auto mb-4" />
              <CardTitle className="text-3xl font-bold">404</CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <h2 className="text-xl font-semibold">Folder not found</h2>
              <p className="text-muted-foreground max-w-sm">
                The folder you are looking for could not be found. It might have been removed or the
                URL is incorrect. Please verify the link or explore all folders.
              </p>
            </CardContent>
            <CardFooter className="flex justify-center">
              <Button asChild>
                <Link href={`/${lang}/inventories/${inventory_id}`}>All Folders</Link>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    );
  }

  return children;
}
