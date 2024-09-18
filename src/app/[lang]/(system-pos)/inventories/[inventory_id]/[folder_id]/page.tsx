import { Button, InputSearch } from '@/components';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { getAFolderService } from '@/services';
import { FolderOpen, MoreVertical, Trash } from 'lucide-react';
import { NotFoundFolder, SkeletonFolder } from './_components';
import { ButtonEditFolder } from './_components/button-edit-folder';
import { DialogCreateProduct } from './_components/dialog-create-product';

interface Props {
  params: { inventory_id: string; folder_id: string; lang: string };
}
export default async function PageFolder({ params: { inventory_id, lang, folder_id } }: Props) {
  const dataFolder = await getAFolderService(folder_id);

  if (dataFolder === undefined) {
    return <SkeletonFolder />;
  }

  if (dataFolder?.code === 404) {
    return <NotFoundFolder inventory_id={inventory_id} lang={lang} />;
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex justify-between w-full items-center gap-1">
        <div className="flex items-center gap-1">
          <FolderOpen className="w-7 h-7 stroke-1 fill-yellow-500/90 text-yellow-500 " />
          <h2 className="text-2xl font-medium">{dataFolder.folder.name}</h2>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button size="icon" variant="ghost">
              <MoreVertical className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem asChild className="flex items-center gap-1">
              <ButtonEditFolder
                name_folder={dataFolder.folder.name}
                inventory_id={inventory_id}
                folder_id={folder_id}
              />
            </DropdownMenuItem>
            <DropdownMenuItem className="flex text-red-500 focus:text-red-500 items-center gap-1">
              <Trash className="w-4" />
              Delete Folder
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="dark:bg-card bg-accent border dark:border-muted/50 border-muted rounded-lg p-4 flex flex-col items-center justify-center gap-2">
          <h3 className="text-xl font-bold">0</h3>
          <p className="text-muted-foreground text-sm">Normal Products</p>
        </div>
        <div className="dark:bg-card bg-accent border dark:border-muted/50 border-muted rounded-lg p-4 flex flex-col items-center justify-center gap-2">
          <h3 className="text-xl font-bold">0</h3>
          <p className="text-muted-foreground text-sm">Unit/Box Products</p>
        </div>
        <div className="dark:bg-card bg-accent border dark:border-muted/50 border-muted rounded-lg p-4 flex flex-col items-center justify-center gap-2">
          <h3 className="text-xl font-bold">0</h3>
          <p className="text-muted-foreground text-sm">Bulk Products</p>
        </div>
        <div className="dark:bg-card bg-accent border dark:border-muted/50 border-muted rounded-lg p-4 flex flex-col items-center justify-center gap-2">
          <h3 className="text-xl font-bold">0</h3>
          <p className="text-muted-foreground text-sm">Total Products</p>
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

        <DialogCreateProduct />
      </div>
      <div className="h-[200px] text-muted-foreground border dark:border-muted/50 border-muted rounded-md w-full text-sm dark:bg-card bg-accent items-center justify-center flex">
        No products
      </div>
    </div>
  );
}
