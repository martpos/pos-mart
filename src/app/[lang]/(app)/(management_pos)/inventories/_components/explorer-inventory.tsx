/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { Input } from '@/components/ui/input';
import { Search, X } from 'lucide-react';
import { ListInventories } from './list-inventories';
import { useQueryState } from 'nuqs';
import { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import clsx from 'clsx';
import { useTranslation } from 'react-i18next';

export function ExplorerInventory() {
  const [search, setSearch] = useQueryState('search');
  const searchRef = useRef<HTMLInputElement>(null);
  const { t } = useTranslation();

  useEffect(() => {
    if (search?.length === 0 && search !== null) {
      setSearch(null);
    }
  }, [search]);

  return (
    <div className="space-y-5">
      <div className="relative">
        <Search className="absolute w-5 h-5 left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
        <Input
          ref={searchRef}
          value={search || ''}
          onChange={(e) => {
            setSearch(e.target.value);
          }}
          type="text"
          placeholder={t('inventories.search-placeholder')}
          className={clsx('pl-10 bg-card', {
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
      <ListInventories />
    </div>
  );
}
