'use client';

import { Button, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, Render } from '@/components';
import { TimeAgo } from '@/components/time-ago';
import { useBasicProductActions, useBasicProductsFolder } from '@/hooks';
import { BasicProduct } from '@/models';
import { FormatPrice, formatDateToMonthDayYear } from '@/utilities';
import clsx from 'clsx';
import { Circle, Copy, Layers2, MoreHorizontal, Move, Pen, Tag, Trash } from 'lucide-react';
import Image from 'next/image';
import { ModalEditBasicProduct } from '../modals';

export function CardBasicProducts({
  name,
  price,
  createdAt,
  updatedAt,
  picture,
  uuid,
  folder_id,
  inventory_id,
  create_by,
  mid,
}: BasicProduct) {
  function Information({ className }: { className: string }) {
    return (
      <div className={clsx('flex flex-col', className)}>
        <p className="text-sm flex items-center gap-1 text-neutral-500">
          Status
          <Circle className="w-2 h-2 text-green-500 fill-green-500" />
        </p>
        <p className="text-sm text-neutral-500">
          Amount <span className="font-medium">1</span>
        </p>
        <p className="text-sm text-neutral-500">
          Created ago{' '}
          <span className="font-medium">
            <TimeAgo dateString={createdAt} />
          </span>
        </p>
        <p className="text-sm text-neutral-500">
          Last update <span className="font-medium">{formatDateToMonthDayYear(updatedAt)}</span>
        </p>
      </div>
    );
  }
  const { deleteBasicProduct, createBasicProduct } = useBasicProductActions();
  const { refreshDataBasicProducts } = useBasicProductsFolder();

  return (
    <Render>
      <article className="flex justify-between border bg-card p-3 gap-2 rounded-xl">
        <div className="flex gap-3">
          {picture?.url ? (
            <Image
              className="rounded-xl w-[80px] h-[80px] bg-muted"
              src={picture?.url}
              alt="product name"
              height={80}
              width={80}
              quality={100}
              priority
            />
          ) : (
            <span className="w-[80px] min-w-[80px] h-[80px] flex items-center justify-center bg-muted rounded-xl">
              <Tag className="icon" />
            </span>
          )}
          <div className="flex flex-col w-full">
            <div className="flex flex-col">
              <span className="font-semibold text-lg">{name ?? 'Name'}</span>
              <p className="text-sm text-neutral-500">No description</p>
            </div>
            <Information className="md:hidden" />
            <p className="text-sm max-w-[100px] text-green-500">
              <span className="font-medium">{FormatPrice(price) ?? '$0'}</span>{' '}
              <span className="text-neutral-500">Price</span>
            </p>
          </div>
        </div>
        <div className="flex xl:gap-40">
          <Information className="max-md:hidden pr-20" />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button className="px-[9px]" variant="ghost">
                <MoreHorizontal className="icon" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem asChild className="flex gap-1 items-center">
                <ModalEditBasicProduct
                  name={name}
                  price={price}
                  createdAt={createdAt}
                  updatedAt={updatedAt}
                  picture={picture}
                  uuid={uuid}
                  folder_id={folder_id}
                  inventory_id={inventory_id}
                  create_by={create_by}
                  mid={mid}
                >
                  <Button
                    className="cursor-pointer select-none items-center rounded-sm py-1.5 text-sm font-normal flex justify-start px-2 gap-1 w-full"
                    variant="ghost"
                  >
                    <Pen className="icon" />
                    <span>Edit product</span>
                  </Button>
                </ModalEditBasicProduct>
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() =>
                  deleteBasicProduct(uuid, () => {
                    refreshDataBasicProducts();
                  })
                }
                className="flex gap-1 items-center"
              >
                <Trash className="icon" />
                <span>Delete product</span>
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => {
                  createBasicProduct(
                    {
                      name,
                      price,
                      folder_id,
                      inventory_id,
                    },
                    true,
                  );
                }}
                className="flex gap-1 items-center"
              >
                <Layers2 className="icon" />
                <span>Duplicate product</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex gap-1 items-center">
                <Move className="icon" />
                <span>Move product</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex gap-1 items-center">
                <Copy className="icon" />
                <span>Copy product</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </article>
    </Render>
  );
}
