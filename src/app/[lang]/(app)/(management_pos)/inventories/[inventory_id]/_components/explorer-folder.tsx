/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import clsx from 'clsx';
import { Plus, Search, X } from 'lucide-react';
import { useQueryState } from 'nuqs';
import { useEffect, useRef } from 'react';
import { ListFolders } from './list-folders';

export function ExplorerFolder() {
  const [search, setSearch] = useQueryState('search');
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (search?.length === 0 && search !== null) {
      setSearch(null);
    }
  }, [search]);

  return (
    <div className="space-y-5">
      <div className="flex gap-5 items-center justify-between">
        <div className="relative w-full">
          <Search className="absolute w-5 h-5 left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
          <Input
            ref={searchRef}
            value={search || ''}
            onChange={(e) => {
              setSearch(e.target.value);
            }}
            type="text"
            placeholder="Search folders..."
            className={clsx('pl-10 bg-card w-full', {
              'pr-10': search !== '' || search !== null,
            })}
          />
          {search && search?.length > 0 && (
            <Button
              size="icon"
              className="h-7 w-7 flex items-center justify-center absolute cursor-pointer right-2 top-1/2 transform -translate-y-1/2 text-muted-foreground"
              variant="ghost"
              onClick={() => {
                setSearch(null);
                if (searchRef.current) {
                  searchRef.current.focus();
                }
              }}
            >
              <X />
            </Button>
          )}
        </div>
        <Button className="flex gap-1 items-center">
          <Plus />
          Create Folder
        </Button>
      </div>
      <ListFolders />
    </div>
  );
}
