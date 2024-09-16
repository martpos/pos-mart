import { Button, TimeAgo } from '@/components';
import { getAInventoryReturn } from '@/models';
import { getInventoryFoldersService } from '@/services';
import { Skeleton, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/ui';
import { ArrowLeft, Box, Circle, Info } from 'lucide-react';
import Link from 'next/link';
import { CopyID } from './copy-id';
import { HeaderSkeleton } from './header-skeleton';

export async function Header({
  uuid,
  lang,
  dataInventory,
}: {
  uuid: string;
  lang: string;
  dataInventory: getAInventoryReturn;
}) {
  const folders = await getInventoryFoldersService(uuid);
  const folders_count = folders?.folders.totalDocs;
  const max_folders = 15;
  const inventory = dataInventory?.inventory;

  if (!inventory) {
    return <HeaderSkeleton lang={lang} />;
  }

  return (
    <div className="w-full border-b dark:bg-card bg-accent">
      <div className="container w-full flex flex-col gap-3 mx-auto py-7 px-4 lg:px-24">
        <header className="w-full pb-7 flex items-center justify-between">
          <div className="flex w-full flex-col justify-start">
            <Button asChild className="flex w-fit py-0 px-0 items-center transition-all" variant="link">
              <Link href={`/${lang}/inventories`}>
                <ArrowLeft className="stroke-[1.5px] w-4 h-4" />
                All Inventories
              </Link>
            </Button>
            <div className="flex flex-col w-full gap-1 items-start">
              <div className="flex w-full justify-between items-center">
                <div className="flex w-full gap-1 items-center">
                  <div className="min-w-8 w-8 h-8 bg-blue-500/20 border-blue-500/80 rounded-md flex items-center justify-center border-2">
                    <Box className="min-w-4 w-4 h-4 text-blue-500/80" />
                  </div>
                  <h2 className="w-full text-ellipsis overflow-hidden whitespace-nowrap">{inventory.name}</h2>
                </div>
                <div className="text-sm max-md:hidden">
                  <span className="font-medium text-[#888]">Created</span>
                  <p className="whitespace-nowrap">
                    <TimeAgo dateString={inventory.createdAt} /> ago
                  </p>
                </div>
              </div>
              <p className="text-sm w-full md:max-w-[700px] text-balance">
                {inventory.description ?? 'No description'}
              </p>
            </div>
          </div>
        </header>
        <div className="flex text-sm max-md:flex-col gap-5 sm:gap-10 w-full justify-between">
          <div className="flex w-full max-sm:flex-col gap-5 sm:gap-12">
            <div>
              <p className="font-medium text-[#888]">Assignments</p>
              <span className="flex items-center gap-1">
                <Circle className="w-2 h-2 stroke-none fill-green-500" />
                Active
              </span>
            </div>
            <div className="w-full">
              <p className="font-medium text-[#888]">ID</p>
              <TooltipProvider delayDuration={100} disableHoverableContent>
                <Tooltip>
                  <TooltipTrigger>
                    <CopyID id={inventory.uuid} />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>ID {inventory.uuid}</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          </div>
          <div className="flex gap-5 sm:gap-12">
            <TooltipProvider delayDuration={100} disableHoverableContent>
              <Tooltip>
                <TooltipTrigger>
                  {folders?.folders ? (
                    <div className="flex flex-col md:items-end">
                      <p className="font-medium flex items-center text-[#888]">
                        Folders
                        <Info className="w-4 h-4 fill-neutral-500/70 text-background" />
                      </p>
                      <span className="flex gap-1 items-center">
                        {folders_count}/{max_folders}
                        <Circle className="w-4 h-4 stroke-1" />
                      </span>
                    </div>
                  ) : (
                    <div className="flex flex-col md:items-end">
                      <Skeleton className="h-4 w-20 mb-1" />
                      <Skeleton className="h-4 w-16" />
                    </div>
                  )}
                </TooltipTrigger>
                <TooltipContent>
                  <div className="flex flex-col items-center">
                    <p> Total Folder Created</p>
                    <span>
                      {folders_count} of {max_folders}
                    </span>
                  </div>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
            <TooltipProvider delayDuration={100} disableHoverableContent>
              <Tooltip>
                <TooltipTrigger>
                  <div className="flex flex-col md:items-end">
                    <p className="font-medium flex items-center text-[#888]">
                      Products
                      <Info className="w-4 h-4 fill-neutral-500/70 text-background" />
                    </p>
                    <span className="flex gap-1 items-center">
                      0/200
                      <Circle className="w-4 h-4 stroke-1" />
                    </span>
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <div className="flex flex-col items-center">
                    <p> Total Products Created</p>
                    <span>0 of 200</span>
                  </div>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </div>
      </div>
    </div>
  );
}
