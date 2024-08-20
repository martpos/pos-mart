'use client';

import { Button, Render } from '@/components';
import { Loader, Search, X } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useDebounceCallback, useLocalStorage } from 'usehooks-ts';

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
  const { name = 'searchinputvalue', onSubmit, onChange, clear, placeholder = 'Search', value = '', isSearch } = props;
  const { register, handleSubmit } = useForm();
  const [searchInputValue, setSearchInputValue] = useLocalStorage(name, value);

  const handleSubmitBounce = useDebounceCallback((search: string) => {
    onSubmit && onSubmit(search);
  }, 300);

  return (
    <form
      onSubmit={handleSubmit(({ search }) => {
        handleSubmitBounce(search);
      })}
      className="flex h-9 w-full rounded-lg border border-input bg-transparent text-sm overflow-hidden transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
    >
      <input
        {...register('search')}
        onChange={({ target: { value } }) => {
          setSearchInputValue(value);
          onChange && onChange(value);
        }}
        value={searchInputValue}
        placeholder={placeholder}
        className="w-full pl-3 h-full bg-card placeholder:text-muted-foreground focus:outline-none"
      />
      <Render condition={searchInputValue !== ''}>
        <Button
          onClick={() => {
            setSearchInputValue('');
            clear && clear();
          }}
          type="button"
          variant="ghost"
          className="px-2 focus-visible:ring-0 focus:text-current hover:bg-transparent text-neutral-500 hover:text-current"
        >
          <X className="w-5 h-5 stroke-[1.5px]" />
        </Button>
      </Render>
      <Button
        type={isSearch ? 'button' : 'submit'}
        variant="secondary"
        className="border-l focus-visible:ring-0 focus:text-current text-neutral-500 hover:text-current rounded-tl-none rounded-bl-none"
      >
        <Render
          condition={!isSearch}
          failed={
            <span className="w-5 h-5 flex items-center justify-center">
              <Loader className="w-4 h-4 stroke-[1.5px] animate-spin" />
            </span>
          }
        >
          <Search className="w-5 h-5 stroke-[1.5px]" />
        </Render>
      </Button>
    </form>
  );
}
