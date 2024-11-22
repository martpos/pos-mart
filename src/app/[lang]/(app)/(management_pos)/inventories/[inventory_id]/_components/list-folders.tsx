/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { Folder } from '@/models/services';
import { useFoldersStore } from '@/store';
import { useParams, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { CardFolder } from './card-folder';

export function ListFolders() {
  const { inventory_id }: { inventory_id: string } = useParams();
  const { getFolders, isLoadingFolders, paginationFolders, refreshFolders } = useFoldersStore();
  const searchParams = useSearchParams();
  const search = searchParams.get('search');
  const [filteredFolders, setFilteredFolders] = useState<Folder[] | undefined>(undefined);

  useEffect(() => {
    if (paginationFolders === undefined) {
      getFolders(inventory_id);
    } else {
      refreshFolders(inventory_id);
    }
  }, [inventory_id]);

  useEffect(() => {
    if (search && paginationFolders) {
      const localResults = paginationFolders.docs.filter((folder) =>
        folder.name.toLowerCase().includes(search.toLowerCase()),
      );

      if (localResults.length > 0) {
        setFilteredFolders(localResults);
      } else {
        setFilteredFolders([]);
      }
    } else if (paginationFolders) {
      setFilteredFolders(paginationFolders.docs);
    }
  }, [search, paginationFolders]);

  if (!paginationFolders || isLoadingFolders || filteredFolders === undefined) {
    return (
      <div className="w-full h-[300px] flex items-center justify-center border rounded-md bg-card text-sm text-muted-foreground">
        Loading...
      </div>
    );
  }

  if (search && !filteredFolders.length) {
    return (
      <div className="w-full h-[300px] flex items-center justify-center border rounded-md bg-card text-sm text-muted-foreground">
        No matching folder was found for your search.
      </div>
    );
  }

  if (paginationFolders.docs.length === 0) {
    return (
      <div className="w-full h-[300px] flex items-center justify-center border rounded-md bg-card text-sm text-muted-foreground">
        No folders found
      </div>
    );
  }

  if (paginationFolders.total_items === 0) {
    return (
      <div className="w-full h-[300px] flex items-center justify-center border rounded-md bg-card text-sm text-muted-foreground">
        No more folders
      </div>
    );
  }

  const sortedFolders = [...filteredFolders].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
  );

  return (
    <div className="border rounded-md overflow-hidden">
      {sortedFolders.map((folder) => {
        return <CardFolder key={folder.mmid} folder={folder} />;
      })}
    </div>
  );
}
