import { TimeAgo, Skeleton } from '@/components';
import { useDictionary } from '@/contexts';
import { Box } from 'lucide-react';
import Link from 'next/link';

interface Props {
  name: string;
  uuid: string;
  createdAt: string;
}

export function CardInventory({ name, uuid, createdAt }: Props) {
  const { lang } = useDictionary();
  return (
    <Link
      href={`/${lang}/inventories/${uuid}#t`}
      className="flex max-xl:w-full bg-accent w-[386px] cursor-pointer flex-col dark:bg-card border-[1.5px] border-foreground/10 shadow-sm max-md:active:border-foreground/20 md:hover:border-foreground/20 transition-colors overflow-hidden rounded-lg"
    >
      <div className="flex flex-col gap-3 text-sm justify-between w-full p-4">
        <div className="flex gap-2 items-center">
          <div className="w-8 h-8 bg-blue-500/20 border-blue-500/80 rounded-md flex items-center justify-center border-2">
            <Box className="w-4 h-4 text-blue-500/80" />
          </div>
          <div className="flex flex-col">
            <p className="font-medium text-current">{name}</p>
            <span className="text-[#888]">Inventory</span>
          </div>
        </div>
        <div>
          <p className="font-semibold text-[#888]">ID</p>
          <span className="text-[#888]">{uuid}</span>
        </div>
        <div>
          <span className="text-[#888]">
            Created <TimeAgo dateString={createdAt} /> ago
          </span>
        </div>
      </div>
    </Link>
  );
}

export function CardLoading() {
  return (
    <div className="flex max-xl:w-full bg-accent w-[386px] cursor-pointer flex-col dark:bg-card border-[1.5px] border-foreground/10 shadow-sm max-md:active:border-foreground/20 md:hover:border-foreground/20 transition-colors overflow-hidden rounded-lg">
      <div className="flex flex-col gap-3 text-sm justify-between w-full p-4">
        <div className="flex gap-2 items-center">
          <div className="w-8 h-8 bg-blue-500/20 border-blue-500/80 rounded-md flex items-center justify-center border-2 animate-pulse">
            <div className="w-4 h-4 bg-blue-500/80 rounded"></div>
          </div>
          <div className="flex flex-col">
            <Skeleton className="h-4 w-24 rounded" />
            <Skeleton className="h-3 w-16 rounded mt-1" />
          </div>
        </div>
        <div>
          <Skeleton className="h-3 w-8 rounded mb-1" />
          <Skeleton className="h-3 w-32 rounded" />
        </div>
        <div>
          <Skeleton className="h-3 w-40 rounded" />
        </div>
      </div>
    </div>
  );
}
