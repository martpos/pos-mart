'use client';

import { Button, Render } from '@/components';
import { Search, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useDebounceCallback } from 'usehooks-ts';
interface Props {
  name?: string;
  placeholder?: string;
  value?: string;
  onSubmit?(search: string): void;
  onChange?(search: string): void;
  clear?(): void;
  isSearch?: boolean;
}

export function InputSearch(props: Props) {
  const { onSubmit, onChange, clear, placeholder = 'Search', value = '' } = props;
  const [searchInputValue, setSearchInputValue] = useState(value);

  const handleSubmitBounce = useDebounceCallback((search: string) => {
    if (search !== '') {
      onSubmit && onSubmit(search);
    }
  }, 0);

  useEffect(() => {
    if (searchInputValue === '') {
      clear && clear();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchInputValue]);

  return (
    <div className="flex group items-center dark:bg-card bg-accent h-10 w-full rounded-md border dark:border-muted/50 border-muted text-sm overflow-hidden transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium group-focus-visible:outline-none group-focus-visible:ring-1 group-focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50">
      <Button
        variant="ghost"
        className="px-2 cursor-auto hover:text-neutral-500 pl-3 bg-transparent hover:bg-transparent text-neutral-500 "
      >
        <Search className="w-5 h-5 stroke-[1.5px]" />
      </Button>
      <input
        onChange={({ target: { value } }) => {
          setSearchInputValue(value);
          handleSubmitBounce(value);
          onChange && onChange(value);
        }}
        value={searchInputValue}
        placeholder={placeholder}
        className="w-full h-full bg-transparent placeholder:text-[#888888] focus:outline-none"
      />
      <Render condition={searchInputValue !== ''}>
        <Button
          onClick={() => {
            setSearchInputValue('');
            clear && clear();
          }}
          type="button"
          variant="ghost"
          className="min-w-7 w-7 px-0 mr-2 h-7 focus-visible:ring-0 focus:text-current focus:bg-card dark:bg-card bg-accent hover:bg-card text-neutral-500 hover:text-current"
        >
          <X className="w-4 h-4 stroke-[1.5px]" />
        </Button>
      </Render>
    </div>
  );
}
