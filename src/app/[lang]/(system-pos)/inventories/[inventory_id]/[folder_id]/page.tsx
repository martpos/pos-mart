import { Button, InputSearch } from '@/components';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { getAFolderService } from '@/services';
import { ChevronLeft, Folder, MoreVertical, Pen, Trash } from 'lucide-react';

import Link from 'next/link';

export default async function PageFolder({
  params: { inventory_id, lang, folder_id },
}: {
  params: { inventory_id: string; folder_id: string; lang: string };
}) {
  const dataFolder = await getAFolderService(folder_id);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex justify-between w-full items-center gap-1">
        <div className="flex items-center gap-1">
          <Button size="icon" variant="ghost" asChild>
            <Link href={`/${lang}/inventories/${inventory_id}#tap`}>
              <ChevronLeft className="w-4 h-4" />
            </Link>
          </Button>
          <Folder className="w-7 h-7 stroke-1 fill-yellow-500/90 text-yellow-500 " />
          <p>{dataFolder?.folder?.name}</p>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button size="icon" variant="ghost">
              <MoreVertical className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem className="flex items-center gap-1">
              <Pen className="w-4" />
              Edit Folder
            </DropdownMenuItem>
            <DropdownMenuItem className="flex items-center gap-1">
              <Trash className="w-4" />
              Delete Folder
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <div className="flex max-md:flex-col gap-3 md:items-center">
        <div className="text-sm w-full p-3 rounded-lg border dark:bg-card bg-accent">
          <span className="text-muted-foreground">All Products</span>
          <p className="font-semibold text-base">0</p>
        </div>
        <div className="text-sm w-full p-3 rounded-lg border dark:bg-card bg-accent">
          <span className="text-muted-foreground">Normal Products</span>
          <p className="font-semibold text-base">0</p>
        </div>
        <div className="text-sm w-full p-3 rounded-lg border dark:bg-card bg-accent">
          <span className="text-muted-foreground">Unit/Box Products</span>
          <p className="font-semibold text-base">0</p>
        </div>
        <div className="text-sm w-full p-3 rounded-lg border dark:bg-card bg-accent">
          <span className="text-muted-foreground">Bulk Products</span>
          <p className="font-semibold text-base">0</p>
        </div>
      </div>
      <div className="flex gap-3 items-center">
        <InputSearch placeholder="Search product" />
        <Select>
          <SelectTrigger className="w-fit shadow-none dark:bg-card bg-accent h-10">
            <SelectValue placeholder="Sort by All" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Sort by All</SelectItem>
            <SelectItem value="normal">Sort by Normal</SelectItem>
            <SelectItem value="unit-box">Sort by Unit/Box</SelectItem>
            <SelectItem value="bulk">Sort by Bulk</SelectItem>
          </SelectContent>
        </Select>
        <Button size="lg">Create Product</Button>
      </div>
      <div className="h-[200px] text-muted-foreground border rounded-md w-full text-sm dark:bg-card bg-accent items-center justify-center flex">
        No products
      </div>
    </div>
  );
}
