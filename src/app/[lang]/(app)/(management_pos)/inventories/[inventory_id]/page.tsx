'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { FolderSearch, Plus } from 'lucide-react';
import { CardFolder } from './_components';
import { DATA_FOLDER_MOCK } from './_data';
import { useEffect } from 'react';
import { getInventoryFoldersService } from '@/services/folder.service';
import { useParams } from 'next/navigation';

export default function PageInventoryID() {
  const { inventory_id }: { inventory_id: string } = useParams();

  useEffect(() => {
    getInventoryFoldersService(inventory_id);
  }, []);

  return (
    <div>
      <div className="space-y-5">
        <div className="flex gap-5 items-center justify-between">
          <div className="relative w-full">
            <FolderSearch className="absolute w-5 h-5 left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <Input type="text" placeholder="Search..." className="pl-10 w-full" />
          </div>
          <Button className="flex gap-1 items-center">
            <Plus />
            Create Folder
          </Button>
        </div>
        <div>
          {DATA_FOLDER_MOCK.map((folder) => {
            return <CardFolder key={folder.mmid} folder={folder} />;
          })}
        </div>
      </div>
    </div>
  );
}
