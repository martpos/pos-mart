import { Button } from '@/components';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getAFolderService } from '@/services';
import { FolderOpen, MoreVertical } from 'lucide-react';
import { NotFoundFolder, SkeletonFolder, TableProductsStandard } from './_components';
import { ButtonDeleteFolder } from './_components/button-delete-form';
import { ButtonEditFolder } from './_components/button-edit-folder';
import { CardsMetris } from './_components/cards-metris';
import { DialogCreateProduct } from './_components/dialog-create-product';
import { InputSearchProductStandard } from './_components/input-search-product-standard';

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
    <div className="flex overflow-x-auto p-1 w-full flex-col gap-3">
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
            <DropdownMenuItem asChild className="flex text-red-500 focus:text-red-500 items-center gap-1">
              <ButtonDeleteFolder folder_id={folder_id} inventory_id={inventory_id} />
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <CardsMetris />

      <div className="flex gap-3 items-center">
        <InputSearchProductStandard />
        <DialogCreateProduct />
      </div>
      <div className="w-full">
        <Tabs defaultValue="standard" className="space-y-3">
          <TabsList>
            <TabsTrigger value="standard">Standard</TabsTrigger>
            <TabsTrigger disabled value="">
              Unit Box
            </TabsTrigger>
            <TabsTrigger disabled value="">
              Bulk
            </TabsTrigger>
          </TabsList>
          <TabsContent value="standard">
            <TableProductsStandard />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
