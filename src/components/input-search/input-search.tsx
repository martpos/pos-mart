'use client';

import { Button } from '@/components';
import { X } from 'lucide-react';
import { useState, forwardRef } from 'react';
import { useDebounceCallback } from 'usehooks-ts';
import * as Icon from 'lucide-react';
import useFocus from '@/hooks/use-focus';
import clsx from 'clsx';

interface Props {
  name?: string;
  placeholder?: string;
  value?: string;
  onSubmit?(search: string): void;
  onChange?(search: string): void;
  clear?(): void;
  isSearch?: boolean;
  autoFocus?: boolean;
  disabled?: boolean;
  className?: string;
  debounceDelay?: number;
  icon?: keyof typeof Icon | undefined;
  focusStyles?: boolean;
}

const InputSearch = forwardRef<HTMLInputElement, Props>((props, ref) => {
  const {
    onSubmit,
    onChange,
    clear,
    placeholder = 'Search',
    value = '',
    icon = 'Search',
    debounceDelay = 300,
    autoFocus,
    disabled,
    className,
    focusStyles = true,
    isSearch,
  } = props;

  const [searchInputValue, setSearchInputValue] = useState(value);
  const handleSubmitBounce = useDebounceCallback((search: string) => {
    onSubmit && onSubmit(search);
  }, debounceDelay);

  const IconComponent = Icon[icon || 'Search'] as React.ElementType;
  const { ref: focusRef, isFocused } = useFocus<HTMLInputElement>();

  return (
    <div
      className={clsx(
        'flex group items-center dark:bg-card bg-accent h-10 w-full rounded-md border dark:border-muted/50 text-sm overflow-hidden transition-all file:border-0 file:bg-transparent file:text-sm file:font-medium',
        {
          'ring-1 ring-ring/50 outline-none': isFocused && focusStyles,
          'cursor-not-allowed opacity-50': disabled,
        },
        className,
      )}
    >
      <Button
        variant="ghost"
        className="px-2 cursor-auto hover:text-neutral-500 pl-3 bg-transparent hover:bg-transparent text-neutral-500 "
      >
        <IconComponent
          className={clsx('w-5 h-5 stroke-[1.5px] text-neutral-500', {
            'text-primary': isFocused,
          })}
        />
      </Button>
      <input
        disabled={disabled}
        ref={ref || focusRef}
        autoFocus={autoFocus}
        onChange={({ target: { value } }) => {
          setSearchInputValue(value);
          handleSubmitBounce(value);
          onChange && onChange(value);
        }}
        value={searchInputValue}
        placeholder={placeholder}
        className="w-full h-full bg-transparent placeholder:text-[#888888] focus:outline-none"
      />
      {searchInputValue !== '' && (
        <Button
          disabled={isSearch}
          onClick={() => {
            clear && clear();
            setSearchInputValue('');
          }}
          type="button"
          variant="ghost"
          className="min-w-7 w-7 px-0 mr-2 h-7 focus-visible:ring-0 focus:text-current focus:bg-card dark:bg-card bg-accent hover:bg-card text-neutral-500 hover:text-current"
        >
          {isSearch ? (
            <Icon.Loader className="w-4 h-4 animate-spin" />
          ) : (
            <X className="w-4 h-4 stroke-[1.5px]" />
          )}
        </Button>
      )}
    </div>
  );
});

InputSearch.displayName = 'InputSearch';

export { InputSearch };
